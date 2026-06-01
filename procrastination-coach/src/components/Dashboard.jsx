import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import TaskInput from './TaskInput';
import TaskBreakdown from './TaskBreakdown';
import AntiProcDialog from './AntiProcDialog';
import { breakdownTask, getAntiProcAdvice } from '../lib/taskEngine';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Anti-procrastination dialog state
  const [procDialogVisible, setProcDialogVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(null);
  const [currentThought, setCurrentThought] = useState('');
  const [antiAdvice, setAntiAdvice] = useState('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  const handleTaskSubmit = async ({ title, deadline }) => {
    setLoading(true);
    setError('');

    try {
      const result = await breakdownTask({ title, deadline });
      const newTask = {
        title,
        deadline,
        steps: result.steps,
        summary: result.summary,
        totalDays: result.totalDays,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    } catch (err) {
      setError(err.message || '任务拆解失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const handleProcrastinate = (step, index) => {
    setCurrentStep(step);
    setCurrentStepIndex(index);
    setCurrentThought('');
    setAntiAdvice('');
    setProcDialogVisible(true);
  };

  const handleSubmitThought = async (thought) => {
    setCurrentThought(thought);
    setLoadingAdvice(true);

    try {
      const advice = await getAntiProcAdvice(thought);
      setAntiAdvice(advice);
    } catch (err) {
      setAntiAdvice('抱歉，出了一点问题。但不妨碍我们重新开始——试试深呼吸一下，然后做一件2分钟的小事。');
    } finally {
      setLoadingAdvice(false);
    }
  };

  const handleCloseDialog = () => {
    setProcDialogVisible(false);
    setCurrentStep(null);
    setCurrentStepIndex(null);
    setCurrentThought('');
    setAntiAdvice('');
  };

  // Determine which task to display
  const activeTask = tasks.length > 0 ? tasks[0] : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/50 via-white to-orange-50/30">
      {/* Header */}
      <header className="border-b border-amber-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl shadow-md">
              <BookOpen size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-800">拖延症教练</h1>
              <p className="text-xs text-gray-400">用 AI + CBT 帮你迈出第一步</p>
            </div>
          </div>
          {tasks.length > 0 && (
            <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
              {tasks.length} 个任务
            </span>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-10">
        {/* Always show TaskInput at top */}
        <TaskInput onSubmit={handleTaskSubmit} loading={loading} error={error} />

        {/* Show active task breakdown */}
        {activeTask && (
          <TaskBreakdown
            taskTitle={activeTask.title}
            steps={activeTask.steps}
            summary={activeTask.summary}
            totalDays={activeTask.totalDays}
            onProcrastinate={handleProcrastinate}
          />
        )}

        {/* Empty state */}
        {!activeTask && !loading && (
          <div className="text-center py-16 space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-100 rounded-full">
              <BookOpen size={36} className="text-amber-500" />
            </div>
            <p className="text-gray-400 text-lg">在上方输入你的第一个大任务，让 AI 教练帮你拆解吧 🚀</p>
            <p className="text-gray-300 text-sm">
              无论是论文、考试复习、还是项目作业，都能拆成每天一小步
            </p>
          </div>
        )}
      </main>

      {/* Anti-procrastination Dialog */}
      <AntiProcDialog
        visible={procDialogVisible}
        thought={currentThought}
        advice={antiAdvice}
        onClose={handleCloseDialog}
        onSubmitThought={handleSubmitThought}
        loading={loadingAdvice}
      />

      {/* Footer */}
      <footer className="text-center py-8 text-xs text-gray-300">
        🧠 基于认知行为疗法 (CBT) 设计 · 拖延不是你的错，但你完全可以突破它
      </footer>
    </div>
  );
}
