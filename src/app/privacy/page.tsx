import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 dark:text-zinc-300">
      <h1 className="text-3xl font-bold mb-8 text-indigo-600">プライバシーポリシー</h1>
      
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-zinc-200 pb-2">第1条（収集する情報）</h2>
        <p>当サービスは、以下の情報を収集します。</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>ユーザー名、メールアドレス</li>
          <li>プロフィール画像および自己紹介（bio）</li>
          <li>投稿内容（216文字以内のテキスト、画像、動画等）</li>
          <li>IIZEコインの送受信履歴（トランザクション）</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-zinc-200 pb-2">第2条（情報の利用目的）</h2>
        <p>1. ユーザー間の円滑なコミュニケーションの実現</p>
        <p>2. IIZEコイン経済圏の維持・管理（価値指数の算出を含む）</p>
        <p>3. 不正行為の防止およびセキュリティの維持</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-zinc-200 pb-2">第3条（LocalStorageの利用）</h2>
        <p>当サービスは、投稿の下書き機能をユーザーの利便性のためにLocalStorageを用いて提供いたします。当サーバー側では下書きデータは保持いたしません。</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-zinc-200 pb-2">第4条（情報の第三者提供）</h2>
        <p>ユーザーの同意を得ることなく、第三者に個人情報を提供することはありません。ただし、法令に基づく場合を除きます。</p>
      </section>

      <p className="text-sm text-zinc-500 mt-12">制定日：2026年3月28日</p>
    </div>
  );
}
