/**
 * Content model. Every file under src/content/ is editable in Pages CMS
 * (see .pages.yml at the repo root, which mirrors these schemas).
 *
 * All content files sit exactly two folders below src/ so that image paths
 * written by Pages CMS ("../../assets/images/…") resolve the same way everywhere.
 */
import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

type ImageFn = SchemaContext['image'];

/* ---------- helpers ---------- */

/** One YAML file loaded as a single-entry collection. */
const singleFile = (folder: string, name: string) =>
  glob({ pattern: `${name}.yml`, base: `./src/content/${folder}` });

/** Pages CMS may save cleared fields as '' or null; treat both as "not set". */
const blankToUndefined = (value: unknown) => (value === '' || value === null ? undefined : value);

const text = () => z.preprocess((v) => blankToUndefined(v) ?? '', z.string());
const list = <T extends z.ZodType>(item: T) => z.preprocess((v) => blankToUndefined(v) ?? [], z.array(item));
const flag = (fallback: boolean) => z.preprocess((v) => blankToUndefined(v) ?? fallback, z.boolean());
const optionalImage = (image: ImageFn) => z.preprocess(blankToUndefined, image().optional());
/** A CMS date field: YAML may parse it as a Date, so normalise to 'YYYY-MM-DD' ('' when unset). */
const isoDate = () => z.preprocess((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v), text());
const titledText = z.object({ title: z.string(), text: text() });

export const pageKeys = [
  'home',
  'about',
  'therapy',
  'assessments',
  'supervision',
  'fees',
  'faq',
  'contact',
  'support',
  'privacy',
  'accessibility',
  'complaints',
] as const;
const pageKey = z.enum(pageKeys);

const seo = z
  .object({
    title: text(),
    description: text(),
  })
  .default({ title: '', description: '' });

const cta = z.object({ label: z.string(), page: pageKey });

/** Shared shape for the top of every inner page. */
const pageIntro = (image: ImageFn) => ({
  seo,
  navLabel: z.string(),
  heading: z.string(),
  intro: text(),
  image: optionalImage(image),
  imageAlt: text(),
});

/* ---------- site-wide ---------- */

const site = defineCollection({
  loader: singleFile('settings', 'site'),
  schema: z.object({
    siteName: z.string(),
    tagline: z.string(),
    description: z.string(),
    contact: z.object({
      email: z.string(),
      phone: z.string(),
      address: text(),
    }),
    socials: list(z.object({ label: z.string(), url: text() })),
    contactPrompt: z.object({
      heading: z.string(),
      text: text(),
      buttonLabel: z.string(),
    }),
    analytics: z
      .object({ goatcounterCode: z.preprocess((v) => blankToUndefined(v) ?? '', z.string().regex(/^[a-z0-9-]*$/)) })
      .default({ goatcounterCode: '' }),
    allowIndexing: flag(false),
  }),
});

const crisisService = z.object({
  name: z.string(),
  description: text(),
  phone: text(),
  sms: text(),
  hours: text(),
  url: text(),
});

const footer = defineCollection({
  loader: singleFile('settings', 'footer'),
  schema: z.object({
    acknowledgement: z.object({ heading: z.string(), text: z.string() }),
    inclusion: text(),
    crisis: z.object({
      heading: z.string(),
      intro: text(),
      emergencyNote: text(),
      services: list(crisisService),
    }),
  }),
});

export const availabilityStatuses = ['open', 'waitlist', 'closed'] as const;
const statusMessage = z.object({ heading: z.string(), text: text() });

/** Everything about how new clients get in touch: header button, availability, steps, email template. */
const enquiries = defineCollection({
  loader: singleFile('settings', 'enquiries'),
  schema: z.object({
    headerButton: z.object({ show: flag(true), label: z.string() }),
    availability: z.object({
      show: flag(true),
      status: z.enum(availabilityStatuses),
      updated: isoDate(),
      open: statusMessage,
      waitlist: statusMessage,
      closed: statusMessage,
      whileYouWait: z.object({ heading: z.string(), intro: text(), items: list(titledText) }),
    }),
    gettingStarted: z.object({
      showOnHome: flag(true),
      showOnContact: flag(true),
      heading: z.string(),
      intro: text(),
      steps: list(titledText),
      note: text(),
    }),
    emailTemplate: z.object({
      buttonLabel: z.string(),
      subject: text(),
      body: text(),
      note: text(),
    }),
  }),
});

/* ---------- pages ---------- */

const home = defineCollection({
  loader: singleFile('pages', 'home'),
  schema: ({ image }) =>
    z.object({
      seo,
      navLabel: z.string(),
      hero: z.object({
        eyebrow: text(),
        heading: z.string(),
        intro: text(),
        image: optionalImage(image),
        imageAlt: text(),
        primaryCta: cta,
        secondaryCta: cta.optional(),
      }),
      intro: z.object({ heading: z.string(), text: text(), noteHeading: text(), note: text() }),
      services: z.object({
        heading: z.string(),
        intro: text(),
        cards: list(z.object({ title: z.string(), text: text(), page: pageKey, linkLabel: z.string() })),
      }),
      practitioner: z.object({ show: flag(true), heading: z.string(), text: text(), linkLabel: z.string() }),
      values: z.object({ show: flag(true), heading: z.string() }),
    }),
});

const about = defineCollection({
  loader: singleFile('pages', 'about'),
  schema: ({ image }) =>
    z.object({
      ...pageIntro(image),
      practitioner: z.object({
        name: z.string(),
        role: text(),
        photo: optionalImage(image),
        photoAlt: text(),
        credentials: list(z.string()),
        bio: text(),
      }),
      approaches: z.object({ heading: z.string(), intro: text(), items: list(z.string()), closing: text() }),
      values: z.object({ heading: z.string(), items: list(titledText) }),
    }),
});

const therapy = defineCollection({
  loader: singleFile('pages', 'therapy'),
  schema: ({ image }) =>
    z.object({
      ...pageIntro(image),
      online: z.object({
        show: flag(false),
        heading: z.string(),
        intro: text(),
        points: list(titledText),
        closing: text(),
      }),
    }),
});

const assessments = defineCollection({
  loader: singleFile('pages', 'assessments'),
  schema: ({ image }) =>
    z.object({
      ...pageIntro(image),
      bookingNote: text(),
    }),
});

const supervision = defineCollection({
  loader: singleFile('pages', 'supervision'),
  // show: false leaves the page out of the build and the menu, keeping its content for later.
  schema: ({ image }) => z.object({ show: flag(true), ...pageIntro(image) }),
});

const fees = defineCollection({
  loader: singleFile('pages', 'fees'),
  schema: ({ image }) =>
    z.object({
      ...pageIntro(image),
      fees: z.object({
        heading: z.string(),
        intro: text(),
        items: list(
          z.object({
            show: flag(true),
            service: z.string(),
            duration: text(),
            price: z.string(),
            rebate: text(),
            gap: text(),
            note: text(),
          }),
        ),
        rebatesAsAt: isoDate(),
        footnote: text(),
      }),
      referrals: z.object({
        heading: z.string(),
        intro: text(),
        options: list(titledText),
        closing: text(),
      }),
      cancellation: z.object({ show: flag(true), heading: z.string(), text: text() }),
    }),
});

const faq = defineCollection({
  loader: singleFile('pages', 'faq'),
  // show: false leaves the page out of the build and the menu, keeping its content for later.
  schema: ({ image }) =>
    z.object({
      show: flag(true),
      ...pageIntro(image),
      groups: list(
        z.object({
          heading: z.string(),
          questions: list(z.object({ question: z.string(), answer: text() })),
        }),
      ),
    }),
});

const contact = defineCollection({
  loader: singleFile('pages', 'contact'),
  schema: ({ image }) =>
    z.object({
      ...pageIntro(image),
      email: z.object({ heading: z.string(), note: text() }),
      phone: z.object({ heading: z.string(), note: text() }),
      location: z.object({ show: flag(true), heading: z.string(), note: text() }),
      hello: z.object({ show: flag(false), heading: z.string(), text: text() }),
      comingSoon: z.object({
        show: flag(false),
        heading: z.string(),
        items: list(titledText),
      }),
    }),
});

/** Support services beyond the crisis lines, which stay in the footer of every page. */
const support = defineCollection({
  loader: singleFile('pages', 'support'),
  schema: ({ image }) =>
    z.object({
      ...pageIntro(image),
      groups: list(z.object({ heading: z.string(), services: list(crisisService) })),
      local: z.object({
        show: flag(true),
        heading: z.string(),
        intro: text(),
        services: list(crisisService),
      }),
      lastChecked: isoDate(),
    }),
});

/* ---------- lists ---------- */

export const serviceCategories = ['therapy', 'assessment', 'supervision', 'group'] as const;

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(serviceCategories),
      order: z.preprocess((v) => blankToUndefined(v) ?? 99, z.number()),
      visible: flag(true),
      summary: text(),
      image: optionalImage(image),
      imageAlt: text(),
      lists: list(z.object({ heading: z.string(), items: list(z.string()) })),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: text(),
    lastUpdated: isoDate(),
  }),
});

export const collections = {
  site,
  footer,
  enquiries,
  home,
  about,
  therapy,
  assessments,
  supervision,
  fees,
  faq,
  contact,
  support,
  services,
  legal,
};
