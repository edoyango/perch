import { getCollection, type CollectionKey, type CollectionEntry } from 'astro:content';
import { serviceCategories } from '../content.config';

type SingleKey = Exclude<CollectionKey, 'services' | 'legal'>;

/** Data from a collection that holds exactly one YAML file (site settings, a page). */
export async function getSingle<K extends SingleKey>(key: K): Promise<CollectionEntry<K>['data']> {
  const entries = await getCollection(key);
  if (entries.length !== 1) {
    throw new Error(
      `Expected exactly one entry in "${key}", found ${entries.length}. ` +
        `Check its file in src/content/ exists and is valid. If the dev server was started before ` +
        `src/content.config.ts was created or changed, restart it (npm run dev).`,
    );
  }
  return entries[0]!.data;
}

/** Visible services in the given categories, in their CMS order. */
export async function getServices(...categories: (typeof serviceCategories)[number][]) {
  const all = await getCollection('services', ({ data }) => data.visible && categories.includes(data.category));
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}
