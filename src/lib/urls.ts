import type { pageKeys } from '../content.config';

export type PageKey = (typeof pageKeys)[number];

/** The base path the site is served from, always ending in '/' (e.g. '/perch/' or '/'). */
export const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

/** Prefix a site-relative path with the base path: href('about/') → '/perch/about/'. */
export function href(path = ''): string {
  return BASE + path.replace(/^\/+/, '');
}

/** Routes for each page key, relative to the base path. */
export const pagePaths: Record<PageKey, string> = {
  home: '',
  about: 'about/',
  therapy: 'therapy/',
  assessments: 'assessments/',
  supervision: 'supervision/',
  fees: 'fees/',
  faq: 'faq/',
  contact: 'contact/',
  support: 'support/',
  privacy: 'privacy/',
  accessibility: 'accessibility/',
  complaints: 'complaints/',
};

export const pageHref = (key: PageKey) => href(pagePaths[key]);

/** 'tel:' link from a display number such as '13 11 14'. */
export const telHref = (display: string) => `tel:${display.replace(/[^\d+]/g, '')}`;

/** 'sms:' link from a display number such as '0477 13 11 14'. */
export const smsHref = (display: string) => `sms:${display.replace(/[^\d+]/g, '')}`;

/**
 * 'mailto:' link that opens a new email with the subject and body filled in.
 * Line breaks become CRLF, as RFC 6068 asks; spaces stay %20 (not '+').
 */
export function mailtoHref(email: string, subject = '', body = ''): string {
  const params = [
    subject && `subject=${encodeURIComponent(subject)}`,
    body && `body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`,
  ].filter(Boolean);
  return `mailto:${email}${params.length ? `?${params.join('&')}` : ''}`;
}

/** Turn a heading into an id usable as an in-page anchor. */
export const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
