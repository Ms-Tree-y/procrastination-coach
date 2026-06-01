import OpenAI from 'openai';

const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

function getClient() {
  if (!apiKey) {
    throw new Error('请先设置 VITE_DEEPSEEK_API_KEY 环境变量');
  }
  return new OpenAI({
    apiKey,
    baseURL: 'https://api.deepseek.com',
    dangerouslyAllowBrowser: true,
  });
}

/**
 * Call DeepSeek with JSON structured output.
 */
export async function askGPT(systemPrompt, userMessage) {
  const client = getClient();

  try {
    const response = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('AI 返回了空内容');
    }

    // Parse JSON, stripping any potential markdown fences
    let jsonStr = content.trim();
    if (jsonStr.startsWith('```json')) {
      jsonStr = jsonStr.slice(7);
    }
    if (jsonStr.startsWith('```')) {
      jsonStr = jsonStr.slice(3);
    }
    if (jsonStr.endsWith('```')) {
      jsonStr = jsonStr.slice(0, -3);
    }
    jsonStr = jsonStr.trim();

    return JSON.parse(jsonStr);
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new Error('AI 返回的 JSON 格式有误，请重试');
    }
    throw err;
  }
}

/**
 * Call DeepSeek for plain text responses (no JSON forcing).
 */
export async function askGPTText(systemPrompt, userMessage) {
  const client = getClient();

  try {
    const response = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.8,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('AI 返回了空内容');
    }

    return content.trim();
  } catch (err) {
    throw err;
  }
}
