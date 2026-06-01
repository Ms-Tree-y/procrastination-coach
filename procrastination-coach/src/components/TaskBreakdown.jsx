import { useState } from 'react';
import { Clock, Star, AlertCircle, Lightbulb, CheckCircle2, Circle, Siren, Calendar } from 'lucide-react';
import { generateICS } from '../lib/icsGenerator';

export default function TaskBreakdown({ taskTitle, steps, summary, totalDays, onProcrastinate }) {
  const [completedSteps, setCompletedSteps] = useState({});

  const toggleComplete = (index) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleExportICS = () => {
    generateICS(taskTitle, steps);
  };

  if (!steps || steps.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Summary Header */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-200 p-6">
        <div className="flex items-start gap-3">
          <Lightbulb size={24} className="text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">📋 {taskTitle}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{summary}</p>
            <p className="text-gray-500 text-xs mt-2">
              共 {totalDays} 天 · {steps.length} 个微步骤
            </p>
          </div>
        </div>
      </div>

      {/* Step Cards */}
      <div className="space-y-4">
        {steps.map((step, index) => {
          const isCompleted = completedSteps[index];
          return (
            <div
              key={index}
              className={`rounded-2xl border-2 p-5 transition-all duration-300
                ${isCompleted
                  ? 'bg-green-50 border-green-300 opacity-70'
                  : 'bg-white border-amber-100 hover:border-amber-300 shadow-sm hover:shadow-md'
                }
              `}
            >
              <div className="flex items-start justify-between gap-4">
                {/* Left side: step info */}
                <div className="flex-1 space-y-3">
                  {/* Day badge + Action */}
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                      Day {index + 1}
                    </span>
                    <h4 className={`font-semibold ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                      {step.action}
                    </h4>
                  </div>

                  {/* Meta info */}
                  <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                      <Clock size={12} />
                      {step.duration} 分钟
                    </span>
                    <span className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded-full">
                      <Star size={12} />
                      {'⭐'.repeat(step.difficulty || 1)}
                    </span>
                  </div>

                  {/* Excuse */}
                  <div className="flex items-start gap-2 text-sm">
                    <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-red-600">{step.excuse}</span>
                  </div>

                  {/* Antidote */}
                  <div className="flex items-start gap-2 text-sm">
                    <Lightbulb size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-green-700">{step.antidote}</span>
                  </div>
                </div>

                {/* Right side: actions */}
                <div className="flex flex-col items-center gap-3 flex-shrink-0">
                  {/* Complete toggle */}
                  <button
                    onClick={() => toggleComplete(index)}
                    className={`p-1.5 rounded-full transition-all duration-200
                      ${isCompleted
                        ? 'text-green-500 hover:text-green-600'
                        : 'text-gray-300 hover:text-green-400'
                      }
                    `}
                    title={isCompleted ? '已完成' : '标记完成'}
                  >
                    {isCompleted ? <CheckCircle2 size={28} /> : <Circle size={28} />}
                  </button>

                  {/* Procrastinate button */}
                  {!isCompleted && (
                    <button
                      onClick={() => onProcrastinate(step, index)}
                      className="flex items-center gap-1 text-xs font-medium text-orange-500 hover:text-orange-700
                        bg-orange-50 hover:bg-orange-100 px-2.5 py-1.5 rounded-lg transition-colors"
                    >
                      <Siren size={14} />
                      我拖延了
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Export Button */}
      <div className="flex justify-center">
        <button
          onClick={handleExportICS}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white
            bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700
            shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-200"
        >
          <Calendar size={20} />
          📅 导出到日历
        </button>
      </div>
    </div>
  );
}
