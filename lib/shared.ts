import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'TedCraft UI';
export const siteUrl = 'https://ui.frontendted.co.za';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'dev-ted',
  repo: 'tedcraft-ui',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
