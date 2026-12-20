// src/components/forms/QuoteForm/index.tsx
import { useState } from "react";
import type { FormEvent } from "react";
import type { QuoteInput, QuoteItem } from "@/services/quoteService";
import { errorMessage } from "@/lib/apiError";

interface QuoteFormProps {
  initialData?: Partial<QuoteInput>;
  onSubmit: (data: QuoteInput) => Promise<void>;
  onCancel: () => void;
}

const inputClass = "field-input";
const labelClass = "field-label";

const emptyItem: QuoteItem = { description: "", quantity: 1, unitPrice: 0 };

export default function QuoteForm({
  initialData,
  onSubmit,
  onCancel,
}: QuoteFormProps) {
  const [form, setForm] = useState<QuoteInput>({
    clientName: initialData?.clientName || "",
    clientEmail: initialData?.clientEmail || "",
    projectTitle: initialData?.projectTitle || "",
    items: initialData?.items?.length ? initialData.items : [{ ...emptyItem }],
    discount: initialData?.discount || 0,
    currency: initialData?.currency || "MWK",
    paymentTerms:
      initialData?.paymentTerms || "50% Deposit | 50% on Completion",
    notes:
      initialData?.notes ||
      "This quote excludes domain purchase, hosting, business email and third-party services/plugins.",
    status: initialData?.status || "draft",
    lead: initialData?.lead,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const updateItem = (
    index: number,
    field: keyof QuoteItem,
    value: string | number,
  ) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const addItem = () => {
    setForm((prev) => ({ ...prev, items: [...prev.items, { ...emptyItem }] }));
  };

  const removeItem = (index: number) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  const subtotal = form.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0,
  );
  const total = subtotal - (form.discount || 0);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      await onSubmit(form);
    } catch (err) {
      setError(errorMessage(err, "Failed to save quote"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Client Name</label>
          <input
            required
            value={form.clientName}
            onChange={(e) =>
              setForm((p) => ({ ...p, clientName: e.target.value }))
            }
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Client Email</label>
          <input
            type="email"
            value={form.clientEmail}
            onChange={(e) =>
              setForm((p) => ({ ...p, clientEmail: e.target.value }))
            }
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Project Title</label>
        <input
          required
          value={form.projectTitle}
          onChange={(e) =>
            setForm((p) => ({ ...p, projectTitle: e.target.value }))
          }
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Line Items</label>
        <div className="space-y-2">
          {form.items.map((item, i) => (
            <div key={i} className="flex gap-2">
              <input
                required
                placeholder="Description"
                value={item.description}
                onChange={(e) => updateItem(i, "description", e.target.value)}
                className={`${inputClass} flex-1`}
              />
              <input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(e) =>
                  updateItem(i, "quantity", Number(e.target.value))
                }
                className={`${inputClass} w-16`}
              />
              <input
                type="number"
                min={0}
                placeholder="Unit price"
                value={item.unitPrice}
                onChange={(e) =>
                  updateItem(i, "unitPrice", Number(e.target.value))
                }
                className={`${inputClass} w-32`}
              />
              <button
                type="button"
                onClick={() => removeItem(i)}
                disabled={form.items.length === 1}
                aria-label="Remove line item"
                className="rounded-lg px-2.5 text-rose-500 transition hover:bg-rose-50 disabled:opacity-30"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addItem}
          className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-brand-300 bg-brand-50/50 px-3 py-2 text-[13px] font-semibold text-brand-700 transition hover:bg-brand-50"
        >
          + Add line item
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Currency</label>
          <input
            value={form.currency}
            onChange={(e) =>
              setForm((p) => ({ ...p, currency: e.target.value }))
            }
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Discount</label>
          <input
            type="number"
            min={0}
            value={form.discount}
            onChange={(e) =>
              setForm((p) => ({ ...p, discount: Number(e.target.value) }))
            }
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Status</label>
          <select
            value={form.status}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                status: e.target.value as QuoteInput["status"],
              }))
            }
            className={inputClass}
          >
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Payment Terms</label>
        <input
          value={form.paymentTerms}
          onChange={(e) =>
            setForm((p) => ({ ...p, paymentTerms: e.target.value }))
          }
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Notes</label>
        <textarea
          rows={2}
          value={form.notes}
          onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
          className={inputClass}
        />
      </div>

      <div className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3.5 text-sm ring-1 ring-gray-100">
        <span className="text-gray-500">
          Subtotal
          <span className="ml-2 font-medium text-gray-700">
            {form.currency} {subtotal.toLocaleString()}
          </span>
        </span>
        <span className="text-sm text-gray-500">
          Total
          <span className="ml-2 text-base font-bold text-gray-900">
            {form.currency} {total.toLocaleString()}
          </span>
        </span>
      </div>

      {error && (
        <p className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save Quote"}
        </button>
      </div>
    </form>
  );
}
