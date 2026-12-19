/**
 * 運営者情報。未定の項目は null のままにする（ページには「未定」と表示される）。
 * 公開前に必ず埋めること。`pnpm check:operator` で未入力を検出できる。
 */
export const OPERATOR = {
  /** 運営者の名称（個人名または法人名） */
  name: "株式会社TWOTWO" as string | null,
  /** 運営責任者 */
  representative: null as string | null,
  /** 所在地（個人運営で非公開にする場合は、請求に応じて開示する旨を別途記載） */
  address: null as string | null,
  /** 問い合わせ先（メールアドレスまたはフォームURL） */
  contact: null as string | null,
  /** 規約・ポリシーの制定日・最終改定日（YYYY-MM-DD） */
  policyUpdated: null as string | null,
};

export const isOperatorReady = (): boolean => Object.values(OPERATOR).every((v) => v !== null && v !== "");
