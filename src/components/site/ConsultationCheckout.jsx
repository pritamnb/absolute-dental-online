import { useEffect, useState } from "react";

const pendingKey = "consultation.razorpay.response";
const buttonStyle = "mt-6 w-full rounded-full bg-[#164039] text-white py-4 font-semibold disabled:opacity-60";

async function post(endpoint, payload) {
  const response = await fetch(`/api/${endpoint}.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Checkout is unavailable.");
  return data;
}

export function ConsultationCheckout({ onVerified }) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(null);
  useEffect(() => {
    try { setPending(JSON.parse(sessionStorage.getItem(pendingKey))); } catch { /* Storage may be unavailable. */ }
  }, []);

  async function verify(result) {
    setBusy(true);
    try {
      const data = await post("verify-payment", result);
      if (data.verified !== true) throw new Error("Verification is incomplete.");
      onVerified(data);
    } catch (error) {
      setNotice(`${error.message} Keep payment reference ${result.razorpay_payment_id}. Retry verification or contact the clinic before paying again.`);
    } finally {
      setBusy(false);
    }
  }

  async function start() {
    setBusy(true);
    setNotice("");
    try {
      if (!window.Razorpay) throw new Error("Checkout could not load. Refresh and try again.");
      const order = await post("create-order", { amount: 19900 });
      const key = import.meta.env.VITE_RAZORPAY_KEY_ID || order.key_id;
      if (key !== order.key_id) throw new Error("Checkout configuration needs attention.");
      let completed = false;
      let failed = false;
      const modal = new window.Razorpay({
        key, order_id: order.order_id, amount: order.amount, currency: order.currency,
        name: "Absolute Dental Online", description: "Online dental consultation",
        retry: { enabled: false },
        handler: (result) => {
          completed = true;
          setPending(result);
          try { sessionStorage.setItem(pendingKey, JSON.stringify(result)); } catch { /* In-memory retry remains available. */ }
          verify(result);
        },
        modal: { ondismiss: () => {
          if (!completed) {
            setBusy(false);
            if (!failed) setNotice("Checkout cancelled. You can try again when ready.");
          }
        } },
      });
      modal.on("payment.failed", () => {
        failed = true;
        setNotice("Payment failed. Check the payment status before trying again.");
        setBusy(false);
      });
      modal.open();
    } catch (error) {
      setBusy(false);
      setNotice(error.message);
    }
  }

  return <>
    <button type="button" disabled={busy} className={buttonStyle} onClick={() => pending ? verify(pending) : start()}>
      {busy ? "Processing…" : pending ? "Check payment and continue" : "Pay ₹199 for consultation"}
    </button>
    <p role="status" className="mt-3 text-sm text-[#43615B]">{notice}</p>
  </>;
}
