'use client';

import { useState } from 'react';

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

interface DocxExportButtonProps {
  buttonLabel: string;
  amountInPaise: number;
  receiptNote: string;
  description: string;
  fileName: string;
  prefillName?: string;
  whatsappText: string;
  whatsappLabel?: string;
  onGenerateDocx: () => Promise<Blob>;
}

export default function DocxExportButton({
  buttonLabel,
  amountInPaise,
  receiptNote,
  description,
  fileName,
  prefillName = '',
  whatsappText,
  whatsappLabel = 'Share Estimate on WhatsApp',
  onGenerateDocx,
}: DocxExportButtonProps) {
  const [loading, setLoading] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  const triggerDownload = async () => {
    const blob = await onGenerateDocx();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handlePaidExport = async () => {
    setLoading(true);
    setStatusError(null);
    try {
      const orderRes = await fetch('/api/razorpay/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amountInPaise, receiptNote }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderData.error || 'Unable to create payment order.');

      if (typeof window === 'undefined' || typeof window.Razorpay !== 'function') {
        throw new Error('Razorpay checkout SDK is still loading. Please try again in a moment.');
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Telangana Govt Service Tools',
        description,
        order_id: orderData.orderId,
        handler: async function (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) {
          const verifyRes = await fetch('/api/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.verified) {
            await triggerDownload();
          } else {
            setStatusError(
              `Payment verification failed. Contact support with Payment ID: ${response.razorpay_payment_id}`
            );
          }
        },
        prefill: { name: prefillName },
        theme: { color: '#0f172a' },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to initiate payment.';
      setStatusError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppShare = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(whatsappText)}`, '_blank');
  };

  return (
    <div className="mt-4 space-y-2">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handlePaidExport}
          disabled={loading}
          className="px-5 py-2.5 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
        >
          {loading ? 'Preparing Checkout...' : buttonLabel}
        </button>

        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="px-5 py-2.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 cursor-pointer"
        >
          {whatsappLabel}
        </button>
      </div>
      {statusError && (
        <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-md px-3 py-2">
          {statusError}
        </p>
      )}
    </div>
  );
}
