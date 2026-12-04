import { useEffect, useState } from "react";
import { Camera, Check, Lock, MapPin, Star, X } from "lucide-react";
import type { Stop } from "@/data/stops";

function StarRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line py-4">
      <div>
        <p className="text-sm font-semibold text-ink">{label}</p>
        <div className="mt-1 flex gap-1" role="radiogroup" aria-label={label}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              aria-label={`${n} stars`}
              onClick={() => onChange(n)}
              className="rounded p-1"
            >
              <Star className={`size-5 ${n <= value ? "fill-gold text-gold" : "text-line"}`} />
            </button>
          ))}
        </div>
      </div>
      <span className="text-sm text-muted">{value ? `${value} stars` : "0 / 5"}</span>
    </div>
  );
}

export function RateDialog({
  stop,
  onClose,
  onSave,
}: {
  stop: Stop;
  onClose: () => void;
  onSave: (overall: number, safety: number, comment: string) => void;
}) {
  const [overall, setOverall] = useState(0);
  const [safety, setSafety] = useState(0);
  const [comment, setComment] = useState("");
  const [photoName, setPhotoName] = useState("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy/50 sm:items-center sm:p-6">
      <div
        role="dialog"
        aria-labelledby="rate-title"
        className="max-h-[94dvh] w-full overflow-y-auto rounded-t-3xl bg-card shadow-2xl sm:max-w-2xl sm:rounded-3xl"
      >
        <div className="flex items-center justify-between px-5 pt-5">
          <div className="flex items-center gap-2 font-bold text-teal-deep">
            <span className="grid size-7 place-items-center rounded-full bg-teal text-navy">
              <MapPin className="size-4" />
            </span>
            RestRoute
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="rounded-full bg-paper p-2 text-muted">
            <X className="size-4" />
          </button>
        </div>
        <div className="px-5 pb-5">
          <h2 id="rate-title" className="mt-3 text-2xl font-extrabold tracking-tight text-ink">
            Rate this stop
          </h2>
          <div className="mt-4 flex items-center gap-3 border-y border-line py-4">
            <img src={stop.image} alt="" className="size-12 rounded-full object-cover" />
            <div>
              <p className="font-bold">{stop.name}</p>
              <p className="text-sm text-muted">{stop.highway}</p>
            </div>
          </div>
          <StarRow label="Overall rating" value={overall} onChange={setOverall} />
          <StarRow label="Safety / Well-lit" value={safety} onChange={setSafety} />
          <label className="mt-4 block text-sm font-semibold" htmlFor="comment">
            How was the cleanliness and facilities?
            <span className="float-right font-normal text-muted">{comment.length} / 500</span>
          </label>
          <textarea
            id="comment"
            maxLength={500}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Share details about restrooms, seating, food, lighting, and accessibility."
            className="mt-2 h-24 w-full resize-none rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-teal"
          />
          <label className="mt-3 flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-line p-4">
            <span className="flex items-center gap-3 text-sm">
              <Camera className="size-5 text-teal-deep" />
              <span>
                <span className="block font-semibold">{photoName || "Add a photo (optional)"}</span>
                <span className="text-muted">Stays on this device. Nothing is uploaded.</span>
              </span>
            </span>
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => setPhotoName(event.target.files?.[0]?.name ?? "")}
            />
          </label>
          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-1 text-xs text-muted">
              <Lock className="size-3.5" /> Stored only on your device
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={onClose} className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold">
                Cancel
              </button>
              <button
                type="button"
                disabled={!overall}
                onClick={() => onSave(overall, safety || overall, comment)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-green px-4 py-2.5 text-sm font-semibold text-card disabled:opacity-40"
              >
                <Check className="size-4" /> Save Rating
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
