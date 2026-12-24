import type { IllustrationName } from "@/lib/illustrations";
import type { Safari } from "@/lib/install";
import type { Locale } from "@/lib/locales";

/** Texts of the form of a new note. */
export interface ComposerMessages {
  about: string;
  account: string;
  another: string;
  attachFiles: string;
  close: string;
  copyLink: string;
  create: string;
  failed: string;
  dropFiles: string;
  filesTooLarge: string;
  folder: string;
  heading: string;
  hint: string;
  keys: string;
  link: string;
  linkHint: string;
  offline: string;
  placeholder: string;
  ready: string;
  removeFile: string;
  signedOut: string;
  signOut: string;
  tooManyNotes: string;
}

/** Texts of the page on which a note is opened. */
export interface ReaderMessages {
  title: string;
  description: string;
  copyText: string;
  damaged: string;
  damagedHint: string;
  failed: string;
  failedHint: string;
  fileHint: string;
  gone: string;
  goneHint: string;
  loading: string;
  open: string;
  opened: string;
  openedHint: string;
  ready: string;
  readyHint: string;
  retry: string;
  write: string;
  save: string;
  saveAll: string;
  saveAllHint: string;
  saved: string;
  saveFile: string;
  saveFileHint: string;
}

/** Texts of the website in one language. */
export interface Messages {
  title: string;
  description: string;
  headline: string;
  lead: string;
  start: string;
  open: string;
  signIn: string;
  download: string;
  languages: string;
  docs: string;
  notFound: string;
  home: string;
  ornament: string;
  features: { illustration: IllustrationName; title: string; text: string }[];
  copy: { copied: string; failed: string };
  cookies: { title: string; text: string; more: string; close: string };
  /** Texts about the installation and the new versions of the application. */
  install: Record<"title" | Safari | "newVersion" | "update", string>;
  composer: ComposerMessages;
  reader: ReaderMessages;
}

/** Texts of the website in each language. */
export const messages: Record<Locale, Messages> = {
  be: {
    title: "Znichka — аднаразовыя запіскі",
    description:
      "Зашыфраваныя запіскі, якія адкрываюцца адзін раз і знікаюць. Для пароляў і ўсяго, што не варта пакідаць у перапісцы.",
    headline: "Запіска, якая адкрываецца адзін\u00a0раз",
    lead: "Адпраўце пароль ці сакрэт спасылкай. Атрымальнік прачытае запіску, і яна знікне, як знічка.",
    start: "Пачаць",
    open: "Адкрыць",
    signIn: "Увайсці",
    download: "Спампаваць для Mac",
    languages: "Мова",
    docs: "Дакументацыя",
    notFound: "Старонка не знойдзена",
    home: "На галоўную",
    ornament: "Арнамент «Знічка»: зорка з крыжыкаў, якая падае",
    features: [
      {
        illustration: "code",
        title: "Адкрыты код",
        text: "Код сайта, сервера і праграмы для Mac ляжыць на GitHub пад ліцэнзіяй Apache 2.0. Шыфраванне можна праверыць самім.",
      },
      {
        illustration: "keyboard",
        title: "Усё з клавіятуры",
        text: "⌘↩ або Ctrl+Enter стварае спасылку, Enter яе капіюе, ⌘O дадае файлы, N адкрывае новую запіску. Усе клавішы пакажа «?».",
      },
      {
        illustration: "light",
        title: "Мала важыць",
        text: "Праграма для Mac займае 8,8 МБ, а спампаваць трэба толькі 4,2 МБ.",
      },
      {
        illustration: "fast",
        title: "Працуе імгненна",
        text: "19 МБ файлаў шыфруюцца прыкладна за 0,02 секунды на Mac з чыпам M4.",
      },
      {
        illustration: "button",
        title: "Атрымальніку не патрэбны акаўнт",
        text: "Дастаткова адкрыць спасылку і націснуць кнопку. Папярэдні прагляд у месенджары запіску не спаліць.",
      },
      {
        illustration: "once",
        title: "Адзін раз",
        text: "Запіска выдаляецца з сервера ў той момант, калі яе адкрываюць. Калі ніхто не адкрыў, праз тыдзень яна знікне сама.",
      },
      {
        illustration: "key",
        title: "Ключ толькі ў спасылцы",
        text: "Тэкст і файлы шыфруюцца на вашай прыладзе. На сервер трапляе толькі шыфр, прачытаць яго там нельга.",
      },
      {
        illustration: "document",
        title: "З файламі",
        text: "Да 100 файлаў, разам да 20 МБ. Іх можна перацягнуць у запіску, а атрымальнік захавае кожны асобна або ўсе разам.",
      },
    ],
    copy: {
      copied: "Скапіявана",
      failed: "Не скапіявалася. Вылучыце тэкст і скапіруйце яго.",
    },
    cookies: {
      title: "Паведамленне пра cookie",
      text: "Cookie патрэбныя нам толькі для ўваходу ў акаўнт. Для рэкламы і аналітыкі мы іх не ставім. Браўзер таксама запомніць, што вы закрылі гэта паведамленне.",
      more: "Падрабязней",
      close: "Зразумела",
    },
    install: {
      title: "Усталяваць",
      phone:
        "Націсніце «Абагуліць», потым «На экран „Дадому“». Праграма на экране трымае даныя асобна ад Safari, таму ўвайсці трэба будзе яшчэ раз.",
      mac: "У радку меню абярыце «Файл», потым «Дадаць у Dock».",
      newVersion: "Ёсць новая версія",
      update: "Абнавіць",
    },
    composer: {
      about: "Пра прадукт",
      account: "Акаўнт",
      another: "Новая запіска",
      attachFiles: "Прыкласці файлы",
      close: "Закрыць",
      copyLink: "Скапіяваць спасылку",
      create: "Стварыць спасылку",
      failed: "Не атрымалася. Паспрабуйце яшчэ раз.",
      dropFiles: "Адпусціце файлы, каб прыкласці",
      filesTooLarge: "Можна прыкласці да 100 файлаў, разам не больш за 20 МБ.",
      folder: "Папку прыкласці нельга. Спачатку зрабіце з яе архіў.",
      heading: "Новая запіска",
      hint: "Запіска адкрыецца адзін раз на працягу 7 дзён. Файлы, разам да 20 МБ, можна перацягнуць сюды або ўставіць з буфера.",
      keys: "Клавішы",
      link: "Спасылка на запіску",
      linkHint:
        "Скапіруйце яе зараз: пазней паказаць спасылку мы не зможам. Самі яе не адкрывайце, інакш запіска знікне.",
      offline:
        "Няма сувязі. Тэкст можна пісаць, а спасылку стварыць, калі з’явіцца інтэрнэт.",
      placeholder: "Пароль, код або сакрэт",
      ready: "Спасылка гатовая",
      removeFile: "Прыбраць",
      signedOut:
        "Вы выйшлі з акаўнта. Скапіруйце тэкст, абнавіце старонку і ўвайдзіце зноў.",
      signOut: "Выйсці",
      tooManyNotes:
        "Занадта шмат непрачытаных запісак або файлаў. Пачакайце, пакуль іх адкрыюць.",
    },
    reader: {
      title: "Вам запіска",
      description: "Яе можна адкрыць толькі адзін раз.",
      copyText: "Скапіяваць тэкст",
      damaged: "Спасылка няпоўная",
      damagedHint:
        "Скапіруйце яе цалкам і адкрыйце зноў. Запіска не адкрывалася.",
      failed: "Не атрымалася адкрыць запіску",
      failedHint:
        "Праверце злучэнне і паспрабуйце яшчэ раз. Калі сувязь абарвалася пасярэдзіне, у гэтай укладцы запіску можна адкрыць яшчэ 15 хвілін.",
      fileHint:
        "Унутры ёсць файлы. Адкрывайце ў звычайным браўзеры, а не ўнутры месенджара: там яны могуць не захавацца.",
      gone: "Запіскі няма",
      goneHint:
        "Яе ўжо адкрылі, скончыўся тэрмін або спасылка з памылкай. Калі запіску адкрылі не вы, скажыце пра гэта адпраўніку.",
      loading: "Загрузка…",
      open: "Адкрыць запіску",
      opened: "Запіска",
      openedHint:
        "На серверы яе ўжо няма. Пасля закрыцця старонкі прачытаць яе зноў будзе нельга.",
      ready: "Вам запіска",
      readyHint: "Яна адкрыецца толькі адзін раз і адразу знікне з сервера.",
      retry: "Паспрабаваць яшчэ раз",
      write: "Напісаць сваю запіску",
      save: "Захаваць",
      saveAll: "Захаваць усе (ZIP)",
      saveAllHint:
        "Захавайце файлы да закрыцця старонкі: на серверы іх ужо няма.",
      saved: "захавана",
      saveFile: "Захаваць файл",
      saveFileHint:
        "Захавайце файл да закрыцця старонкі: на серверы яго ўжо няма.",
    },
  },
  ru: {
    title: "Znichka — одноразовые записки",
    description:
      "Зашифрованные записки, которые открываются один раз и исчезают. Для паролей и всего, что не стоит оставлять в переписке.",
    headline: "Записка, которая открывается один\u00a0раз",
    lead: "Отправьте пароль или секрет ссылкой. Получатель прочитает записку, и она исчезнет, как падающая звезда.",
    start: "Начать",
    open: "Открыть",
    signIn: "Войти",
    download: "Скачать для Mac",
    languages: "Язык",
    docs: "Документация",
    notFound: "Страница не найдена",
    home: "На главную",
    ornament: "Орнамент «Знічка»: падающая звезда из крестиков",
    features: [
      {
        illustration: "code",
        title: "Открытый код",
        text: "Код сайта, сервера и приложения для Mac лежит на GitHub под лицензией Apache 2.0. Шифрование можно проверить самим.",
      },
      {
        illustration: "keyboard",
        title: "Всё с клавиатуры",
        text: "⌘↩ или Ctrl+Enter создаёт ссылку, Enter её копирует, ⌘O прикладывает файлы, N открывает новую записку. Все клавиши покажет «?».",
      },
      {
        illustration: "light",
        title: "Мало весит",
        text: "Приложение для Mac занимает 8,8 МБ, а скачать нужно всего 4,2 МБ.",
      },
      {
        illustration: "fast",
        title: "Работает мгновенно",
        text: "19 МБ файлов шифруются примерно за 0,02 секунды на Mac с чипом M4.",
      },
      {
        illustration: "button",
        title: "Получателю не нужен аккаунт",
        text: "Достаточно открыть ссылку и нажать кнопку. Предпросмотр в мессенджере записку не сожжёт.",
      },
      {
        illustration: "once",
        title: "Один раз",
        text: "Записка удаляется с сервера в тот момент, когда её открывают. Если никто не открыл, через неделю она исчезнет сама.",
      },
      {
        illustration: "key",
        title: "Ключ только в ссылке",
        text: "Текст и файлы шифруются на вашем устройстве. На сервер попадает только шифр, прочитать его там нельзя.",
      },
      {
        illustration: "document",
        title: "С файлами",
        text: "До 100 файлов, вместе до 20 МБ. Их можно перетащить в записку, а получатель сохранит каждый отдельно или все сразу.",
      },
    ],
    copy: {
      copied: "Скопировано",
      failed: "Не скопировалось. Выделите текст и скопируйте его.",
    },
    cookies: {
      title: "Сообщение о cookie",
      text: "Cookie нужны нам только для входа в аккаунт. Для рекламы и аналитики мы их не ставим. Браузер также запомнит, что вы закрыли это сообщение.",
      more: "Подробнее",
      close: "Понятно",
    },
    install: {
      title: "Установить",
      phone:
        "Нажмите «Поделиться», затем «На экран „Домой“». Приложение на экране хранит данные отдельно от Safari, поэтому войти нужно будет ещё раз.",
      mac: "В строке меню выберите «Файл», затем «Добавить в Dock».",
      newVersion: "Есть новая версия",
      update: "Обновить",
    },
    composer: {
      about: "О продукте",
      account: "Аккаунт",
      another: "Новая записка",
      attachFiles: "Приложить файлы",
      close: "Закрыть",
      copyLink: "Скопировать ссылку",
      create: "Создать ссылку",
      failed: "Не получилось. Попробуйте ещё раз.",
      dropFiles: "Отпустите файлы, чтобы приложить",
      filesTooLarge: "Можно приложить до 100 файлов, вместе не больше 20 МБ.",
      folder: "Папку приложить нельзя. Сначала сделайте из неё архив.",
      heading: "Новая записка",
      hint: "Записка откроется один раз в течение 7 дней. Файлы, вместе до 20 МБ, можно перетащить сюда или вставить из буфера.",
      keys: "Клавиши",
      link: "Ссылка на записку",
      linkHint:
        "Скопируйте её сейчас: позже показать ссылку мы не сможем. Сами её не открывайте, иначе записка исчезнет.",
      offline:
        "Нет связи. Текст можно писать, а ссылку создать, когда появится интернет.",
      placeholder: "Пароль, код или секрет",
      ready: "Ссылка готова",
      removeFile: "Убрать",
      signedOut:
        "Вы вышли из аккаунта. Скопируйте текст, обновите страницу и войдите снова.",
      signOut: "Выйти",
      tooManyNotes:
        "Слишком много непрочитанных записок или файлов. Подождите, пока их откроют.",
    },
    reader: {
      title: "Вам записка",
      description: "Её можно открыть только один раз.",
      copyText: "Скопировать текст",
      damaged: "Ссылка неполная",
      damagedHint:
        "Скопируйте её целиком и откройте снова. Записка не открывалась.",
      failed: "Не удалось открыть записку",
      failedHint:
        "Проверьте соединение и попробуйте ещё раз. Если связь оборвалась посередине, в этой вкладке записку можно открыть ещё 15 минут.",
      fileHint:
        "Внутри есть файлы. Открывайте в обычном браузере, а не внутри мессенджера: там они могут не сохраниться.",
      gone: "Записки нет",
      goneHint:
        "Её уже открыли, истёк срок или в ссылке ошибка. Если записку открыли не вы, скажите об этом отправителю.",
      loading: "Загрузка…",
      open: "Открыть записку",
      opened: "Записка",
      openedHint:
        "На сервере её уже нет. После закрытия страницы прочитать её снова будет нельзя.",
      ready: "Вам записка",
      readyHint: "Она откроется только один раз и сразу исчезнет с сервера.",
      retry: "Попробовать ещё раз",
      write: "Написать свою записку",
      save: "Сохранить",
      saveAll: "Сохранить все (ZIP)",
      saveAllHint:
        "Сохраните файлы до закрытия страницы: на сервере их уже нет.",
      saved: "сохранено",
      saveFile: "Сохранить файл",
      saveFileHint:
        "Сохраните файл до закрытия страницы: на сервере его уже нет.",
    },
  },
  en: {
    title: "Znichka — one-time notes",
    description:
      "Encrypted notes that open once and disappear. For passwords and anything that should not stay in a chat.",
    headline: "A note that opens only\u00a0once",
    lead: "Send a password or a secret as a link. The recipient reads the note, and it is gone like a shooting star.",
    start: "Get started",
    open: "Open",
    signIn: "Sign in",
    download: "Download for Mac",
    languages: "Language",
    docs: "Docs",
    notFound: "Page not found",
    home: "Go to the home page",
    ornament: "The “Znichka” ornament: a shooting star of cross-stitches",
    features: [
      {
        illustration: "code",
        title: "Open source",
        text: "The code of the site, the server and the Mac app is on GitHub under the Apache 2.0 license. You can check the encryption yourself.",
      },
      {
        illustration: "keyboard",
        title: "Keyboard friendly",
        text: "⌘↩ or Ctrl+Enter creates the link, Enter copies it, ⌘O attaches files, N starts a new note. Press “?” to see all the keys.",
      },
      {
        illustration: "light",
        title: "Lightweight",
        text: "The Mac app takes 8.8 MB, and the download is only 4.2 MB.",
      },
      {
        illustration: "fast",
        title: "Blazing fast",
        text: "19 MB of files are encrypted in about 0.02 seconds on a Mac with the M4 chip.",
      },
      {
        illustration: "button",
        title: "No account for the recipient",
        text: "They open the link and press a button. A link preview in a messenger does not use up the note.",
      },
      {
        illustration: "once",
        title: "Only once",
        text: "The note is deleted from the server the moment it is opened. If nobody opens it, it disappears by itself in a week.",
      },
      {
        illustration: "key",
        title: "The key is only in the link",
        text: "The text and the files are encrypted on your device. The server cannot read them.",
      },
      {
        illustration: "document",
        title: "With files",
        text: "Up to 100 files, 20 MB in total. Drop them on the note, and the recipient saves them one by one or all at once.",
      },
    ],
    copy: {
      copied: "Copied",
      failed: "Could not copy. Select the text and copy it.",
    },
    cookies: {
      title: "Cookie notice",
      text: "We only use cookies to keep you signed in, not for ads or analytics. Your browser will also remember that you closed this message.",
      more: "Learn more",
      close: "Got it",
    },
    install: {
      title: "Install",
      phone:
        "Tap Share, then “Add to Home Screen”. The app on the Home Screen keeps its data apart from Safari, so you will sign in once more.",
      mac: "In the menu bar choose “File”, then “Add to Dock”.",
      newVersion: "A new version is available",
      update: "Update",
    },
    composer: {
      about: "About",
      account: "Account",
      another: "New note",
      attachFiles: "Attach files",
      close: "Close",
      copyLink: "Copy link",
      create: "Create link",
      failed: "Something went wrong. Please try again.",
      dropFiles: "Drop the files to attach them",
      filesTooLarge: "You can attach up to 100 files, 20 MB in total.",
      folder: "You cannot attach a folder. Compress it first.",
      heading: "New note",
      hint: "The note opens once, within 7 days. You can drop files here or paste them, up to 20 MB in total.",
      keys: "Keys",
      link: "Link to the note",
      linkHint:
        "Copy it now: we cannot show the link again. Do not open it yourself, or the note will be gone.",
      offline:
        "No connection. You can write the text now and create the link when you are back online.",
      placeholder: "A password, a code or a secret",
      ready: "The link is ready",
      removeFile: "Remove",
      signedOut:
        "You are signed out. Copy your text, reload the page and sign in again.",
      signOut: "Sign out",
      tooManyNotes:
        "Too many unread notes or files. Wait until they are opened.",
    },
    reader: {
      title: "A note for you",
      description: "It can be opened only once.",
      copyText: "Copy text",
      damaged: "The link is incomplete",
      damagedHint:
        "Copy the whole link and open it again. The note has not been opened.",
      failed: "Could not open the note",
      failedHint:
        "Check your connection and try again. If it was lost halfway, you can open the note in this tab for 15 more minutes.",
      fileHint:
        "There are files inside. Open the note in a regular browser, not inside a messenger, where they may not be saved.",
      gone: "There is no note",
      goneHint:
        "It has been opened already, has expired, or the link has a mistake. If it was not you who opened it, tell the sender.",
      loading: "Loading…",
      open: "Open the note",
      opened: "Note",
      openedHint:
        "It is no longer on the server. You cannot read it again after you close this page.",
      ready: "A note for you",
      readyHint:
        "It opens only once and disappears from the server right away.",
      retry: "Try again",
      write: "Write your own note",
      save: "Save",
      saveAll: "Save all (ZIP)",
      saveAllHint:
        "Save the files before you close this page: they are no longer on the server.",
      saved: "saved",
      saveFile: "Save file",
      saveFileHint:
        "Save the file before you close this page: it is no longer on the server.",
    },
  },
};
