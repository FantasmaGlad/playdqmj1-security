import { ADVISORY, MAIL } from "../../links.ts";
import type { Page } from "../text.ts";

export const PAGE: Page = {
  copy: ["コピー", "コピーしました"],
  title: "PlayDQMJ1 のセキュリティ",
  description:
    "PlayDQMJ1 の脆弱性を非公開で報告し、リリースを検証するためのページです。OpenPGP 鍵、フィンガープリント、署名付き security.txt を掲載しています。",
  lead: "PlayDQMJ1 のリポジトリやサービスに脆弱性を見つけたら、GitHub または暗号化メールで、非公開でお知らせください。",
  labels: {
    identity: "ユーザー ID",
    fingerprint: "フィンガープリント",
    algorithms: "アルゴリズム",
    expires: "有効期限",
    files: "ファイル",
  },
  reportKey: "セキュリティ鍵",
  report: {
    title: "報告する",
    steps: [
      `1. <a href="${ADVISORY}">GitHub の非公開報告</a>を開いてください。GitHub アカウントがない場合は、鍵を取得し、上のフィンガープリントと一致することを確認します。`,
      "2. 報告を暗号化します。暗号化された返信を希望する場合は、ご自身の公開鍵を添付してください。",
      `3. 暗号化したファイルを <a href="mailto:${MAIL}">${MAIL}</a> に送ってください。報告は英語またはフランス語でお願いします。`,
    ],
    file: "report.txt",
  },
  releaseKey: "リリース鍵",
  verify: {
    title: "リリースを検証する",
    intro:
      "すべてのリリースのチェックサムは、リリース鍵で署名されています。ダウンロードしたフォルダーで次を実行してください。",
    outro: "署名には上のフィンガープリントが表示されます。有効な署名のないリリースは、PlayDQMJ1 のものではありません。",
  },
  scope: {
    title: "対象範囲",
    terms: [
      [
        "対象",
        "すべての PlayDQMJ1 リポジトリの最新リリースと main ブランチ、ゲームのページ、対戦サーバー、公開 API、リリース用ワークフロー。",
      ],
      [
        "対象外",
        "サービス拒否のテスト、他のプレイヤーのデータへのアクセス、ソーシャルエンジニアリング、元のゲームや本体の不具合。",
      ],
      ["目標", "7 日以内に受領を連絡し、30 日以内に最初の評価を行い、90 日以内に修正とともに公開します。"],
    ],
    policy: "ポリシー全文（英語）：",
  },
  history: {
    title: "履歴",
    events: [["2026-12-22", "サイトと鍵の運用を始めました。"]],
  },
};
