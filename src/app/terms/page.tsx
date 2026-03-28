import React from 'react';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 dark:text-zinc-300">
      <h1 className="text-3xl font-bold mb-8 text-indigo-600">利用規約</h1>
      
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-zinc-200 pb-2">第1条（適用）</h2>
        <p>本規約は、ユーザーとIIZE（以下「当サービス」）との間のサービスの利用に関わる一切の関係に適用されるものとします。</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-zinc-200 pb-2">第2条（IIZEコイン）</h2>
        <p>1. IIZEコインは当サービス内でのみ利用可能な架空通貨であり、法定通貨への換金は一切できません。</p>
        <p>2. 送金時にはシステム手数料として5%が自動的に徴収されます。</p>
        <p>3. 不正な手段によるコインの取得が判明した場合、アカウントの停止およびコインの没収を行うことがあります。</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-zinc-200 pb-2">第3条（禁止事項）</h2>
        <p>ユーザーは以下の行為を行ってはなりません。</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>公序良俗に反する投稿（216文字以内であっても同様）</li>
          <li>他者の名誉を毀損する行為</li>
          <li>IIZEコインの売買（RMT）</li>
          <li>スパム行為および拡散機能の悪用</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-zinc-200 pb-2">第4条（投稿内容の保持）</h2>
        <p>下書き機能はブラウザのLocalStorageを利用しており、データの消失について当サービスは責任を負いません。</p>
      </section>

      <p className="text-sm text-zinc-500 mt-12">制定日：2026年3月28日</p>
    </div>
  );
}
