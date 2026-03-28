import PostComposer from '@/components/PostComposer';
import ValueIndexChart from '@/components/ValueIndexChart';
import { TrendingUp, Users, Wallet, Hash, Award, Bell } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 px-4 py-8">
        
        {/* Left Sidebar - Navigation */}
        <aside className="lg:col-span-3 space-y-4 sticky top-8 h-fit hidden lg:block">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-2xl font-black italic text-indigo-600 mb-8 tracking-tighter">IIZE.</h2>
            <nav className="space-y-2">
              <NavItem icon={<TrendingUp />} label="トレンド" active />
              <NavItem icon={<Users />} label="コミュニティ" />
              <NavItem icon={<Wallet />} label="ウォレット" />
              <NavItem icon={<Award />} label="ランキング" />
              <NavItem icon={<Bell />} label="通知" />
            </nav>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="font-bold mb-2">ログインボーナス!</h3>
            <p className="text-sm opacity-90 mb-4">今日も「イイゼ！」して、5 IIZEを獲得しましょう。</p>
            <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-xl font-bold transition-colors">
              受け取る
            </button>
          </div>
        </aside>

        {/* Main Feed */}
        <section className="lg:col-span-6 space-y-6">
          <PostComposer />
          
          {/* Post Feed Placeholder */}
          <div className="space-y-4">
            <MockPost 
              author="佐藤" 
              content="IIZEコイン経済圏、面白くなりそうですね。216文字という制限が絶妙です。 #IIZE #SNS" 
              iizeCount={42} 
            />
            <MockPost 
              author="田中" 
              content="画像圧縮も自動で入ってるの助かる！HLS動画対応も楽しみですね。 Ƶ1.5 送金しました！" 
              iizeCount={12} 
              hasImage
            />
          </div>
        </section>

        {/* Right Sidebar - Stats & Trends */}
        <aside className="lg:col-span-3 space-y-6 sticky top-8 h-fit">
          <ValueIndexChart />
          
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Hash className="w-5 h-5 text-indigo-500" /> 
              注目のハッシュタグ
            </h3>
            <div className="space-y-4">
              <TrendItem tag="IIZE価値指数" count="1.2k" />
              <TrendItem tag="イイゼ経済圏" count="842" />
              <TrendItem tag="216文字の奇跡" count="156" />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-medium ${active ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400' : 'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400'}`}>
      <span className="w-5 h-5">{icon}</span>
      {label}
    </button>
  );
}

function TrendItem({ tag, count }: { tag: string, count: string }) {
  return (
    <div className="group cursor-pointer">
      <p className="text-zinc-400 text-xs">トレンド中</p>
      <p className="font-bold group-hover:text-indigo-500 transition-colors">#{tag}</p>
      <p className="text-zinc-400 text-xs">{count} 投稿</p>
    </div>
  );
}

function MockPost({ author, content, iizeCount, hasImage = false }: { author: string, content: string, iizeCount: number, hasImage?: boolean }) {
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-all cursor-pointer">
      <div className="flex gap-4">
        <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="flex justify-between items-center text-sm font-medium">
            <span>{author}</span>
            <span className="text-zinc-400">2時間前</span>
          </div>
          <p className="text-lg leading-relaxed">{content}</p>
          {hasImage && (
            <div className="aspect-video bg-zinc-100 dark:bg-zinc-800 rounded-xl overflow-hidden">
               {/* Mock Image */}
               <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center">
                  <span className="text-zinc-400">画像（圧縮済み）</span>
               </div>
            </div>
          )}
          <div className="flex items-center gap-6 pt-2 text-zinc-500">
            <button className="flex items-center gap-2 hover:text-rose-500 transition-colors">
              <span className="text-lg">👍</span>
              <span>{iizeCount}</span>
            </button>
            <button className="flex items-center gap-2 hover:text-indigo-500 transition-colors">
              <span className="text-lg">💬</span>
              <span>8</span>
            </button>
            <button className="flex items-center gap-2 hover:text-emerald-500 transition-colors">
              <span className="text-lg">🔁</span>
              <span>4</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
