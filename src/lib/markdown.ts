import { Marked } from 'marked';
import { BASE } from './urls';

/**
 * Markdown used in CMS text fields and service/legal bodies.
 * Site-relative links written by editors ("/contact/") get the base path
 * prefixed so they keep working while the site lives under /perch/.
 */
const marked = new Marked({
  gfm: true,
  walkTokens(token) {
    if (token.type === 'link' && token.href.startsWith('/') && !token.href.startsWith('//') && !token.href.startsWith(BASE)) {
      token.href = BASE + token.href.slice(1);
    }
  },
});

export const renderMarkdown = (source = ''): string => marked.parse(source, { async: false });
export const renderInline = (source = ''): string => marked.parseInline(source, { async: false });
