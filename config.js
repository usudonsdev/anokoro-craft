// ここだけ書き換えれば、サイト全体に反映されます。
window.SITE = {
  name: "あのころクラフト",          // 仮の名前。「Minecraft」を名前に入れないこと（公式と誤認されるため）
  subtitle: "LEGACY CONSOLE CLUB",
  server: {
    ready: false,                    // サーバーが立ったら true にする
    javaHost: "play.example.jp",     // Java版のアドレス
    javaPort: 25565,
    bedrockHost: "play.example.jp",  // 統合版（Geyser）のアドレス
    bedrockPort: 19132,
    openDate: "近日公開",
    // 開いている時間（日本時間）。今のサーバーは決まった時間には開けず、入ろうとしたときに起動する
    // （anokoro-craft-server の server/README.md「開いている時間」。WeekdayHours・WeekendHours が空）ので、空にしておく。
    // 決まった時間に開けるようにしたら、ここに書く（例は下）。空のあいだは「入ろうとしたときに起動する」説明を出す
    hours: [
      // { days: "平日", time: "19:00〜21:00" },
      // { days: "土日・祝日・振替休日", time: "13:00〜18:00" }
    ]
  },
  links: {
    x: "",        // 例: "https://x.com/xxxx"
    discord: "",  // 例: "https://discord.gg/xxxx"
    devlog: ""    // 例: Zenn の開発記 URL
  },
  splashes: [
    "あの頃のロビーへ、おかえり。",
    "分割画面の思い出、ありますか？",
    "ワールドの端は864ブロック先",
    "雪玉は正義",
    "チュートリアル、最後までやった？",
    "セーブ中… 電源を切らないでください",
    "友達の家でやったよね",
    "Wii U ゲームパッドで遊んでた",
    "ロード画面のヒント、全部覚えてる"
  ]
};
