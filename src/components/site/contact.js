export const WHATSAPP_DISPLAY = "+91 7756032169";
export const WHATSAPP_NUMBER = WHATSAPP_DISPLAY.replace(/\D/g, "");
export const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
