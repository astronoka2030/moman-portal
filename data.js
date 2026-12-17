// ツール一覧とアプデ履歴のデータ定義（新しい日付が上に来る順）
// 新しくツールやアプデ記事を増やす場合はここを編集するだけでOKです

const TOOLS_DATA = [
    {
        titleLine1: "同盟対決",
        titleLine2: "ポイント計算機",
        url: "https://astronoka2030.github.io/moman-calc/",
        theme: "blue",
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>'
    },
    {
        titleLine1: "輸送部隊",
        titleLine2: "レベル別報酬一覧",
        url: "https://astronoka2030.github.io/moman-yuso/",
        theme: "cyan",
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>'
    },
    {
        titleLine1: "名士スキル",
        titleLine2: "効果一覧",
        url: "https://astronoka2030.github.io/moman-meishi-skills/index.html",
        theme: "amber",
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>'
    },
    {
        titleLine1: "傑作組合せ",
        titleLine2: "効果一覧",
        url: "https://astronoka2030.github.io/moman-kessaku/",
        theme: "purple",
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>'
    },
    {
        titleLine1: "富貴栄華",
        titleLine2: "データベース",
        url: "https://astronoka2030.github.io/moman-fukieika/",
        theme: "yellow",
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>'
    },
    {
        titleLine1: "アプデ内容",
        isUpdateModal: true,
        theme: "emerald",
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>'
    }
];

const UPDATES_DATA = [
    {
        date: "2026/11/26",
        title: "アプデ内容（2026/11/26）",
        url: "https://astronoka2030.github.io/moman-update2026-11-26/",
        isLatest: true
    },
    {
        date: "2026/10/16",
        title: "アプデ内容（2026/10/16）",
        url: "https://astronoka2030.github.io/moman-update2026-10-16/",
        isLatest: false
    },
    {
        date: "2026/09/10",
        title: "アプデ内容（2026/09/10）",
        url: "https://astronoka2030.github.io/moman-update2026-09-10/",
        isLatest: false
    },
    {
        date: "2026/08/13",
        title: "アプデ内容（2026/08/13）",
        url: "https://astronoka2030.github.io/moman-update2026-08-13/",
        isLatest: false
    },
    {
        date: "2026/07/22",
        title: "アプデ内容（2026/07/22）",
        url: "https://astronoka2030.github.io/moman-update2026-07-22/",
        isLatest: false
    }
];
