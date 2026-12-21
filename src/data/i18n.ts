export type Lang = 'ru' | 'pl' | 'ukr' | 'eng';

export const LANG_STORAGE_KEY = 'opcydu:lang';
export const SUPPORTED_LANGS: readonly Lang[] = ['pl', 'ru', 'ukr', 'eng'];

export const LANG_META: Record<Lang, { code: string; label: string; htmlLang: string }> = {
  pl: { code: 'PL', label: 'Polski', htmlLang: 'pl' },
  ru: { code: 'RU', label: 'Русский', htmlLang: 'ru' },
  ukr: { code: 'UKR', label: 'Українська', htmlLang: 'uk' },
  eng: { code: 'ENG', label: 'English', htmlLang: 'en' },
};

export function normalizeLang(value: string | null | undefined): Lang {
  if (!value) return 'ru';
  const v = value.toLowerCase();
  if (v === 'pl') return 'pl';
  if (v === 'ukr' || v === 'uk' || v === 'ua') return 'ukr';
  if (v === 'eng' || v === 'en') return 'eng';
  return 'ru';
}

export interface ProjectTranslation {
  id: 'framegen' | 'other' | 'flyhigh';
  name: string;
  desc: string;
}

export interface LocaleDictionary {
  meta: {
    title: string;
    description: string;
  };
  skipLink: string;
  nav: {
    home: string;
    about: string;
    work: string;
    facts: string;
    contact: string;
    openPalette: string;
    openMenu: string;
    closeMenu: string;
    changeTheme: string;
    changeLang: string;
    primaryLabel: string;
    sectionsLabel: string;
  };
  theme: {
    light: string;
    dark: string;
    system: string;
  };
  hero: {
    statusLeft: string;
    statusRight: string;
    descPrefix: string;
    descFast: string;
    descAnd: string;
    descBetter: string;
    descSuffix: string;
    contactBtn: string;
    githubBtn: string;
    buildTitle: string;
    scrollHint: string;
  };
  marquee: string[];
  prompt: {
    sectionLabel: string;
    fullText: string;
    typoWord: string;
    arrowLabel: string;
    responses: string[];
  };
  projects: {
    sectionLabel: string;
    previous: string;
    next: string;
    viewProject: string;
    prevAria: string;
    nextAria: string;
    items: ProjectTranslation[];
  };
  facts: {
    f1: string;
    f2: string;
    f3: string;
    f4: string;
    f6Label: string;
    f7: string;
    f8: string;
    f9Question: string;
    f9Answer: string;
    f9HintClosed: string;
    f9HintOpen: string;
  };
  aliases: {
    sectionLabel: string;
    comingSoon: string;
  };
  quote: {
    text: string;
    author: string;
  };
  footer: {
    madeWith: string;
    backToTop: string;
    fromPoland: string;
  };
  cmdk: {
    placeholder: string;
    empty: string;
    navHint: string;
    selectHint: string;
    closeHint: string;
    hints: {
      section: string;
      appearance: string;
      language: string;
      external: string;
      action: string;
    };
    commands: {
      goHome: string;
      goAbout: string;
      goWork: string;
      goFacts: string;
      goContact: string;
      cycleTheme: string;
      langPL: string;
      langRU: string;
      langUKR: string;
      langENG: string;
      openGithub: string;
      openTelegram: string;
      copyLink: string;
      backToTop: string;
    };
  };
  toasts: {
    linkCopied: string;
    copyFailed: string;
    comingSoon: string;
    themeChanged: string;
    langChanged: string;
  };
}

export const TRANSLATIONS: Record<Lang, LocaleDictionary> = {
  ru: {
    meta: {
      title: 'opcydu — IT Team',
      description: 'opcydu — IT team, делающая сайты быстрее и лучше, чем вы можете себе представить.',
    },
    skipLink: 'К содержанию',
    nav: {
      home: 'Главная',
      about: 'О нас',
      work: 'Проекты',
      facts: 'Факты',
      contact: 'Контакты',
      openPalette: 'Открыть палитру команд',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      changeTheme: 'Сменить тему',
      changeLang: 'Сменить язык',
      primaryLabel: 'Основная навигация',
      sectionsLabel: 'Разделы',
    },
    theme: {
      light: 'Светлая',
      dark: 'Тёмная',
      system: 'Системная',
    },
    hero: {
      statusLeft: 'IT team',
      statusRight: 'открыты к проектам',
      descPrefix: '— IT team, делающая сайты',
      descFast: 'быстрее',
      descAnd: 'и',
      descBetter: 'лучше',
      descSuffix: ', чем вы можете себе представить.',
      contactBtn: 'Связаться',
      githubBtn: 'GitHub',
      buildTitle: 'Какие сайты мы создаём',
      scrollHint: 'скролл',
    },
    marquee: [
      'Быстрые сайты',
      'AI-инструменты',
      'Realtime-приложения',
      'Дизайн-инженерия',
      'Без шаблонов',
      'Чистое ремесло',
    ],
    prompt: {
      sectionLabel: 'prompt',
      fullText: 'сделай меня крутым senior разработчиком без ошшибок',
      typoWord: 'ошшибок',
      arrowLabel: '→ response',
      responses: [
        'делаю первые проэкты',
        'делаю портфолио',
        'нахожу клиентов',
        'зарабатываю деньги',
        'вступаю в крутую IT компанию',
      ],
    },
    projects: {
      sectionLabel: 'projects',
      previous: 'назад',
      next: 'далее',
      viewProject: '→ смотреть проект',
      prevAria: 'Предыдущий проект',
      nextAria: 'Следующий проект',
      items: [
        {
          id: 'framegen',
          name: 'framegen',
          desc: 'Главный проект — креативный инструмент для генерации кадров и визуальных экспериментов. Сделан с упором на производительность и точность.',
        },
        {
          id: 'other',
          name: 'other projects',
          desc: 'Больше экспериментов и небольших инструментов.',
        },
        {
          id: 'flyhigh',
          name: 'flyhigh',
          desc: 'Веб-приложение / эксперимент',
        },
      ],
    },
    facts: {
      f1: '1. неплохой разработчик',
      f2: '2. в жизни: Даниил / Даник',
      f3: '3. ИИ точно заменит часть работы',
      f4: '4. пишу код с 2023 года',
      f6Label: '6. также известен как',
      f7: '7. из Польши',
      f8: '8. писал на: Python, JavaScript, CSS, TypeScript, Rust, SQL, C++, Next.js, Node.js',
      f9Question: '9. ???',
      f9Answer: 'fav stack: JavaScript, TypeScript, React, Rust',
      f9HintClosed: 'нажми или наведи',
      f9HintOpen: 'свернуть',
    },
    aliases: {
      sectionLabel: 'aliases',
      comingSoon: 'Скоро',
    },
    quote: {
      text: '«Всегда усердно работай над чем-то по-настоящему захватывающим, иначе ты просто тратишь время впустую.»',
      author: '— Larry Page, сооснователь Google',
    },
    footer: {
      madeWith: 'Сделано с ♥ командой',
      backToTop: 'Наверх',
      fromPoland: 'из Польши с ♥',
    },
    cmdk: {
      placeholder: 'Введите команду…',
      empty: 'команды не найдены',
      navHint: '↑↓ навигация',
      selectHint: '↵ выбрать',
      closeHint: 'esc закрыть',
      hints: {
        section: 'раздел',
        appearance: 'тема',
        language: 'язык',
        external: 'ссылка',
        action: 'действие',
      },
      commands: {
        goHome: 'Перейти: Главная',
        goAbout: 'Перейти: О нас',
        goWork: 'Перейти: Проекты',
        goFacts: 'Перейти: Факты',
        goContact: 'Перейти: Контакты',
        cycleTheme: 'Переключить тему',
        langPL: 'Язык: Polski (PL)',
        langRU: 'Язык: Русский (RU)',
        langUKR: 'Язык: Українська (UKR)',
        langENG: 'Язык: English (ENG)',
        openGithub: 'Открыть GitHub',
        openTelegram: 'Открыть Telegram',
        copyLink: 'Скопировать ссылку',
        backToTop: 'Наверх страницы',
      },
    },
    toasts: {
      linkCopied: 'ссылка скопирована',
      copyFailed: 'не удалось скопировать',
      comingSoon: 'скоро',
      themeChanged: 'тема:',
      langChanged: 'язык:',
    },
  },

  pl: {
    meta: {
      title: 'opcydu — IT Team',
      description: 'opcydu — IT team, który tworzy strony szybciej i lepiej, niż możesz sobie wyobrazić.',
    },
    skipLink: 'Przejdź do treści',
    nav: {
      home: 'Start',
      about: 'O nas',
      work: 'Projekty',
      facts: 'Fakty',
      contact: 'Kontakt',
      openPalette: 'Otwórz paletę poleceń',
      openMenu: 'Otwórz menu',
      closeMenu: 'Zamknij menu',
      changeTheme: 'Zmień motyw',
      changeLang: 'Zmień język',
      primaryLabel: 'Nawigacja główna',
      sectionsLabel: 'Sekcje',
    },
    theme: {
      light: 'Jasny',
      dark: 'Ciemny',
      system: 'Systemowy',
    },
    hero: {
      statusLeft: 'IT team',
      statusRight: 'otwarci na projekty',
      descPrefix: '— IT team, który tworzy strony',
      descFast: 'szybciej',
      descAnd: 'i',
      descBetter: 'lepiej',
      descSuffix: ', niż możesz sobie wyobrazić.',
      contactBtn: 'Kontakt',
      githubBtn: 'GitHub',
      buildTitle: 'Jakie strony tworzymy',
      scrollHint: 'przewiń',
    },
    marquee: [
      'Szybkie strony',
      'Narzędzia AI',
      'Aplikacje realtime',
      'Design engineering',
      'Bez szablonów',
      'Czyste rzemiosło',
    ],
    prompt: {
      sectionLabel: 'prompt',
      fullText: 'zrób mnie świetnym senior developerem bez błędduw',
      typoWord: 'błędduw',
      arrowLabel: '→ response',
      responses: [
        'robię pierwsze projekty',
        'buduję portfolio',
        'znajduję klientów',
        'zarabiam pieniądze',
        'dołączam do świetnej firmy IT',
      ],
    },
    projects: {
      sectionLabel: 'projects',
      previous: 'poprzedni',
      next: 'następny',
      viewProject: '→ zobacz projekt',
      prevAria: 'Poprzedni projekt',
      nextAria: 'Następny projekt',
      items: [
        {
          id: 'framegen',
          name: 'framegen',
          desc: 'Główny projekt — kreatywne narzędzie do generowania klatek i eksperymentów wizualnych. Zbudowane z naciskiem na wydajność i precyzję.',
        },
        {
          id: 'other',
          name: 'other projects',
          desc: 'Więcej eksperymentów i mniejszych narzędzi.',
        },
        {
          id: 'flyhigh',
          name: 'flyhigh',
          desc: 'Aplikacja webowa / eksperyment',
        },
      ],
    },
    facts: {
      f1: '1. całkiem niezły programista',
      f2: '2. irl: Danyil / Danik',
      f3: '3. AI na pewno zabierze część pracy',
      f4: '4. piszę kod od 2023 roku',
      f6Label: '6. znany też jako',
      f7: '7. z Polski',
      f8: '8. używałem: Python, JavaScript, CSS, TypeScript, Rust, SQL, C++, Next.js, Node.js',
      f9Question: '9. ???',
      f9Answer: 'fav stack: JavaScript, TypeScript, React, Rust',
      f9HintClosed: 'kliknij lub najedź',
      f9HintOpen: 'zwiń',
    },
    aliases: {
      sectionLabel: 'aliases',
      comingSoon: 'Wkrótce',
    },
    quote: {
      text: '„Zawsze ciężko pracuj nad czymś naprawdę ekscytującym, inaczej po prostu marnujesz swój czas.”',
      author: '— Larry Page, współzałożyciel Google',
    },
    footer: {
      madeWith: 'Stworzone z ♥ przez',
      backToTop: 'Do góry',
      fromPoland: 'z Polski z ♥',
    },
    cmdk: {
      placeholder: 'Wpisz polecenie…',
      empty: 'nie znaleziono poleceń',
      navHint: '↑↓ nawigacja',
      selectHint: '↵ wybierz',
      closeHint: 'esc zamknij',
      hints: {
        section: 'sekcja',
        appearance: 'motyw',
        language: 'język',
        external: 'link',
        action: 'akcja',
      },
      commands: {
        goHome: 'Idź do: Start',
        goAbout: 'Idź do: O nas',
        goWork: 'Idź do: Projekty',
        goFacts: 'Idź do: Fakty',
        goContact: 'Idź do: Kontakt',
        cycleTheme: 'Zmień motyw',
        langPL: 'Język: Polski (PL)',
        langRU: 'Język: Русский (RU)',
        langUKR: 'Język: Українська (UKR)',
        langENG: 'Język: English (ENG)',
        openGithub: 'Otwórz GitHub',
        openTelegram: 'Otwórz Telegram',
        copyLink: 'Skopiuj link',
        backToTop: 'Wróć na górę',
      },
    },
    toasts: {
      linkCopied: 'link skopiowany',
      copyFailed: 'nie udało się skopiować',
      comingSoon: 'wkrótce',
      themeChanged: 'motyw:',
      langChanged: 'język:',
    },
  },

  ukr: {
    meta: {
      title: 'opcydu — IT Team',
      description: 'opcydu — IT team, яка створює сайти швидше та краще, ніж ви можете собі уявити.',
    },
    skipLink: 'До змісту',
    nav: {
      home: 'Головна',
      about: 'Про нас',
      work: 'Проєкти',
      facts: 'Факти',
      contact: 'Контакти',
      openPalette: 'Відкрити палітру команд',
      openMenu: 'Відкрити меню',
      closeMenu: 'Закрити меню',
      changeTheme: 'Змінити тему',
      changeLang: 'Змінити мову',
      primaryLabel: 'Основна навігація',
      sectionsLabel: 'Розділи',
    },
    theme: {
      light: 'Світла',
      dark: 'Темна',
      system: 'Системна',
    },
    hero: {
      statusLeft: 'IT team',
      statusRight: 'відкриті до проєктів',
      descPrefix: '— IT team, яка створює сайти',
      descFast: 'швидше',
      descAnd: 'та',
      descBetter: 'краще',
      descSuffix: ', ніж ви можете собі уявити.',
      contactBtn: "Зв'язатися",
      githubBtn: 'GitHub',
      buildTitle: 'Які сайти ми створюємо',
      scrollHint: 'скрол',
    },
    marquee: [
      'Швидкі сайти',
      'AI-інструменти',
      'Realtime-застосунки',
      'Дизайн-інженерія',
      'Без шаблонів',
      'Чисте ремесло',
    ],
    prompt: {
      sectionLabel: 'prompt',
      fullText: 'зроби мене крутим senior розробником без помиллок',
      typoWord: 'помиллок',
      arrowLabel: '→ response',
      responses: [
        'роблю перші проєкти',
        'збираю портфоліо',
        'знаходжу клієнтів',
        'заробляю гроші',
        'приєднуюся до крутої IT компанії',
      ],
    },
    projects: {
      sectionLabel: 'projects',
      previous: 'назад',
      next: 'далі',
      viewProject: '→ дивитись проєкт',
      prevAria: 'Попередній проєкт',
      nextAria: 'Наступний проєкт',
      items: [
        {
          id: 'framegen',
          name: 'framegen',
          desc: 'Головний проєкт — креативний інструмент для генерації кадрів і візуальних експериментів. Створений з акцентом на продуктивність і точність.',
        },
        {
          id: 'other',
          name: 'other projects',
          desc: 'Більше експериментів та невеликих інструментів.',
        },
        {
          id: 'flyhigh',
          name: 'flyhigh',
          desc: 'Веб-застосунок / експеримент',
        },
      ],
    },
    facts: {
      f1: '1. непоганий розробник',
      f2: '2. у житті: Даніїл / Данік',
      f3: '3. ШІ точно забере частину роботи',
      f4: '4. пишу код з 2023 року',
      f6Label: '6. також відомий як',
      f7: '7. з Польщі',
      f8: '8. писав на: Python, JavaScript, CSS, TypeScript, Rust, SQL, C++, Next.js, Node.js',
      f9Question: '9. ???',
      f9Answer: 'fav stack: JavaScript, TypeScript, React, Rust',
      f9HintClosed: 'натисни або наведи',
      f9HintOpen: 'згорнути',
    },
    aliases: {
      sectionLabel: 'aliases',
      comingSoon: 'Незабаром',
    },
    quote: {
      text: '«Завжди наполегливо працюй над чимось по-справжньому захопливим, інакше ти просто марнуєш свій час.»',
      author: '— Larry Page, співзасновник Google',
    },
    footer: {
      madeWith: 'Зроблено з ♥ командою',
      backToTop: 'Вгору',
      fromPoland: 'з Польщі з ♥',
    },
    cmdk: {
      placeholder: 'Введіть команду…',
      empty: 'команд не знайдено',
      navHint: '↑↓ навігація',
      selectHint: '↵ вибрати',
      closeHint: 'esc закрити',
      hints: {
        section: 'розділ',
        appearance: 'тема',
        language: 'мова',
        external: 'посилання',
        action: 'дія',
      },
      commands: {
        goHome: 'Перейти: Головна',
        goAbout: 'Перейти: Про нас',
        goWork: 'Перейти: Проєкти',
        goFacts: 'Перейти: Факти',
        goContact: 'Перейти: Контакти',
        cycleTheme: 'Перемкнути тему',
        langPL: 'Мова: Polski (PL)',
        langRU: 'Мова: Русский (RU)',
        langUKR: 'Мова: Українська (UKR)',
        langENG: 'Мова: English (ENG)',
        openGithub: 'Відкрити GitHub',
        openTelegram: 'Відкрити Telegram',
        copyLink: 'Скопіювати посилання',
        backToTop: 'Вгору сторінки',
      },
    },
    toasts: {
      linkCopied: 'посилання скопійовано',
      copyFailed: 'не вдалося скопіювати',
      comingSoon: 'незабаром',
      themeChanged: 'тема:',
      langChanged: 'мова:',
    },
  },

  eng: {
    meta: {
      title: 'opcydu — IT Team',
      description: 'opcydu — an IT team building websites faster and better than you can imagine.',
    },
    skipLink: 'Skip to content',
    nav: {
      home: 'Home',
      about: 'About',
      work: 'Work',
      facts: 'Facts',
      contact: 'Contact',
      openPalette: 'Open command palette',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      changeTheme: 'Change theme',
      changeLang: 'Change language',
      primaryLabel: 'Primary navigation',
      sectionsLabel: 'Sections',
    },
    theme: {
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
    hero: {
      statusLeft: 'IT team',
      statusRight: 'open for projects',
      descPrefix: '— an IT team building websites',
      descFast: 'faster',
      descAnd: 'and',
      descBetter: 'better',
      descSuffix: ' than you can imagine.',
      contactBtn: 'Contact',
      githubBtn: 'GitHub',
      buildTitle: 'What we build',
      scrollHint: 'scroll',
    },
    marquee: [
      'Fast websites',
      'AI tooling',
      'Realtime apps',
      'Design engineering',
      'No templates',
      'Just craft',
    ],
    prompt: {
      sectionLabel: 'prompt',
      fullText: 'turn me into a great senior developer with no mistakkes',
      typoWord: 'mistakkes',
      arrowLabel: '→ response',
      responses: [
        'ship my first projects',
        'build a strong portfolio',
        'find great clients',
        'earn real money',
        'join a top IT company',
      ],
    },
    projects: {
      sectionLabel: 'projects',
      previous: 'previous',
      next: 'next',
      viewProject: '→ view project',
      prevAria: 'Previous project',
      nextAria: 'Next project',
      items: [
        {
          id: 'framegen',
          name: 'framegen',
          desc: 'Flagship project — a creative tool for frame generation and visual experiments. Engineered for performance and precision.',
        },
        {
          id: 'other',
          name: 'other projects',
          desc: 'More experiments and compact developer tools.',
        },
        {
          id: 'flyhigh',
          name: 'flyhigh',
          desc: 'Web app / experiment',
        },
      ],
    },
    facts: {
      f1: '1. a not bad coder',
      f2: '2. irl: Danyil / Danik',
      f3: '3. ai will take jobs (for sure)',
      f4: '4. writing code since 2023',
      f6Label: '6. aka',
      f7: '7. from Poland',
      f8: '8. used to code: Python, JavaScript, CSS, TypeScript, Rust, SQL, C++, Next.js, Node.js',
      f9Question: '9. ???',
      f9Answer: 'fav stack: JavaScript, TypeScript, React, Rust',
      f9HintClosed: 'click or hover',
      f9HintOpen: 'collapse',
    },
    aliases: {
      sectionLabel: 'aliases',
      comingSoon: 'Coming soon',
    },
    quote: {
      text: '"Always work hard on something truly exciting, otherwise you\'re just wasting your time."',
      author: '— Larry Page, Google co-founder',
    },
    footer: {
      madeWith: 'Made with ♥ by',
      backToTop: 'Back to top',
      fromPoland: 'from Poland with ♥',
    },
    cmdk: {
      placeholder: 'Type a command…',
      empty: 'no commands found',
      navHint: '↑↓ navigate',
      selectHint: '↵ select',
      closeHint: 'esc close',
      hints: {
        section: 'section',
        appearance: 'appearance',
        language: 'language',
        external: 'external',
        action: 'action',
      },
      commands: {
        goHome: 'Go to Home',
        goAbout: 'Go to About',
        goWork: 'Go to Work',
        goFacts: 'Go to Facts',
        goContact: 'Go to Contact',
        cycleTheme: 'Cycle theme',
        langPL: 'Language: Polski (PL)',
        langRU: 'Language: Русский (RU)',
        langUKR: 'Language: Українська (UKR)',
        langENG: 'Language: English (ENG)',
        openGithub: 'Open GitHub',
        openTelegram: 'Open Telegram',
        copyLink: 'Copy page link',
        backToTop: 'Back to top',
      },
    },
    toasts: {
      linkCopied: 'link copied',
      copyFailed: 'copy failed',
      comingSoon: 'coming soon',
      themeChanged: 'theme:',
      langChanged: 'language:',
    },
  },
};
