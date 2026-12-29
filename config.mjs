// 公開前に見直す設定はここだけ
export const PROPOSAL = true;      // true: 「提案用」の帯と noindex を付ける。正式公開時に false
export const BASE = 'https://www.kaitec.tv/'; // 正式公開先。canonical / hreflang / sitemap に使う
export const FORM_ENDPOINT = '';   // フォームの送信先URL（JSONをPOST）。空の間は送信しない
export const LOCAL_MEDIA = false;  // true: docs/img/ の写真を使う（先に node fetch-media.mjs）
export const SITE_ROOT = '/kaitec-hp2/';     // 置き場所のパス（404ページ用）。独自ドメインの直下に置くときは '/'
