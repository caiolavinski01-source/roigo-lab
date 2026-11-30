// Contatos oficiais da RoiGo, extraídos do material da LP anterior
// ("RoiGo _ Assessoria em marketing.zip"): mesmo número, mensagem e perfil.

const WHATSAPP_NUMBER = "5512991529383"
const WHATSAPP_MESSAGE =
  "Olá! Vim pelo site da RoiGo e quero conversar sobre o crescimento da minha empresa."

export const contact = {
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  whatsappDisplay: "+55 (12) 99152-9383",
  whatsappE164: `+${WHATSAPP_NUMBER}`,
  instagramUrl: "https://www.instagram.com/roigo_marketing/",
  instagramHandle: "@roigo_marketing",
} as const
