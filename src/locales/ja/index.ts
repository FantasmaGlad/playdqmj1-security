import type { Locale } from "../text.ts";
import { PAGE } from "./page.ts";

export const JA: Locale = {
  lang: "ja",
  territory: "ja_JP",
  name: "日本語",
  missing: "このページは存在しません。",
  share: { title: "PlayDQMJ1 のセキュリティ", lines: ["脆弱性の報告とリリースの検証"] },
  footer: {
    label: "サイトマップ",
    rights:
      "ファンによる非公式のプロジェクトであり、SQUARE ENIX とは関係ありません。『ドラゴンクエストモンスターズ ジョーカー』とその音楽の権利は、すべて ARMOR PROJECT、BIRD STUDIO、SQUARE ENIX、SUGIYAMA KOBO に帰属します。",
    game: {
      title: "ゲーム",
      play: "ビューアを開く",
      leaderboards: "ランキング",
      replays: "リプレイ",
      status: "サーバーの稼働状況",
    },
    project: {
      title: "プロジェクト",
      about: "プロジェクトについて",
      source: "ソースコード",
      copy: "Codeberg のバックアップ",
      decompilation: "逆コンパイル",
      music: "作曲ツール",
      packages: "パッケージ",
      contribute: "開発に参加する",
      report: "脆弱性を報告する",
    },
    languages: "言語",
  },
  page: PAGE,
};
