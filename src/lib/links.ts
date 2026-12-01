import { href } from './url';

/**
 * Externe links en adressen die op meerdere plekken terugkomen.
 * Waarden met '#' zijn nog plaatshouders uit het ontwerp (adres nog niet bekend).
 */
export const YOUTUBE_URL = '#youtube';
export const KERKOMROEP_URL = '#kerkomroep';
/** Externe agenda (knop "Open de agenda" in de foutstaat). */
export const AGENDA_EXTERN_URL = '#agenda-extern';

/** Abonneren op de ICS-feed (webcal://...). Zonder: naar de abonneerregel op Kerkdiensten (#ics). */
export const AGENDA_WEBCAL_URL: string = import.meta.env.PUBLIC_AGENDA_WEBCAL_URL || href('/kerkdiensten/#ics');

export const CONTACT = {
  naam: 'Ds. Ton Jacobs',
  email: 'dstjacobs@gmail.com',
  telefoon: '071-8870207',
  telefoonHref: 'tel:0718870207',
} as const;

/** Ontvanger van het inschrijfformulier op Ik ben nieuw (onderwerp "Aanmelden"). */
export const INSCHRIJVEN_EMAIL = 'marekerk@gmail.com';
