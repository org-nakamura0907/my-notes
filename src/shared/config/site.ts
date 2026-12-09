export const SITE = {
  title: 'my-notes',
  description: '',
  url: import.meta.env.PUBLIC_SITE_URL ?? 'http://localhost:4321',
  themeColor: '#ffffff',
  twitterHandle: '',
  defaultOgImage: '/og-default.png',
};

export type OgType = 'website' | 'article';
