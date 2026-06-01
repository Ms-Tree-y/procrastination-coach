import { useState } from 'react';
import { Heart, Loader2, Lightbulb, CheckCircle2 } from 'lucide-react';

const QUICK_OPTIONS = [
  { emoji: '😰', label: '怕写不好', value: '我怕自己写不好，做出来会被人笑话或者分数很低' },
  { emoji: '😴', label: '觉得太简单所以拖着', value: '这件事太简单了，没什么挑战，等有状态了再说' },
  { emoji: '😵', label: '现在没状态', value: '我现在完全没有状态，脑子好乱，根本不想动' },
];

export default function AntiProcDialog({ visible, thought, advice, onClose, onSubmitThought, loading }) {
  const [selectedQuick, setSelectedQuick] = useState('');
  const [customThought, setCustomThought] = useState('');

  if (!visible) return null;

  const handleQuickSelect = (option) => {
    setSelectedQuick(option.value);
    setCustomThought('');
  };

  const handleCustomInput = (e) => {
    setCustomThought(e.target.value);
    setSelectedQuick('');
  };

  const activeThought = customThought || selectedQuick;

  const handleSubmit = () => {
    if (!activeThought.trim() || loading) return;
    onSubmitThought(activeThought);
  };

  const handleClose = () => {
    setSelectedQuick('');
    setCustomThought('');
    onClose();
  };

  const handleReset = () => {
    setSelectedQuick('');
    setCustomThought('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={advice ? handleClose : undefined}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl border border-amber-100 w-full max-w-lg max-h-[90vh] overflow-y-auto p-8 space-y-6 animate-in">
        {/* Decorative header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full">
            <Heart size={32} className="text-amber-600" />
          </div>
          {advice ? (
            <h2 className="text-xl font-bold text-gray-800">教练的建议 ⚡</h2>
          ) : (
            <>
              <h2 className="text-xl font-bold text-gray-800">找到你了 😌</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                没关系，拖延不是懒惰，可能是你有点害怕。能告诉我刚才心里闪过什么念头吗？
              </p>
            </>
          )}
        </div>

        {/* Advice display */}
        {advice ? (
          <div className="space-y-5">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-200 p-5">
              <div className="flex items-start gap-3">
                <Lightbulb size={20} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700 leading-relaxed text-sm">{advice}</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-full py-3.5 rounded-xl font-semibold text-white
                bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700
                shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-200
                flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={20} />
              好的，我这就去做
            </button>
          </div>
        ) : (
          /* Input area */
          <div className="space-y-4">
            {/* Quick options */}
            <div className="grid gap-2">
              {QUICK_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleQuickSelect(option)}
                  className={`text-left px-4 py-3 rounded-xl border-2 transition-all duration-200
                    ${selectedQuick === option.value
                      ? 'border-amber-400 bg-amber-50 ring-2 ring-amber-200'
                      : 'border-gray-200 bg-white hover:border-amber-200 hover:bg-amber-50/50'
                    }
                  `}
                >
                  <span className="text-sm">
                    {option.emoji} <span className="font-medium text-gray-700">{option.label}</span>
                  </span>
                </button>
              ))}
            </div>

            {/* Custom input */}
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-500">
                或者，写写你心里真正在想什么...
              </label>
              <textarea
                value={customThought}
                onChange={handleCustomInput}
                placeholder="比如：我觉得好累，想先刷会儿视频..."
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 outline-none text-gray-800
                  placeholder:text-gray-400 focus:border-amber-400 focus:bg-white transition-all duration-200
                  resize-none text-sm"
                rows={3}
                disabled={loading}
              />
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={!activeThought.trim() || loading}
              className="w-full py-3.5 rounded-xl font-semibold text-white
                bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600
                disabled:opacity-50 disabled:cursor-not-allowed
                shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-200
                flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  教练正在思考...
                </>
              ) : (
                <>
                  <Lightbulb size={20} />
                  获取建议
                </>
              )}
            </button>

            {/* Skip */}
            <button
              onClick={handleReset}
              className="w-full py-2 text-sm text-gray-400 hover:text-gray-600 transition-colors"
              disabled={loading}
            >
              先不管了，我自己再想想
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
