// 石尾さん（Oshinobi Travel）× Sam様ツアー｜Gmail thread 19e250c20ae47516（全16通）を 2026-12-07 に確認
const G = id => "https://mail.google.com/mail/?authuser=icchan417@gmail.com#all/thread-f:1865141990021428502|" + id;
window.DATA = {
  people: {
    me:   { name: "ユウキ", short: "ユウキ" },
    them: { name: "石尾 真子さん", short: "石尾さん", org: "Oshinobi Travel（合同会社TCL Japan）" }
  },
  subject: "Sam様 秋葉原プライベートツアー｜予約番号 261116498",
  updated: "2026-12-07",
  status: { label: "完了" },
  amount: { value: "66,000", unit: "円（税込）" },
  events: [
    { d: "2026-05-14", t: "14:52", from: "them", title: "新規予約の依頼", detail: "秋葉原ツアー（グループ）／11/4 13:00〜16:00／大人2名" },
    { d: "2026-05-14", t: "15:30", from: "me",   title: "受諾・料金を提示", detail: "1名あたり 20,000円（税別）" },
    { d: "2026-05-14", t: "15:52", from: "them", title: "料金を承知", detail: "20,000円/人（税別）。ゲストのWhatsAppを共有" },
    { d: "2026-05-14", t: "17:12", from: "them", key: "訂正", title: "グループではなくプライベートだった", detail: "プライベート料金で対応できるか確認したい" },
    { d: "2026-05-14", t: "18:31", from: "me",   title: "事前アンケートのお願い", detail: "ゲストに回答を依頼したい。請求書は実施後でよいか",
      files: [{ type: "LINK", name: "事前アンケート（Googleフォーム）", url: "https://docs.google.com/forms/d/e/1FAIpQLScm_VkR8xnl5CxdyTR0NYIED2mp-mLKmR5w8jNWIkxk82U8Uw/viewform" }] },
    { d: "2026-05-14", t: "18:33", from: "me",   key: "再提示", title: "プライベート料金を提示", detail: "1グループ 60,000円（税別）" },
    { d: "2026-05-15", t: "14:40", from: "them", key: "金額合意", title: "60,000円（税別）で承知", detail: "請求書は実施後でOK。アンケートはゲストへ依頼" },
    { d: "2026-05-15", t: "22:22", from: "me",   title: "承知の返信" },
    { d: "2026-06-01", t: "16:56", from: "them", key: "日程変更", title: "日程変更の依頼", detail: "11/4 → 11/3 13:00〜16:00" },
    { d: "2026-06-01", t: "16:59", from: "me",   title: "変更を承知" },
    { d: "2026-06-01", t: "17:01", from: "them", title: "お礼" },
    { d: "2026-11-02", t: "20:08", from: "me",   title: "実施前の連絡", detail: "明日予定どおり実施。請求書はツアー後にこのスレッドで送付" },
    { d: "2026-11-03", t: "08:22", from: "them", title: "お礼" },
    { d: "2026-11-03", t: "12:13", from: "me",   key: "実施", title: "集合場所の伝言を依頼", detail: "13:00 BiTO Akiba Plaza内 Vie de France。ゲストのWhatsAppに既読がつかないため" },
    { d: "2026-11-04", t: "10:40", from: "me",   key: "請求", title: "実施完了の報告と請求書の送付", detail: "請求書 NO.027／66,000円（税込・本体60,000円）／宛名 合同会社TCL Japan 御中（Oshinobi Travel 小暮様気付）／支払期限 11/30",
      files: [
        { type: "PDF", name: "20261103_合同会社TCL Japan様_秋葉原ツアー費(11月3日・Samuel Victor様・大人2名・予約番号261116498)_請求書.pdf", url: G("msg-a:r6224613790866460867"), note: "Gmailで開く" },
        { type: "LINK", name: "ゲスト向け写真ギャラリー（ルート付き）", url: "https://photos.animesenseijp.com/u5PzXBtVncQuxERh/" }
      ] },
    { d: "2026-11-04", t: "13:19", from: "them", key: "受領", title: "請求書を受領", detail: "「内容および金額（税込66,000円）、支払期限について問題ございません」" }
  ],
  summary: [
    { k: "相手",     v: "石尾 真子さん", sub: "Oshinobi Travel（合同会社TCL Japan）" },
    { k: "ゲスト",   v: "Samuel Victor様（大人2名）", sub: "秋葉原プライベートツアー／予約番号 261116498" },
    { k: "実施日",   v: "2026年11月3日 13:00〜16:00", sub: "当初の11月4日から変更" },
    { k: "金額",     v: "60,000円（税別）＝ 66,000円（税込）", sub: "1グループ料金で合意済み（5/15）" },
    { k: "請求書",   v: "NO.027 発行済み（11/4）", sub: "支払期限 2026年11月30日" },
    { k: "受領",     v: "11/4 13:19 石尾さんが確認", sub: "内容・金額・支払期限とも問題なし" },
    { k: "添付",     v: "請求書PDF 1点", sub: "本文リンク2本（アンケート・写真ギャラリー）" },
    { k: "ステータス", v: "完了", sub: "金額合意・請求書発行・受領確認まで済み", hi: true }
  ],
  note: "補足：週次未請求チェックがこの件を「金額未確定」と表示したのは、台帳データが古かったためです。2026-12-07に点検し是正済みです。"
};
