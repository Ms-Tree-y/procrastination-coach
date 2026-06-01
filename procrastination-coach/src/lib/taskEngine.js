import { BREAKDOWN_PROMPT, ANTI_PROCRASTINATION_PROMPT } from './prompts';
import { askGPT, askGPTText } from './openaiClient';

const SYSTEM_PROMPT = '你是一个严格遵守 JSON 格式输出的助手';

function formatDate(date) {
  const d = new Date(date);
  if (isNaN(d.getTime())) return date;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export async function breakdownTask({ title, deadline }) {
  const today = formatDate(new Date());
  const formattedDeadline = formatDate(deadline);

  const userMessage = BREAKDOWN_PROMPT
    .replace('{title}', title)
    .replace('{deadline}', formattedDeadline)
    .replace('{today}', today);

  let lastError = null;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const result = await askGPT(SYSTEM_PROMPT, userMessage);

      if (!result.steps || !Array.isArray(result.steps) || result.steps.length === 0) {
        throw new Error('AI 返回的步骤列表为空或格式不正确');
      }

      // Validate each step has required fields
      for (const step of result.steps) {
        if (!step.action || step.duration == null) {
          throw new Error('步骤缺少必要字段 (action / duration)');
        }
        // Ensure defaults for optional fields
        step.difficulty = step.difficulty || 1;
        step.excuse = step.excuse || '暂时没有拖延借口';
        step.antidote = step.antidote || '如果不想做，就先打开看看，不要求自己做完';
      }

      return {
        steps: result.steps,
        summary: result.summary || '任务已拆解完成，按步骤逐日推进即可',
        totalDays: result.totalDays || result.steps.length,
      };
    } catch (err) {
      lastError = err;
      console.error(`Task breakdown attempt ${attempt + 1} failed:`, err);
    }
  }

  throw new Error(
    lastError?.message || '任务拆解失败，请稍后重试。如果问题持续，请检查 API Key 是否有效。'
  );
}

export async function getAntiProcAdvice(thought) {
  const systemPrompt = '你是一个擅长认知行为疗法的心理咨询助手，用温暖、共情、幽默的语气回应。';
  const userMessage = ANTI_PROCRASTINATION_PROMPT.replace('{thought}', thought);

  try {
    const content = await askGPTText(systemPrompt, userMessage);
    return content;
  } catch (err) {
    console.error('Failed to get anti-procrastination advice:', err);
    return '拖延不是你的错——大脑有时候就是会抗拒。不妨试试：先做一件只要2分钟的小事（比如把文档打开、写一行标题），行动会带动动力。';
  }
}
