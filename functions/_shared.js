// KV(データ保存)まわりの共通処理
// ------------------------------------------------------------
// APP_PASSCODE という環境変数(Cloudflare Pagesの「設定」→「環境変数」で設定)を
// あらかじめ決めておくと、その合言葉を知っている人だけがデータを読み書きできるようになる。
// 設定していない場合は誰でもアクセスできてしまうので、社外に公開する可能性がある場合は
// 必ず設定することをおすすめします。

export function checkAuth(request, env) {
  if (!env.APP_PASSCODE) return true; // 未設定なら簡易運用としてチェックしない
  const provided = request.headers.get('X-App-Passcode') || '';
  return provided === env.APP_PASSCODE;
}

export function unauthorized() {
  return jsonResponse({ error: 'unauthorized' }, 401);
}

export function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      // 同じCloudflare Pages上のページから呼ぶだけなので基本的には不要だが、
      // 念のため付けておく(別オリジンからの読み書きを防ぐならここを絞る)
      'Cache-Control': 'no-store'
    }
  });
}
