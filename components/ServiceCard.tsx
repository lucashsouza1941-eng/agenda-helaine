'use client';
import Link from 'next/link';
import { useState } from 'react';
import { NO_PRICE, type Service } from '@/lib/data';
import { priceQuestionLink } from '@/lib/whatsapp';

/**
 * Um serviço na lista. No computador é um cartão com a foto em cima. No celular é uma
 * linha compacta (foto pequena, nome, preço, tempo e o botão Agendar); tocar na linha
 * abre o cartão grande, com a foto inteira e a descrição completa.
 */
export function ServiceCard({ s }: { s: Service }) {
  const [open, setOpen] = useState(false);
  const ask = s.price === NO_PRICE ? priceQuestionLink(s.name) : null;
  return <article className={open ? 'service-card open' : 'service-card'}>
    <button type="button" className="service-toggle" aria-expanded={open} aria-label={`${s.name}: ${open ? 'ver menor' : 'ver maior'}`} onClick={() => setOpen((v) => !v)}>
      <span className={s.photo ? 'service-photo has-photo' : 'service-photo'} style={{ background: s.image }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {s.photo ? <img src={s.photo} alt={s.photoAlt ?? s.name} loading="lazy" decoding="async" style={{ objectPosition: s.photoPosition }} /> : <span>HT</span>}
      </span>
      <span className="service-text"><span className="service-name">{s.name}</span><span className="service-desc">{s.description}</span></span>
    </button>
    <div className="meta">
      {ask ? <a className="ask-price" href={ask} target="_blank" rel="noreferrer">Valor: consulte no WhatsApp</a> : <span className="service-price">{s.price}</span>}
      <span>⏱ {s.duration}</span>
    </div>
    <Link className="service-book" href={`/agendar?servico=${s.id}`}>Agendar</Link>
  </article>;
}
