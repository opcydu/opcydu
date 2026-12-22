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
  id: 'brain-ilussion' | 'other' | 'menu-na-tydzien';
  name: string;
  desc: string;
  url: string;
}

export interface LocaleDictionary {
  meta: {
    title: string;
    description: string;
  };
  skipLink: string;
  nav: {
    home: string;
    prompt: string;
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
    githubMenuLabel: string;
    githubAuthor: string;
    githubCoauthor: string;
    buildTitle: string;
    buildTags: string[];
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
    otherLabel: string;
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
    and: string;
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
      title: 'opcydu — Dev Bio',
      description: 'opcydu — веб-разработка и проекты, сделанные быстрее и лучше, чем можно представить.',
    },
    skipLink: 'К содержанию',
    nav: {
      home: 'Главная',
      prompt: 'Промпт',
      about: 'Обо мне',
      work: 'Проекты',
      facts: 'Обо мне',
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
      statusLeft: 'Dev Bio',
      statusRight: 'opcydu',
      descPrefix: '— веб-разработка и проекты, созданные',
      descFast: 'быстрее',
      descAnd: 'и',
      descBetter: 'лучше',
      descSuffix: ', чем вы можете себе представить.',
      contactBtn: 'Связаться',
      githubBtn: 'GitHub',
      githubMenuLabel: 'Выбрать профиль GitHub',
      githubAuthor: 'автор',
      githubCoauthor: 'соавтор',
      buildTitle: 'Какие сайты я создаю',
      buildTags: ['Лендинги', 'Веб-приложения', 'Портфолио', 'E-commerce', 'Дашборды'],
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
      sectionLabel: 'промпт',
      fullText: 'сделай меня крутым senior разработчиком без ошшибок',
      typoWord: 'ошшибок',
      arrowLabel: '→ ответ',
      responses: [
        'делаю первые проэкты',
        'делаю портфолио',
        'нахожу клиентов',
        'зарабатываю деньги',
        'вступаю в крутую IT компанию',
      ],
    },
    projects: {
      sectionLabel: 'проекты',
      otherLabel: 'ЕЩЁ',
      previous: 'назад',
      next: 'далее',
      viewProject: '→ открыть на GitHub',
      prevAria: 'Предыдущий проект',
      nextAria: 'Следующий проект',
      items: [
        {
          id: 'brain-ilussion',
          name: 'brain-ilussion',
          desc: 'Главный проект — интерактивный эксперимент с визуальными иллюзиями и восприятием. Сделан с упором на плавность и детали.',
          url: 'https://github.com/opcydu/Brain-ilussion',
        },
        {
          id: 'other',
          name: 'другие проекты',
          desc: 'Больше репозиториев, экспериментов и небольших инструментов на GitHub.',
          url: 'https://github.com/opcydu',
        },
        {
          id: 'menu-na-tydzien',
          name: 'menu-na-tydzien',
          desc: 'Лаборатория черновиков, веб-прототипов и интерфейсных идей.',
          url: 'https://github.com/opcydu/menu-na-tydzien',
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
      f9Answer: 'любимый стек: JavaScript, TypeScript, React, Rust',
      f9HintClosed: 'нажми или наведи',
      f9HintOpen: 'свернуть',
    },
    aliases: {
      sectionLabel: 'алиасы',
      comingSoon: 'Скоро',
    },
    quote: {
      text: '«Всегда усердно работай над чем-то по-настоящему захватывающим, иначе ты просто тратишь время впустую.»',
      author: '— Larry Page, сооснователь Google',
    },
    footer: {
      madeWith: 'Сделано с ♥ командой',
      and: 'и',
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
        goAbout: 'Перейти: Обо мне',
        goWork: 'Перейти: Проекты',
        goFacts: 'Перейти: Промпт',
        goContact: 'Перейти: Контакты',
        cycleTheme: 'Переключить тему',
        langPL: 'Язык: Polski (PL)',
        langRU: 'Язык: Русский (RU)',
        langUKR: 'Язык: Українська (UKR)',
        langENG: 'Язык: English (ENG)',
        openGithub: 'Открыть GitHub (opcydu)',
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
      title: 'opcydu — Dev Bio',
      description: 'opcydu — web dev bio i projekty tworzone szybciej i lepiej, niż możesz sobie wyobrazić.',
    },
    skipLink: 'Przejdź do treści',
    nav: {
      home: 'Start',
      prompt: 'Prompt',
      about: 'O mnie',
      work: 'Projekty',
      facts: 'O mnie',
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
      statusLeft: 'Dev Bio',
      statusRight: 'opcydu',
      descPrefix: '— web dev i projekty tworzone',
      descFast: 'szybciej',
      descAnd: 'i',
      descBetter: 'lepiej',
      descSuffix: ', niż możesz sobie wyobrazić.',
      contactBtn: 'Kontakt',
      githubBtn: 'GitHub',
      githubMenuLabel: 'Wybierz profil GitHub',
      githubAuthor: 'autor',
      githubCoauthor: 'współautor',
      buildTitle: 'Jakie strony tworzę',
      buildTags: ['Landing page', 'Aplikacje webowe', 'Portfolio', 'E-commerce', 'Dashboardy'],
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
      arrowLabel: '→ odpowiedź',
      responses: [
        'robię pierwsze projekty',
        'buduję portfolio',
        'znajduję klientów',
        'zarabiam pieniądze',
        'dołączam do świetnej firmy IT',
      ],
    },
    projects: {
      sectionLabel: 'projekty',
      otherLabel: 'INNE',
      previous: 'poprzedni',
      next: 'następny',
      viewProject: '→ zobacz na GitHubie',
      prevAria: 'Poprzedni projekt',
      nextAria: 'Następny projekt',
      items: [
        {
          id: 'brain-ilussion',
          name: 'brain-ilussion',
          desc: 'Główny projekt — interaktywny eksperyment z iluzjami wizualnymi i percepcją. Zbudowany z dbałością o płynność i detale.',
          url: 'https://github.com/opcydu/Brain-ilussion',
        },
        {
          id: 'other',
          name: 'inne projekty',
          desc: 'Więcej repozytoriów, eksperymentów i mniejszych narzędzi na GitHubie.',
          url: 'https://github.com/opcydu',
        },
        {
          id: 'menu-na-tydzien',
          name: 'menu-na-tydzien',
          desc: 'Laboratorium szkiców, prototypów webowych i pomysłów na interfejsy.',
          url: 'https://github.com/opcydu/menu-na-tydzien',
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
      f9Answer: 'ulubiony stack: JavaScript, TypeScript, React, Rust',
      f9HintClosed: 'kliknij lub najedź',
      f9HintOpen: 'zwiń',
    },
    aliases: {
      sectionLabel: 'aliasy',
      comingSoon: 'Wkrótce',
    },
    quote: {
      text: '„Zawsze ciężko pracuj nad czymś naprawdę ekscytującym, inaczej po prostu marnujesz swój czas.”',
      author: '— Larry Page, współzałożyciel Google',
    },
    footer: {
      madeWith: 'Stworzone z ♥ przez zespół',
      and: 'i',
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
        goAbout: 'Idź do: O mnie',
        goWork: 'Idź do: Projekty',
        goFacts: 'Idź do: Prompt',
        goContact: 'Idź do: Kontakt',
        cycleTheme: 'Zmień motyw',
        langPL: 'Język: Polski (PL)',
        langRU: 'Język: Русский (RU)',
        langUKR: 'Język: Українська (UKR)',
        langENG: 'Język: English (ENG)',
        openGithub: 'Otwórz GitHub (opcydu)',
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
      title: 'opcydu — Dev Bio',
      description: 'opcydu — веброзробка та проєкти, створені швидше та краще, ніж можна уявити.',
    },
    skipLink: 'До змісту',
    nav: {
      home: 'Головна',
      prompt: 'Промпт',
      about: 'Про мене',
      work: 'Проєкти',
      facts: 'Про мене',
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
      statusLeft: 'Dev Bio',
      statusRight: 'opcydu',
      descPrefix: '— веброзробка та проєкти, створені',
      descFast: 'швидше',
      descAnd: 'та',
      descBetter: 'краще',
      descSuffix: ', ніж ви можете собі уявити.',
      contactBtn: "Зв'язатися",
      githubBtn: 'GitHub',
      githubMenuLabel: 'Обрати профіль GitHub',
      githubAuthor: 'автор',
      githubCoauthor: 'співавтор',
      buildTitle: 'Які сайти я створюю',
      buildTags: ['Лендінги', 'Вебзастосунки', 'Портфоліо', 'E-commerce', 'Дашборди'],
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
      sectionLabel: 'промпт',
      fullText: 'зроби мене крутим senior розробником без помиллок',
      typoWord: 'помиллок',
      arrowLabel: '→ відповідь',
      responses: [
        'роблю перші проєкти',
        'збираю портфоліо',
        'знаходжу клієнтів',
        'заробляю гроші',
        'приєднуюся до крутої IT компанії',
      ],
    },
    projects: {
      sectionLabel: 'проєкти',
      otherLabel: 'ІНШІ',
      previous: 'назад',
      next: 'далі',
      viewProject: '→ відкрити на GitHub',
      prevAria: 'Попередній проєкт',
      nextAria: 'Наступний проєкт',
      items: [
        {
          id: 'brain-ilussion',
          name: 'brain-ilussion',
          desc: 'Головний проєкт — інтерактивний експеримент із візуальними ілюзіями та сприйняттям. Створений з акцентом на плавність і деталі.',
          url: 'https://github.com/opcydu/Brain-ilussion',
        },
        {
          id: 'other',
          name: 'інші проєкти',
          desc: 'Більше репозиторіїв, експериментів та невеликих інструментів на GitHub.',
          url: 'https://github.com/opcydu',
        },
        {
          id: 'menu-na-tydzien',
          name: 'menu-na-tydzien',
          desc: 'Лабораторія чернеток, вебпрототипів та інтерфейсних ідей.',
          url: 'https://github.com/opcydu/menu-na-tydzien',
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
      f9Answer: 'улюблений стек: JavaScript, TypeScript, React, Rust',
      f9HintClosed: 'натисни або наведи',
      f9HintOpen: 'згорнути',
    },
    aliases: {
      sectionLabel: 'аліаси',
      comingSoon: 'Незабаром',
    },
    quote: {
      text: '«Завжди наполегливо працюй над чимось по-справжньому захопливим, інакше ти просто марнуєш свій час.»',
      author: '— Larry Page, співзасновник Google',
    },
    footer: {
      madeWith: 'Зроблено з ♥ командою',
      and: 'та',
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
        goAbout: 'Перейти: Про мене',
        goWork: 'Перейти: Проєкти',
        goFacts: 'Перейти: Промпт',
        goContact: 'Перейти: Контакти',
        cycleTheme: 'Перемкнути тему',
        langPL: 'Мова: Polski (PL)',
        langRU: 'Мова: Русский (RU)',
        langUKR: 'Мова: Українська (UKR)',
        langENG: 'Мова: English (ENG)',
        openGithub: 'Відкрити GitHub (opcydu)',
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
      title: 'opcydu — Dev Bio',
      description: 'opcydu — web dev bio and projects built faster and better than you can imagine.',
    },
    skipLink: 'Skip to content',
    nav: {
      home: 'Home',
      prompt: 'Prompt',
      about: 'About me',
      work: 'Work',
      facts: 'About me',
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
      statusLeft: 'Dev Bio',
      statusRight: 'opcydu',
      descPrefix: '— web dev & projects built',
      descFast: 'faster',
      descAnd: 'and',
      descBetter: 'better',
      descSuffix: ' than you can imagine.',
      contactBtn: 'Contact',
      githubBtn: 'GitHub',
      githubMenuLabel: 'Choose GitHub profile',
      githubAuthor: 'author',
      githubCoauthor: 'co-author',
      buildTitle: 'Websites I build',
      buildTags: ['Landing Pages', 'Web Apps', 'Portfolios', 'E-commerce', 'Dashboards'],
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
      otherLabel: 'OTHER',
      previous: 'previous',
      next: 'next',
      viewProject: '→ view on GitHub',
      prevAria: 'Previous project',
      nextAria: 'Next project',
      items: [
        {
          id: 'brain-ilussion',
          name: 'brain-ilussion',
          desc: 'Flagship project — an interactive experiment exploring visual illusions and perception. Crafted for smooth motion and detail.',
          url: 'https://github.com/opcydu/Brain-ilussion',
        },
        {
          id: 'other',
          name: 'other projects',
          desc: 'More repositories, experiments, and compact developer tools on GitHub.',
          url: 'https://github.com/opcydu',
        },
        {
          id: 'menu-na-tydzien',
          name: 'menu-na-tydzien',
          desc: 'A lab for web drafts, prototypes, and interface experiments.',
          url: 'https://github.com/opcydu/menu-na-tydzien',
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
      and: 'and',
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
        goAbout: 'Go to About me',
        goWork: 'Go to Work',
        goFacts: 'Go to Prompt',
        goContact: 'Go to Contact',
        cycleTheme: 'Cycle theme',
        langPL: 'Language: Polski (PL)',
        langRU: 'Language: Русский (RU)',
        langUKR: 'Language: Українська (UKR)',
        langENG: 'Language: English (ENG)',
        openGithub: 'Open GitHub (opcydu)',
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
