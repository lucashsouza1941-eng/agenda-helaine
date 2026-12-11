import { bookingServiceName, formatDateBR } from '@/lib/data';

/** Número da Helaine com DDI e DDD, só dígitos (ex.: 5511999999999). Sem ele o botão não aparece. */
const helaineNumber = () => (process.env.NEXT_PUBLIC_WHATSAPP_HELAINE ?? '').replace(/\D/g, '');

/** Link para conversar com a Helaine no WhatsApp, com mensagem opcional já escrita. */
export function helaineWhatsAppLink(text?: string): string | null {
  const number = helaineNumber();
  if (number.length < 12) return null;
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

/** Link do WhatsApp com a mensagem pronta avisando a Helaine do agendamento. */
export function notifyHelaineLink(b: { service_id: string; service_name?: string | null; date: string; time: string }): string | null {
  return helaineWhatsAppLink(`Olá, Helaine! Acabei de agendar pelo site: ${bookingServiceName(b)}, dia ${formatDateBR(b.date)} às ${b.time}.`);
}

/** Link do WhatsApp para a cliente perguntar o valor de um serviço sem preço no site. */
export function priceQuestionLink(serviceName: string): string | null {
  return helaineWhatsAppLink(`Olá, Helaine! Vi no site e queria saber o valor de ${serviceName}.`);
}
