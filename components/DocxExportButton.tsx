'use client';

import { useState } from 'react';
import { Download, Share2 } from 'lucide-react';

interface DocxExportButtonProps {
  buttonLabel: string;
  fileName: string;
  whatsappText: string;
  whatsappLabel?: string;
  onGenerateDocx: () => Promise<Blob>;
  // Optional legacy props ignored for free anonymous mode
  amountInPaise?: number;
  receiptNote?: string;
  description?: string;
  prefillName?: string;
}

export default function DocxExportButton({
  buttonLabel,
  fileName,
  whatsappText,
  whatsappLabel = 'Share on WhatsApp',
  onGenerateDocx,
}: DocxExportButtonProps) {
  const [loading, setLoading] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  const handleFreeDownload = async () => {
    setLoading(true);
    setStatusError(null);
    try {
      const blob = await onGenerateDocx();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to generate Word document.';
      setStatusError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppShare = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(whatsappText)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="mt-4 space-y-2">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleFreeDownload}
          disabled={loading}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
        >
          <Download className="h-4 w-4" />
          <span>{loading ? 'Preparing A4 Word File...' : buttonLabel}</span>
        </button>

        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 cursor-pointer"
        >
          <Share2 className="h-4 w-4" />
          <span>{whatsappLabel}</span>
        </button>
      </div>
      {statusError && (
        <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
          {statusError}
        </p>
      )}
    </div>
  );
}
