import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

export default function TaskInput({ onSubmit, loading, error }) {
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !deadline) return;
    onSubmit({ title: title.trim(), deadline });
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg border border-amber-100 p-8 space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-800 px-4 py-1.5 rounded-full text-sm font-medium">
            <Sparkles size={16} />
            AI 拖延症教练
          </div>
          <h2 className="text-2xl font-bold text-gray-800">今天有什么大任务要攻克？</h2>
          <p className="text-gray-500 text-sm">
            告诉我任务和截止日期，我帮你拆成每天一小步 🐢
          </p>
        </div>

        {/* Title Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            任务标题
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder='例如："完成机器学习期末论文"'
            className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 outline-none text-gray-800 placeholder-gray-400
              ${error ? 'border-red-400 bg-red-50' : 'border-amber-200 bg-amber-50/50 focus:border-amber-400 focus:bg-white'}
            `}
            disabled={loading}
          />
        </div>

        {/* Deadline Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            截止日期
          </label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 outline-none text-gray-800
              ${error ? 'border-red-400 bg-red-50' : 'border-amber-200 bg-amber-50/50 focus:border-amber-400 focus:bg-white'}
            `}
            disabled={loading}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !title.trim() || !deadline}
          className="w-full py-3.5 rounded-xl font-semibold text-white transition-all duration-200
            bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600
            disabled:opacity-50 disabled:cursor-not-allowed
            shadow-md hover:shadow-lg active:scale-[0.98]
            flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              教练正在帮你拆解，稍微耐心一点...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              让 AI 教练帮我拆解
            </>
          )}
        </button>
      </form>
    </div>
  );
}
