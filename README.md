# Perch Psychology website

A small, static website for Perch Psychology built with [Astro](https://astro.build). Content is edited in [Pages CMS](https://pagescms.org), and the site is hosted on GitHub Pages.

- **Live (preview) address:** https://edoyango.github.io/perch/ (until a custom domain is connected)
- **Content:** `src/content/` (YAML and Markdown files that Pages CMS edits)
- **CMS configuration:** `.pages.yml`
- **Deployment:** `.github/workflows/deploy.yml` rebuilds and publishes the site on every push to `main`

> Almost everything on the site is **placeholder content**: the practitioner, contact details, address, fees, photos, local services and the policy pages. See [Before launch](#before-launch).

---

## Editing content (Pages CMS)

1. Go to [app.pagescms.org](https://app.pagescms.org) and sign in with GitHub.
2. Choose the `perch` repository and the `main` branch.
3. Edit, then **Save**. Each save is a commit to `main`. GitHub Actions rebuilds the site, and the change is live in about 1–2 minutes. Check progress in the repository's **Actions** tab.

What's where in the CMS sidebar:

| Section | What it controls |
| --- | --- |
| **Site settings** | Practice name, tagline, email, phone, address, social links, the "Ready to talk?" band, analytics, search-engine switch |
| **New clients & enquiries** | The header button, whether you're taking new clients (with "While you wait" options for a waitlist), the "Getting started" steps on Contact, and the pre-filled "Write to me" email |
| **Footer** | Acknowledgement of Country, inclusion statement, the crisis lines shown on every page |
| **Pages → Home / About / …** | The text and photos on each page, and show/hide switches for optional sections |
| **Services** | Every therapy service, assessment, supervision offering and group program. Each has a **Shown on** page, an **Order**, and a **Show on the website** switch |
| **Policy pages** | Privacy policy, accessibility statement, complaints & feedback |

Tips:

- **Hidden sections:** some sections are built but switched off: online sessions (Therapy), the Circle of Security group (Services), and "Hello!" and "Coming soon" (Contact). Turn them on with their show/hide switch.
- **Supervision & groups page:** currently switched off. Turn on **Show this page on the website** (Pages → Supervision & groups) to bring back the page and its menu link, and turn on the **Clinical supervision** fee (Pages → Fees). Nothing was deleted.
- **Fees:** each fee has a **Show on the website** switch, so you can hide one without deleting it.
- **FAQs page:** turn **Show this page on the website** (Pages → FAQs) off or on to hide or bring back the page and its menu link. Questions are grouped into topics; each topic gets a link at the top of the page.
- **Photos:** upload through any image field. Large photos are resized and compressed automatically. Always fill in the photo description (alt text).
- **Bold text in lists:** wrap words in `**double asterisks**`.
- **Links to other pages** in rich text: use paths like `/contact/`. The site adds the right prefix automatically.
- **Crisis services:** whenever you check numbers and hours against each service's website, update **Details last checked** in Pages → Support services. The crisis lines on every page are edited in Footer; all other services, including local ones, are in Pages → Support services.
- **Policy pages** can be edited but not renamed or deleted in the CMS, because the footer links to them by name.
- **Availability:** when it changes, pick the new **Current status** and update **Last updated** in New clients & enquiries. Each status has its own message, so you only write them once.
- **Fees and rebates:** the rebate and "cost after rebate" columns only appear once at least one fee has a rebate. Update **Rebates correct as at** whenever you check the amounts.
- **Button wording:** the header button and the "Ready to talk?" band both say "Make an enquiry". If you change one, change the other to match.
- **Name and title:** the line under the practice name at the top of every page comes from **Name** and **Title / role** in Pages → About. Winn's name also appears in the wording of the home page, About page, FAQs and the Site settings tagline and description.

### Giving a client edit access

Invite the client as a Pages CMS **collaborator**: open the project, go to **Collaborators**, then **Invite collaborator**, and enter their email address. They sign in with that email. They don't need a GitHub account and get no access to GitHub itself, only to the content that `.pages.yml` exposes. Remove them from the same screen. See the [collaborators guide](https://pagescms.org/docs/guides/collaborators/).

- When installing the Pages CMS GitHub App, choose **Only select repositories** and pick just this one.
- Leave the commit author at its default (the Pages CMS app). The `commit.identity: user` option would publish editors' email addresses in this public repository's history.

## Working on the code

Requires Node 22.12 or later (the deploy uses Node 24).

```sh
npm install
npm run dev      # http://localhost:4321/perch/
npm run check    # type-check .astro and .ts files
npm run build    # production build into dist/
npm run preview  # serve dist/ at http://localhost:4321/perch/
```

While `npm run dev` is running, http://localhost:4321/perch/palette/ compares the three colour palettes considered during design. That page is never part of the production build.

### How it fits together

- `src/content.config.ts` defines the schema for every content file. `.pages.yml` mirrors it field for field: **change both together**.
- Content files all live exactly two folders below `src/`. Pages CMS writes image paths as `../../assets/images/…`, so this keeps them resolving.
- `src/styles/tokens.css` holds the colours (palette "Butter Morning"), type scale and spacing. `src/styles/global.css` holds shared styles.
- `src/components/BirdMark.astro` (logo) and `BranchDivider.astro` are the bird-and-branch graphics.
- Motion is limited to a single 250 ms fade when a page loads. It's turned off for anyone whose device is set to reduce motion.
- Markdown in content is rendered by `src/lib/markdown.ts`, which adds the base path to site-relative links.

## First-time GitHub setup

1. Create the repository and push `main`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push (or run the workflow from the **Actions** tab). The site appears at https://edoyango.github.io/perch/.
4. Connect Pages CMS as described above.

## Custom domain

When the domain is bought:

1. In `astro.config.mjs`, set `SITE_URL` to the domain (e.g. `'https://www.example.com.au'`) and `BASE_PATH` to `'/'`.
2. Create `public/CNAME` containing just the domain (e.g. `www.example.com.au`).
3. At your domain registrar, add the DNS records from GitHub's guide, [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site):
   - for `www`, a `CNAME` record pointing to `edoyango.github.io`
   - for the bare domain, the four `A` records (and optional `AAAA` records) listed in that guide
4. In **Settings → Pages**, enter the domain under **Custom domain**. Once the certificate is issued, tick **Enforce HTTPS**.
5. When the real content is in place, turn on **Allow search engines** in Site settings. This removes the `noindex` tag and advertises the sitemap in `robots.txt`. (`robots.txt` is only read at a domain's root, so it only matters once the domain is live.)

## Analytics (GoatCounter)

1. Create a free site at [goatcounter.com](https://www.goatcounter.com/) (e.g. `perch.goatcounter.com`).
2. In Pages CMS → Site settings → Analytics, enter the code (`perch`).
3. Leave it empty to turn analytics off. GoatCounter doesn't use cookies. The privacy policy already mentions it.

## Before launch

- [ ] Replace placeholder contact details, address and social links (Site settings). `0491 570 156` is a fictional number reserved by ACMA, and `hello@example.com` is a reserved example address.
- [ ] Replace the practitioner's name, title, credentials, Ahpra registration number, biography and photo (About), and the home page introduction.
- [ ] Replace the placeholder fees, rebates, NDIS wording and cancellation policy (Fees).
- [ ] Check every FAQ answer matches how you work, and fill in the [bracketed] details (FAQs).
- [ ] Set the real availability, check the "Getting started" steps match how you actually work, and check the "While you wait" options (New clients & enquiries).
- [ ] Replace stock photos with your own where possible (see `CREDITS.md`).
- [ ] Fill in or hide **Local services** in the footer.
- [ ] Have the privacy policy and complaints page reviewed against your actual practices.
- [ ] Re-check every crisis service number and its hours on the service's own website, and update **Details last checked**.
- [ ] Check all wording against the [Ahpra advertising guidelines](https://www.ahpra.gov.au/Resources/Advertising-hub.aspx). For example, don't add testimonials.
- [ ] Connect the custom domain, then turn on **Allow search engines**.
