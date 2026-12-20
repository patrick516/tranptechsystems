// src/pages/Settings/CompanyProfileCard.tsx
import { useRef, useState } from "react";
import {
  FileText,
  FileSpreadsheet,
  UploadCloud,
  ExternalLink,
  Replace,
  Trash2,
  Loader2,
} from "lucide-react";
import {
  uploadCompanyProfile,
  deleteCompanyProfile,
} from "@/services/settingsService";
import type { SiteSettings } from "@/services/settingsService";
import { useToast } from "@/components/ui/toastContext";
import { useConfirm } from "@/components/ui/confirmContext";
import { errorMessage } from "@/lib/apiError";
import { cn } from "@/lib/utils";

const ACCEPT =
  ".pdf,.doc,.docx,.xls,.xlsx,.txt,.csv,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const MAX_BYTES = 15 * 1024 * 1024;

const formatSize = (bytes: number) => {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const extensionOf = (name: string) => {
  const part = name.split(".").pop();
  return part && part !== name ? part.toUpperCase() : "";
};

interface CompanyProfileCardProps {
  settings: SiteSettings;
  onUpdated: (settings: SiteSettings) => void;
}

export default function CompanyProfileCard({
  settings,
  onUpdated,
}: CompanyProfileCardProps) {
  const profile = settings.companyProfile;
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<"upload" | "delete" | null>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const { success, error: toastError } = useToast();
  const confirm = useConfirm();

  const hasFile = Boolean(profile?.url);

  const handleFile = async (file?: File | null) => {
    if (!file) return;

    if (file.size > MAX_BYTES) {
      setError("That file is larger than 15 MB. Please upload a smaller one.");
      return;
    }

    setBusy("upload");
    setError("");
    try {
      const updated = await uploadCompanyProfile(file);
      onUpdated(updated);
      success(
        "Company profile uploaded",
        `${file.name} is now live on the About page.`,
      );
    } catch (err) {
      const message = errorMessage(err, "Upload failed. Please try again.");
      setError(message);
      toastError("Upload failed", message);
    } finally {
      setBusy(null);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleRemove = async () => {
    const ok = await confirm({
      title: "Remove the company profile?",
      description:
        "The About page will fall back to the bundled profile document until you upload a new one.",
      confirmLabel: "Remove file",
      destructive: true,
    });
    if (!ok) return;

    setBusy("delete");
    setError("");
    try {
      const updated = await deleteCompanyProfile();
      onUpdated(updated);
      success("Company profile removed", "The About page file has been cleared.");
    } catch (err) {
      const message = errorMessage(err, "Could not remove the file.");
      setError(message);
      toastError("Remove failed", message);
    } finally {
      setBusy(null);
    }
  };

  const meta = hasFile
    ? [
        extensionOf(profile!.fileName) || "FILE",
        formatSize(profile!.size),
        profile!.uploadedAt
          ? `uploaded ${new Date(profile!.uploadedAt).toLocaleDateString()}`
          : null,
      ]
        .filter(Boolean)
        .join(" · ")
    : "";

  return (
    <div className="panel p-6">
      <div className="mb-1 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">
            Company Profile
          </h2>
          <p className="mt-0.5 text-sm text-gray-500">
            The file visitors get from{" "}
            <span className="font-medium text-gray-700">
              Download Company Profile
            </span>{" "}
            on the About page.
          </p>
        </div>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ring-1 ring-inset",
            hasFile
              ? "bg-emerald-50 text-emerald-700 ring-emerald-600/15"
              : "bg-gray-100 text-gray-600 ring-gray-500/15",
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              hasFile ? "bg-emerald-500" : "bg-gray-400",
            )}
          />
          {hasFile ? "Live" : "Not set"}
        </span>
      </div>

      {error && (
        <p className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
          {error}
        </p>
      )}

      {/* Existing document */}
      {hasFile ? (
        <div className="mt-4 flex flex-col gap-4 rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-brand-600 ring-1 ring-gray-200">
              {(profile!.fileName || "").toLowerCase().endsWith(".xlsx") ||
              (profile!.fileName || "").toLowerCase().endsWith(".xls") ? (
                <FileSpreadsheet size={19} />
              ) : (
                <FileText size={19} />
              )}
            </span>
            <div className="min-w-0">
              <p
                className="truncate text-sm font-medium text-gray-900"
                title={profile!.fileName}
              >
                {profile!.fileName || "Company profile"}
              </p>
              <p className="mt-0.5 truncate text-xs text-gray-500">{meta}</p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href={profile!.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 text-[13px] font-medium text-gray-700 transition hover:bg-gray-50"
            >
              <ExternalLink size={14} />
              Open
            </a>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={busy !== null}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-600 px-3 text-[13px] font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-50"
            >
              {busy === "upload" ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Replace size={14} />
              )}
              Replace
            </button>
            <button
              type="button"
              onClick={handleRemove}
              disabled={busy !== null}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 text-[13px] font-medium text-rose-600 transition hover:bg-rose-50 disabled:opacity-50"
            >
              {busy === "delete" ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Trash2 size={14} />
              )}
              Remove
            </button>
          </div>
        </div>
      ) : (
        /* Empty state / dropzone */
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy !== null}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className={cn(
            "mt-4 flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-8 text-center transition disabled:opacity-60",
            dragging
              ? "border-brand-400 bg-brand-50"
              : "border-gray-200 bg-gray-50/50 hover:border-brand-300 hover:bg-brand-50/40",
          )}
        >
          {busy === "upload" ? (
            <Loader2 size={26} className="animate-spin text-brand-600" />
          ) : (
            <UploadCloud size={26} className="text-brand-600" />
          )}
          <span className="text-sm font-semibold text-gray-800">
            {busy === "upload" ? "Uploading…" : "Drop a file here, or browse"}
          </span>
          <span className="text-xs text-gray-500">
            PDF, DOC, DOCX, XLS, XLSX, TXT or CSV · max 15 MB
          </span>
        </button>
      )}

      {/* Drag target also available when a file already exists */}
      {hasFile && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className={cn(
            "mt-3 rounded-lg border border-dashed px-4 py-2.5 text-center text-xs text-gray-400 transition",
            dragging ? "border-brand-400 bg-brand-50 text-brand-700" : "border-gray-200",
          )}
        >
          Drop a new file here to replace the current one
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      <p className="mt-3 text-[11px] text-gray-400">
        Stored on Cloudinary and served publicly from the About page. Replacing
        the file updates it everywhere immediately.
      </p>
    </div>
  );
}
