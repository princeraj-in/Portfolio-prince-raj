export interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  siteName: string;
  image: string;
  imageAlt: string;
}

const HOME_META: RouteMeta = {
  title: 'Prince Raj | AI Developer & Full Stack Engineer',
  description:
    'Portfolio of Prince Raj, an AI Developer & Full Stack Engineer building autonomous agent systems, full-stack cloud apps, and production platforms.',
  canonical: 'https://imprince.me/',
  siteName: 'Prince Raj Portfolio',
  image: 'https://imprince.me/hero_section.webp',
  imageAlt: 'Prince Raj — AI Developer & Full Stack Engineer',
};

const CHAT_META: RouteMeta = {
  title: 'Tectra AI – AI Assistant & Interactive Portfolio Chatbot',
  description:
    'Chat with Tectra AI, the intelligent assistant built by Prince Raj. Explore autonomous AI agents, full-stack architectures, live projects, and credentials.',
  canonical: 'https://imprince.me/chat',
  siteName: 'Tectra AI',
  image: 'https://imprince.me/tectra-ai-og.jpg',
  imageAlt: 'Tectra AI — Intelligent Conversational Assistant',
};

function upsertMeta(selector: string, attrs: Record<string, string>, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyRouteSeo(pathname: string) {
  if (typeof document === 'undefined') return;
  const meta = pathname === '/chat' ? CHAT_META : HOME_META;

  document.title = meta.title;
  upsertMeta('meta[name="title"]', { name: 'title' }, meta.title);
  upsertMeta('meta[name="description"]', { name: 'description' }, meta.description);
  upsertLink('canonical', meta.canonical);

  upsertMeta('meta[property="og:url"]', { property: 'og:url' }, meta.canonical);
  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, meta.siteName);
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title);
  upsertMeta('meta[property="og:description"]', { property: 'og:description' }, meta.description);
  upsertMeta('meta[property="og:image"]', { property: 'og:image' }, meta.image);
  upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt' }, meta.imageAlt);

  upsertMeta('meta[name="twitter:url"]', { name: 'twitter:url' }, meta.canonical);
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description);
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, meta.image);
  upsertMeta('meta[name="twitter:image:alt"]', { name: 'twitter:image:alt' }, meta.imageAlt);
}
