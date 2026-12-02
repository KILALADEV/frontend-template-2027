export interface SiteMeta {
  title: string;
  description: string;
  ogTitle?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogUrl?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  noindex?: boolean;
  canonical?: string;
}

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}
