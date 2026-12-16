export const SITE = {
  title: 'my-notes',
  description: '',
  disclaimer: '学びながらまとめた内容のため、誤りや古い情報を含む可能性があります。',
  url: import.meta.env.PUBLIC_SITE_URL ?? 'http://localhost:4321',
  themeColor: '#ffffff',
  twitterHandle: '',
  defaultOgImage: '/og-default.png',
};

export type OgType = 'website' | 'article';
