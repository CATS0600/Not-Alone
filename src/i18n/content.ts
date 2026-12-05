export type Locale = 'zh' | 'en';

export interface OverviewCard {
  title: string;
  body: string;
  routeLabel: string;
}

export interface SpecRow {
  label: string;
  value: string;
  mono?: boolean;
}

export interface SiteCopy {
  lang: Locale;
  ogLocale: string;
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    overview: string;
    architecture: string;
    repository: string;
    switchLabel: string;
    switchHref: string;
    switchTargetLang: Locale;
    themeToggleLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    motto: string;
    headline: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    panelHeading: string;
    panelBadge: string;
    routes: Array<{
      path: string;
      label: string;
      href: string;
    }>;
    hostLabel: string;
    hostValue: string;
    buildLabel: string;
    buildValue: string;
  };
  overview: {
    heading: string;
    lead: string;
    cards: OverviewCard[];
  };
  architecture: {
    heading: string;
    lead: string;
    rows: SpecRow[];
  };
  footer: {
    motto: string;
    zhLabel: string;
    enLabel: string;
    repoLabel: string;
    copyright: string;
  };
}

export const GITHUB_URL = 'https://github.com/CATS0600/Not-Alone';

export const content: Record<Locale, SiteCopy> = {
  zh: {
    lang: 'zh',
    ogLocale: 'zh_CN',
    meta: {
      title: 'Not Alone — For all, for everything',
      description: 'Not Alone 开放双语站点与协作空间，基于 Astro 静态架构构建并部署于 Cloudflare Pages。',
    },
    skipToContent: '跳到正文',
    nav: {
      overview: '概览',
      architecture: '架构',
      repository: '仓库',
      switchLabel: 'English',
      switchHref: '/en',
      switchTargetLang: 'en',
      themeToggleLabel: '切换明暗主题',
      menuOpenLabel: '打开导航菜单',
      menuCloseLabel: '关闭导航菜单',
    },
    hero: {
      motto: 'For all, for everything',
      headline: '面向所有人、面向一切场景的双语开放站点。',
      subline: 'Not Alone 以纯静态 HTML、清晰的双语路由和克制的排版秩序起步，为后续文档、社区内容与公开协作提供稳定基础。',
      primaryCta: '查看概览',
      secondaryCta: '访问仓库',
      panelHeading: '站点路由与部署状态',
      panelBadge: 'Static · Edge',
      routes: [
        { path: '/zh', label: '中文主页（当前）', href: '/zh' },
        { path: '/en', label: 'English landing', href: '/en' },
        { path: '/', label: '语言检测入口', href: '/' },
        { path: '/404', label: '静态兜底页面', href: '/404' },
      ],
      hostLabel: '绑定域名',
      hostValue: 'not-alone.crepus.asia',
      buildLabel: '输出模式',
      buildValue: 'Astro Static (dist/)',
    },
    overview: {
      heading: '核心结构',
      lead: '从第一版脚手架开始保持结构清晰、语义明确与零运行时负担。',
      cards: [
        {
          title: '维护独立的中英文路由',
          body: '通过明确的 /zh 与 /en 页面入口提供一致阅读体验，并配置规范的 canonical 与 hreflang 元信息。',
          routeLabel: '/zh & /en',
        },
        {
          title: '以纯静态资源分发页面',
          body: '采用 Astro static 输出与 Tailwind CSS 编译静态样式，直接由 Cloudflare Pages 全球边缘网络缓存提供服务。',
          routeLabel: 'output: static',
        },
        {
          title: '保持开放且可追溯的源码',
          body: '所有页面、布局与样式组件均托管于公开 GitHub 仓库，方便后续渐进扩展内容栏目与协作流程。',
          routeLabel: 'CATS0600/Not-Alone',
        },
      ],
    },
    architecture: {
      heading: '技术规格',
      lead: '当前站点基础设施与构建配置一览。',
      rows: [
        { label: '项目名称', value: 'Not Alone (not-alone)', mono: true },
        { label: '核心理念', value: 'For all, for everything' },
        { label: '框架与样式', value: 'Astro (output: static) + Tailwind CSS v4', mono: true },
        { label: '语言路由', value: '/zh · /en · / · /404', mono: true },
        { label: '托管平台', value: 'Cloudflare Pages (dist/)', mono: true },
        { label: '自定义域名', value: 'https://not-alone.crepus.asia', mono: true },
        { label: '代码仓库', value: 'https://github.com/CATS0600/Not-Alone', mono: true },
      ],
    },
    footer: {
      motto: 'For all, for everything',
      zhLabel: '中文',
      enLabel: 'English',
      repoLabel: 'GitHub',
      copyright: '© 2026 Not Alone',
    },
  },
  en: {
    lang: 'en',
    ogLocale: 'en_US',
    meta: {
      title: 'Not Alone — For all, for everything',
      description: 'Not Alone bilingual open platform built with Astro static output and deployed on Cloudflare Pages.',
    },
    skipToContent: 'Skip to content',
    nav: {
      overview: 'Overview',
      architecture: 'Architecture',
      repository: 'GitHub',
      switchLabel: '中文',
      switchHref: '/zh',
      switchTargetLang: 'zh',
      themeToggleLabel: 'Toggle color theme',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
    },
    hero: {
      motto: 'For all, for everything',
      headline: 'A bilingual open site built for everyone and everything.',
      subline: 'Not Alone starts with pure static HTML, explicit Chinese and English routes, and restrained typography to give documentation, community pages, and open collaboration a steady foundation.',
      primaryCta: 'Read overview',
      secondaryCta: 'View repository',
      panelHeading: 'Site routes and edge status',
      panelBadge: 'Static · Edge',
      routes: [
        { path: '/zh', label: '中文主页', href: '/zh' },
        { path: '/en', label: 'English landing (current)', href: '/en' },
        { path: '/', label: 'Language entry', href: '/' },
        { path: '/404', label: 'Static fallback page', href: '/404' },
      ],
      hostLabel: 'Custom domain',
      hostValue: 'not-alone.crepus.asia',
      buildLabel: 'Build output',
      buildValue: 'Astro Static (dist/)',
    },
    overview: {
      heading: 'Core foundation',
      lead: 'Built from day one with clear structure, readable typography, and zero server runtime overhead.',
      cards: [
        {
          title: 'Serve dedicated Chinese and English routes',
          body: 'Explicit /zh and /en pages keep navigation predictable, paired with canonical links and hreflang alternates.',
          routeLabel: '/zh & /en',
        },
        {
          title: 'Ship static HTML and CSS at the edge',
          body: 'Astro static generation and compiled Tailwind CSS deploy directly to Cloudflare Pages with no SSR adapter.',
          routeLabel: 'output: static',
        },
        {
          title: 'Keep source and structure transparent',
          body: 'Layouts, copy dictionaries, and Wrangler configuration live in a clean public repository ready for incremental growth.',
          routeLabel: 'CATS0600/Not-Alone',
        },
      ],
    },
    architecture: {
      heading: 'Technical specification',
      lead: 'Current infrastructure and build configuration for the initial scaffold.',
      rows: [
        { label: 'Project', value: 'Not Alone (not-alone)', mono: true },
        { label: 'Motto', value: 'For all, for everything' },
        { label: 'Stack', value: 'Astro (output: static) + Tailwind CSS v4', mono: true },
        { label: 'Routes', value: '/zh · /en · / · /404', mono: true },
        { label: 'Hosting', value: 'Cloudflare Pages (dist/)', mono: true },
        { label: 'Custom domain', value: 'https://not-alone.crepus.asia', mono: true },
        { label: 'Repository', value: 'https://github.com/CATS0600/Not-Alone', mono: true },
      ],
    },
    footer: {
      motto: 'For all, for everything',
      zhLabel: '中文',
      enLabel: 'English',
      repoLabel: 'GitHub',
      copyright: '© 2026 Not Alone',
    },
  },
};
