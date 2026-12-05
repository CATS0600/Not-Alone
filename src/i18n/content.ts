import type { Locale } from '../data/resources';

export interface SiteCopy {
  lang: Locale;
  ogLocale: string;
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    themeToggleLabel: string;
    langSwitchAriaLabel: string;
  };
  hero: {
    headline: string;
    body: string;
    imageAlt: string;
  };
  findHelp: {
    heading: string;
    lead: string;
  };
  intlResources: {
    metaTitle: string;
    metaDescription: string;
    backLabel: string;
    eyebrow: string;
    title: string;
    lead: string;
    mainlandHeading: string;
    mainlandSub: string;
    hkTwHeading: string;
    hkTwSub: string;
    globalHeading: string;
    globalSub: string;
    callLabel: string;
    emergencyNote: string;
  };
  footer: {
    disclaimerTitle: string;
    disclaimerBody: string;
    photoCredit: string;
    copyright: string;
  };
}

export const content: Record<Locale, SiteCopy> = {
  zh: {
    lang: 'zh',
    ogLocale: 'zh_CN',
    meta: {
      title: 'Crepus Not-Alone',
      description:
        //'Crepus Not-Alone 是一个温和、无评判的双语心理健康与情绪支持导航站，为你直连公益求助资源、匿名自测与国际及华语心理援助热线。',
        '',
    },
    skipToContent: '跳到主要内容',
    nav: {
      themeToggleLabel: '切换浅色 / 深色模式',
      langSwitchAriaLabel: '切换语言',
    },
    hero: {
      headline: '这并非你故事的结局。',
      body: '我们不知道你经历了多少苦难。但这些并不会让你变得难以承受，也不会让你成为别人的负担。如果你正在读这段话，请记住，你远比你感受到的痛苦更强大，我们可以一起渡过难关。请留下来。你不是负担。',
      imageAlt: '清晨柔和阳光穿过安静森林树叶，照亮林间小径的温柔画面',
    },
    findHelp: {
      heading: 'FIND HELP',
      lead: '无论你面临什么，你都应该获得帮助。',
    },
    intlResources: {
      metaTitle: '国际与华语紧急援助目录 — Crepus Not-Alone',
      metaDescription:
        '中国大陆、香港、台湾心理援助公益专线及覆盖全球 130 多个国家与地区的危机干预资源汇总。',
      backLabel: '← 返回主页',
      eyebrow: '国际与华语危机援助目录',
      title: '无论你在哪里，都值得即时的回应与守护。',
      lead: '我们想让您知道，很多人都曾经历过您现在的处境。情况会好转的，康复是可能的。您可以查看我们不断更新的国际求助热线和资源列表。',
      mainlandHeading: '中国大陆公益心理援助专线',
      // mainlandSub: '点击号码即可直接拨打，无需承担高昂门槛',
      mainlandSub: '',
      hkTwHeading: '中国香港 / 中国台湾心理援助专线',
      // hkTwSub: '提供 24 小时粤语、普通话 / 国语及英语保密支援',
      hkTwSub: '',
      globalHeading: '全球与多国援助目录',
      globalSub: '按所在国家、地区与语言检索免费且经核实的危机干预机构',
      callLabel: '拨打',
      emergencyNote:
        '若你或身边的人正面临即刻且危及生命的紧急危险，请立即拨打当地急救与报警电话，或前往最近医院急诊科。',
    },
    footer: {
      disclaimerTitle: '医疗与紧急情况免责声明',
      disclaimerBody:
        'Crepus Not-Alone 仅作为公益与非营利心理健康资源的导航入口，本站不提供专业医学诊断、临床心理治疗或医疗建议，亦不能替代执业医师、心理治疗师或当地紧急救援服务。若面临紧急生命危险，请立即联系当地急救中心或前往医院急诊。',
      photoCredit: '自然摄影素材来源:Unsplash。',
      copyright: 'Copyright © 2026 Crepus Not-Alone, All rights reserved.',
    },
  },
  en: {
    lang: 'en',
    ogLocale: 'en_US',
    meta: {
      title: 'Crepus Not-Alone',
      description:
        //'A warm, non-judgmental bilingual mental health routing portal connecting you to free crisis chat, screenings, supportive readings, and international helplines.',
        '',
    },
    skipToContent: 'Skip to main content',
    nav: {
      themeToggleLabel: 'Toggle light and dark theme',
      langSwitchAriaLabel: 'Switch language',
    },
    hero: {
      headline: 'This is Not The End of Your Story.',
      body: 'We don’t know all you’ve survived. But those things don’t make you too much, they don’t make you a burden. If you’re reading this right now, know that you are more than the pain you feel, and we can get through this together. Please stay. You are not a burden.',
      imageAlt: 'Soft morning sunlight filtering through quiet forest trees onto a peaceful trail',
    },
    findHelp: {
      heading: 'FIND HELP',
      lead: 'No matter what you’re facing, you deserve to be connected to help.',
    },
    intlResources: {
      metaTitle: 'International & Sinophone Crisis Resources — Crepus Not-Alone',
      metaDescription:
        'Direct crisis helplines across Mainland China, Hong Kong S.A.R, China, and Taiwan, China alongside verified global crisis directories in 130+ countries.',
      backLabel: '← Back to Find Help',
      eyebrow: 'International Resources',
      title: 'Wherever you are, support exists in your region.',
      lead: 'We want you to know that people have been where you are now. Things can get better. Healing is possible. View our growing list of international helplines and resources available to you.',
      mainlandHeading: 'Mainland China',
      // mainlandSub: 'Tap any number below to call directly for confidential public-welfare counseling or 24/7 crisis support',
      mainlandSub: '',
      hkTwHeading: 'Hong Kong S.A.R, China & Taiwan, China',
      // hkTwSub: '24/7 multilingual and Sinophone crisis prevention services',
      hkTwSub: '',
      globalHeading: 'Global & Multi-Country Directories',
      globalSub: 'Locate verified free phone, text, and chat lines anywhere in the world',
      callLabel: 'Call',
      emergencyNote:
        'If you or someone near you is in immediate physical danger, please call your local emergency number right away or go to the nearest emergency room.',
    },
    footer: {
      disclaimerTitle: 'Medical & Emergency Disclaimer',
      disclaimerBody:
        'Crepus Not-Alone curates external non-profit mental health and emotional support resources for informational routing only. This site does not provide medical advice, clinical diagnosis, or therapy, and is not a substitute for professional medical care or local emergency services.',
      photoCredit: 'Nature photography via Unsplash.',
      copyright: 'Copyright © 2026 Crepus Not-Alone, All rights reserved.',
    },
  },
};
