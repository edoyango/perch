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
  contact: 'contact/',
  privacy: 'privacy/',
  accessibility: 'accessibility/',
  complaints: 'complaints/',
};

export const pageHref = (key: PageKey) => href(pagePaths[key]);

/** 'tel:' link from a display number such as '13 11 14'. */
export const telHref = (display: string) => `tel:${display.replace(/[^\d+]/g, '')}`;

/** 'sms:' link from a display number such as '0477 13 11 14'. */
export const smsHref = (display: string) => `sms:${display.replace(/[^\d+]/g, '')}`;

/** Turn a heading into an id usable as an in-page anchor. */
export const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
