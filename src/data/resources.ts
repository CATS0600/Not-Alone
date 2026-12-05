export type Locale = 'zh' | 'en';

export type CategoryId = 'chat' | 'screening' | 'articles' | 'helplines';

export interface CategoryBadge {
  id: CategoryId;
  label: Record<Locale, string>;
}

export interface FindHelpCard {
  id: string;
  category: CategoryId;
  url?: string;
  isInternalRoute?: boolean;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  regionBadge: Record<Locale, string>;
  ctaLabel: Record<Locale, string>;
  footnote?: Record<Locale, string>;
}

export interface RegionalHotline {
  id: string;
  name: Record<Locale, string>;
  region: Record<Locale, string>;
  availability: Record<Locale, string>;
  phoneDisplay: string;
  telHref: string;
  websiteUrl?: string;
  websiteLabel?: Record<Locale, string>;
  note: Record<Locale, string>;
}

export interface GlobalDirectory {
  id: string;
  name: Record<Locale, string>;
  coverage: Record<Locale, string>;
  url: string;
  ctaLabel: Record<Locale, string>;
  description: Record<Locale, string>;
}

export const CATEGORY_BADGES: Record<CategoryId, CategoryBadge> = {
  chat: {
    id: 'chat',
    label: {
      en: 'Chatting Support',
      zh: '即时对话支持',
    },
  },
  screening: {
    id: 'screening',
    label: {
      en: 'Screening',
      zh: '心理自测',
    },
  },
  articles: {
    id: 'articles',
    label: {
      en: 'Articles & Stories',
      zh: '文章与陪伴阅读',
    },
  },
  helplines: {
    id: 'helplines',
    label: {
      en: 'Global Helplines',
      zh: '国际与华语热线',
    },
  },
};

export const FIND_HELP_CARDS: FindHelpCard[] = [
  {
    id: 'twloha-find-help',
    category: 'articles',
    url: 'https://twloha.com/find-help/',
    title: {
      en: 'TWLOHA Find Help',
      zh: 'TWLOHA Find Help（求助与主题指引）',
    },
    description: {
      en: 'Compassionate guidance and vetted pathways from To Write Love on Her Arms covering depression, anxiety, grief, self-injury, and finding professional care.',
      zh: '来自非营利组织 TWLOHA 的温和指引，涵盖抑郁、焦虑、哀伤、自我伤害应对以及寻找专业心理支持的方向。',
    },
    regionBadge: {
      en: 'Global · Support Guide',
      zh: '全球可用 · 求助指南',
    },
    ctaLabel: {
      en: 'Explore Find Help',
      zh: '前往查看',
    },
  },
  {
    id: 'twloha-blog',
    category: 'articles',
    url: 'https://twloha.com/blog/',
    title: {
      en: 'TWLOHA Blog',
      zh: 'TWLOHA Blog（真实故事与希望随笔）',
    },
    description: {
      en: 'Honest essays, personal letters, and lived-experience stories reminding you in heavy seasons that healing takes time and you are not alone.',
      zh: '汇聚亲历者书信与坦诚随笔的公益博客，提醒身处低谷的你：疗愈需要时间，你依然值得被温柔相待。',
    },
    regionBadge: {
      en: 'Global · Stories & Essays',
      zh: '全球可用 · 故事随笔',
    },
    ctaLabel: {
      en: 'Read TWLOHA Blog',
      zh: '阅读博客',
    },
  },
  {
    id: 'mha-blog',
    category: 'articles',
    url: 'https://mhanational.org/blog/',
    title: {
      en: 'MHA Blog',
      zh: 'MHA Blog（心理科普与日常照护）',
    },
    description: {
      en: 'Practical, evidence-informed articles from Mental Health America covering emotional regulation, burnout, grief, anxiety, and everyday coping.',
      zh: '来自美国心理健康协会（MHA）的循证科普专栏，探讨情绪调节、倦怠、哀伤、焦虑应对与日常自我照护。',
    },
    regionBadge: {
      en: 'Global · Practical Articles',
      zh: '全球可用 · 心理科普',
    },
    ctaLabel: {
      en: 'Read MHA Blog',
      zh: '浏览文章',
    },
  },
  {
    id: 'mha-screening-hub',
    category: 'screening',
    url: 'https://screening.mhanational.org/screening-tools/',
    title: {
      en: 'MHA Mental Health Screening Tools',
      zh: 'MHA Mental Health Screening Tools（心理健康匿名自测）',
    },
    description: {
      en: 'Free, confidential, scientifically validated online mental health checks to help put words to what you may be experiencing across depression, anxiety, and more.',
      zh: '免费匿名的循证在线心理自测量表合集，帮助你温和梳理抑郁、焦虑或情绪过载等近期状态并获取后续建议。',
    },
    regionBadge: {
      en: 'Global · Free & Anonymous',
      zh: '全球可用 · 免费匿名自测',
    },
    ctaLabel: {
      en: 'Start a Screening',
      zh: '开始心理自测',
    },
  },
  {
    id: '7-cups',
    category: 'chat',
    url: 'https://www.7cups.com/',
    title: {
      en: '7 Cups',
      zh: '7 Cups（免费匿名倾听与在线对话）',
    },
    description: {
      en: 'Free, anonymous 24/7 text chat with trained volunteer active listeners whenever you need someone steady to talk through loneliness, stress, or overwhelm.',
      zh: '免费匿名的全天候文字倾听平台，由受训志愿倾听者陪你聊聊孤独、焦虑、压力或情绪低落的时刻。',
    },
    regionBadge: {
      en: 'Global · Free Listener Chat',
      zh: '全球可用 · 匿名文字倾听',
    },
    ctaLabel: {
      en: 'Connect on 7 Cups',
      zh: '进入倾听对话',
    },
  },
  {
    id: '988-lifeline-chat',
    category: 'chat',
    url: 'https://chat.988lifeline.org/',
    title: {
      en: '988 Suicide & Crisis Lifeline Chat',
      zh: '988 Suicide & Crisis Lifeline Chat（988 生命线在线对话）',
    },
    description: {
      en: 'Free, confidential 24/7 one-on-one online chat with trained crisis counselors for moments of acute distress, suicidal thoughts, or heavy emotional pain.',
      zh: '免费、保密的 24 小时一对一在线危机对话服务，由受训辅导员陪你度过极度痛苦或危机时刻。',
    },
    regionBadge: {
      en: 'US · 24/7 Live Chat',
      zh: '美国 · 24 小时在线对话',
    },
    ctaLabel: {
      en: 'Open 988 Chat',
      zh: '打开 988 对话',
    },
    footnote: {
      en: '* Available only with a US IP address; please check International Resources below for support in other regions.',
      zh: '* 提示：该网站仅在美国 IP 情况下可用；请查看下方国际资源以了解更多治疗方案。',
    },
  },
  {
    id: 'crisis-text-line',
    category: 'chat',
    url: 'https://www.crisistextline.org/',
    title: {
      en: 'Crisis Text Line',
      zh: 'Crisis Text Line（24 小时短信危机援助）',
    },
    description: {
      en: 'Free 24/7 text-based crisis support when speaking out loud feels too hard. Connect with a trained crisis counselor via SMS or web messaging.',
      zh: '当你暂时难以开口说话时，可通过文字短信获得全天候一对一危机干预与情绪支持（覆盖美、英、加、爱尔兰）。',
    },
    regionBadge: {
      en: 'US / UK / CA / IE · 24/7 Text',
      zh: '美/英/加/爱 · 全天候文字援助',
    },
    ctaLabel: {
      en: 'Visit Crisis Text Line',
      zh: '前往文字援助',
    },
  },
  {
    id: 'intl-resources',
    category: 'helplines',
    isInternalRoute: true,
    title: {
      en: 'International & Sinophone Crisis Resources',
      zh: 'International & Sinophone Crisis Resources（国际与华语紧急援助目录）',
    },
    description: {
      en: 'Direct clickable crisis hotlines across Mainland China, Hong Kong S.A.R, China, and Taiwan, China alongside verified global directories covering 130+ countries.',
      zh: '汇总中国大陆、香港、台湾可直连拨打的华语心理援助专线，以及覆盖全球 130 多个国家的权威危机干预机构目录。',
    },
    regionBadge: {
      en: '130+ Countries',
      zh: '全球多国',
    },
    ctaLabel: {
      en: 'View International Resources',
      zh: '查看国际与华语援助目录',
    },
  },
];

export const MAINLAND_CHINA_HOTLINES: RegionalHotline[] = [
  {
    id: 'tsinghua-happiness',
    name: {
      zh: '清华大学幸福公益心理服务热线',
      en: 'Tsinghua Happiness Public Welfare Hotline',
    },
    region: {
      zh: '中国大陆',
      en: 'Mainland China',
    },
    availability: {
      zh: '公益心理咨询专线',
      en: 'Public Welfare Counseling',
    },
    phoneDisplay: '400-010-0525',
    telHref: 'tel:4000100525',
    note: {
      zh: '提供温和、专业的公益心理倾听与情绪支持，面向需要陪伴与疏导的来电者。',
      en: 'Free public-welfare emotional support and psychological counseling hotline.',
    },
  },
  {
    id: 'hope-24',
    name: {
      zh: '希望 24 热线（生命危机干预）',
      en: 'Hope 24-Hour Life Crisis Intervention Hotline',
    },
    region: {
      zh: '中国大陆',
      en: 'Mainland China',
    },
    availability: {
      zh: '24 小时全天候',
      en: '24/7 Crisis Line',
    },
    phoneDisplay: '400-161-9995',
    telHref: 'tel:4001619995',
    note: {
      zh: '全年 24 小时免费生命危机干预与自杀预防热线，在艰难夜晚提供及时倾听与守护。',
      en: '24/7 confidential life crisis intervention and suicide prevention hotline across Mainland China.',
    },
  },
  {
    id: 'china-12356',
    name: {
      zh: '全国统一心理援助热线',
      en: 'National Mental Health Hotline',
    },
    region: {
      zh: '中国大陆',
      en: 'Mainland China',
    },
    availability: {
      zh: '全国统一短号',
      en: 'National Public Service',
    },
    phoneDisplay: '12356',
    telHref: 'tel:12356',
    note: {
      zh: '国家卫健系统设立的全国统一心理援助热线，提供免费情绪疏导与心理危机干预。',
      en: 'National unified public mental health assistance and crisis support service.',
    },
  },
];

export const HK_TW_HOTLINES: RegionalHotline[] = [
  {
    id: 'hk-samaritans',
    name: {
      zh: '香港撒玛利亚防止自杀会',
      en: 'The Samaritans Hong Kong',
    },
    region: {
      zh: '中国香港',
      en: 'Hong Kong S.A.R, China',
    },
    availability: {
      zh: '24 小时多语种',
      en: '24/7 Multilingual',
    },
    phoneDisplay: '2896 0000',
    telHref: 'tel:+85228960000',
    websiteUrl: 'https://samaritans.org.hk/',
    websiteLabel: {
      zh: '访问官网',
      en: 'Official site',
    },
    note: {
      zh: '提供 24 小时保密情绪支援与防止自杀服务，支持粤语、普通话及英语通话。',
      en: '24/7 confidential emotional support in Cantonese, Mandarin, English, and other languages.',
    },
  },
  {
    id: 'tw-1925',
    name: {
      zh: '台湾卫生福利部安心专线',
      en: 'Taiwan 1925 Hotline (MOHW)',
    },
    region: {
      zh: '中国台湾',
      en: 'Taiwan, China',
    },
    availability: {
      zh: '24 小时免费专线',
      en: '24/7 Free Hotline',
    },
    phoneDisplay: '1925',
    telHref: 'tel:1925',
    websiteUrl: 'https://www.mohw.gov.tw/',
    websiteLabel: {
      zh: '卫福部资讯',
      en: 'MOHW portal',
    },
    note: {
      zh: '「1925 依旧爱我」24 小时免费心理咨询与自杀防治专线，随时陪伴倾听。',
      en: '24/7 free psychological counseling and suicide prevention hotline.',
    },
  },
];

export const GLOBAL_DIRECTORIES: GlobalDirectory[] = [
  {
    id: 'find-a-helpline',
    name: {
      en: 'Find A Helpline',
      zh: 'Find A Helpline（全球免费心理热线库）',
    },
    coverage: {
      en: '130+ Countries & Regions',
      zh: '覆盖 130+ 国家与地区',
    },
    url: 'https://findahelpline.com/',
    ctaLabel: {
      en: 'Search Local Helplines',
      zh: '检索所在地热线',
    },
    description: {
      en: 'Free, confidential support directory in 130+ countries connecting visitors to verified local phone, text, and online chat services.',
      zh: '覆盖全球 130 多个国家与地区的权威公益援助检索站，可按国家与语言查找免费的电话、短信或在线对话支持。',
    },
  },
  {
    id: 'befrienders-worldwide',
    name: {
      en: 'Befrienders Worldwide',
      zh: 'Befrienders Worldwide（全球倾听陪伴网络）',
    },
    coverage: {
      en: 'Global Volunteer Network',
      zh: '全球志愿倾听中心',
    },
    url: 'https://www.befrienders.org/',
    ctaLabel: {
      en: 'Browse Support Centers',
      zh: '查看各地倾听中心',
    },
    description: {
      en: 'International network of confidential, non-judgmental emotional support centers helping people navigate distress, loneliness, and suicidal feelings.',
      zh: '由全球志愿心理倾听中心构成的国际网络，为身处痛苦、孤独或危机念头中的人提供无评判的保密陪伴。',
    },
  },
  {
    id: 'iasp-crisis-centres',
    name: {
      en: 'IASP Crisis Centres',
      zh: 'IASP Crisis Centres（国际自杀预防协会危机中心目录）',
    },
    coverage: {
      en: 'Worldwide Clinical & Crisis Directory',
      zh: '全球危机干预机构名录',
    },
    url: 'https://www.iasp.info/crisis-centres-helplines/',
    ctaLabel: {
      en: 'Open IASP Directory',
      zh: '访问 IASP 目录',
    },
    description: {
      en: 'Global directory maintained by the International Association for Suicide Prevention listing verified crisis centers and helplines across continents.',
      zh: '由国际自杀预防协会（IASP）维护的全球危机干预中心与专业求助热线名录，覆盖各大洲主要国家与地区。',
    },
  },
];
