// ===== 差し替えるのはこのファイルだけ =====
// events[].from: "me" | "them" / key: 転換点の名前（無ければ省略）/ phase: phases[].id
window.DATA = {
  people: {
    me:   { name: "ユウキ", short: "ユウキ" },
    them: { name: "石尾 真子さん", short: "石尾さん", org: "Oshinobi Travel（合同会社TCL Japan）" }
  },
  subject: "Sam様 秋葉原プライベートツアー",
  updated: "2026-12-07",
  status: { label: "完了・支払い待ち", next: "入金を待つ（Oshinobiは月末締め翌月25日払い）" },
  amount: { value: "66,000", unit: "円（税込）", note: "60,000円（税別）× 1グループ" },
  tourDate: "2026-11-03", // 実施日
  due: "2026-11-30",      // 支払期限
  stages: ["依頼", "見積", "合意", "実施", "請求", "入金"],
  stageNow: 5, // stages の何番目が「いまここ」か（0始まり）
  phases: [
    { id: "req",  name: "依頼と見積",   result: "グループ料金 20,000円/人で一旦承知" },
    { id: "fix",  name: "訂正と再見積", result: "プライベートと判明 → 60,000円/組を提示" },
    { id: "deal", name: "合意",         result: "60,000円（税別）で確定。請求は実施後" },
    { id: "move", name: "日程変更",     result: "11/4 → 11/3 に変更" },
    { id: "run",  name: "実施",         result: "11/3 13:00〜16:00 実施" },
    { id: "bill", name: "請求と受領",   result: "請求書 NO.027（66,000円）受領済み" }
  ],
  events: [
    { d: "2026-05-14", t: "14:52", from: "them", phase: "req",  title: "新規予約の依頼", detail: "秋葉原ツアー（グループ）／11/4 13:00〜16:00／大人2名" },
    { d: "2026-05-14", t: "15:30", from: "me",   phase: "req",  title: "受諾・料金を提示", detail: "1名あたり 20,000円（税別）" },
    { d: "2026-05-14", t: "15:52", from: "them", phase: "req",  title: "料金を承知・ゲストのWhatsAppを共有", detail: "20,000円/人（税別）" },
    { d: "2026-05-14", t: "17:12", from: "them", phase: "fix",  key: "訂正", title: "訂正とお詫び：プライベートツアーだった", detail: "グループではなくプライベート。プライベート料金で対応できるか" },
    { d: "2026-05-14", t: "18:33", from: "me",   phase: "fix",  key: "再提示", title: "プライベート料金を提示", detail: "1グループ 60,000円（税別）" },
    { d: "2026-05-15", t: "14:40", from: "them", phase: "deal", key: "合意", title: "60,000円（税別）で承知", detail: "請求書は実施後でOK" },
    { d: "2026-06-01", t: "16:56", from: "them", phase: "move", key: "日程変更", title: "日程変更の依頼", detail: "11/4 → 11/3 13:00〜16:00" },
    { d: "2026-06-01", t: "16:59", from: "me",   phase: "move", title: "変更を承知" },
    { d: "2026-11-02", t: "",      from: "me",   phase: "run",  title: "前日の連絡", detail: "明日実施。請求書はツアー後に送付" },
    { d: "2026-11-03", t: "08:22", from: "them", phase: "run",  title: "お礼" },
    { d: "2026-11-03", t: "12:13", from: "me",   phase: "run",  title: "集合場所の伝言を依頼", detail: "ゲストに既読がつかないため" },
    { d: "2026-11-04", t: "10:40", from: "me",   phase: "bill", key: "請求書", title: "実施完了の報告＋請求書を送付", detail: "請求書 NO.027／66,000円（税込）" },
    { d: "2026-11-04", t: "13:19", from: "them", phase: "bill", key: "受領", title: "請求書を受領", detail: "金額・支払期限とも問題なし。手続きを進める" }
  ],
  summary: [
    { k: "相手",     v: "石尾 真子さん", sub: "Oshinobi Travel（合同会社TCL Japan）" },
    { k: "ゲスト",   v: "Samuel Victor様（大人2名）", sub: "秋葉原プライベートツアー" },
    { k: "実施日",   v: "2026年11月3日 13:00〜16:00", sub: "当初の11月4日から変更" },
    { k: "金額",     v: "60,000円（税別）＝ 66,000円（税込）", sub: "1グループ料金で合意済み" },
    { k: "請求書",   v: "NO.027 発行済み（11/4）", sub: "受領確認済み" },
    { k: "支払期限", v: "2026年11月30日" },
    { k: "ステータス", v: "完了（支払い待ち）", sub: "Oshinobiは月末締め翌月25日払い", hi: true }
  ]
};
