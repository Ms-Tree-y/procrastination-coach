import { createEvents } from 'ics';

export function generateICS(taskTitle, steps) {
  if (!steps || steps.length === 0) {
    console.warn('No steps to generate ICS from');
    return;
  }

  const events = steps.map((step, index) => {
    // Start from today, offset by index days
    const eventDate = new Date();
    eventDate.setDate(eventDate.getDate() + index);

    const year = eventDate.getFullYear();
    const month = eventDate.getMonth() + 1;
    const day = eventDate.getDate();

    // Calculate end time based on duration (minutes)
    const durationMinutes = Math.min(step.duration || 30, 120);
    const endHour = 9 + Math.floor((durationMinutes) / 60);
    const endMinute = durationMinutes % 60;

    let endHourActual = endHour;
    let endMinuteActual = endMinute;
    if (endMinute >= 60) {
      endHourActual += 1;
      endMinuteActual -= 60;
    }

    return {
      start: [year, month, day, 9, 0],
      end: [year, month, day, endHourActual, endMinuteActual],
      title: `📋 ${taskTitle} — Day ${index + 1}`,
      description: `${step.action}\n\n⏱ 预计耗时: ${step.duration}分钟\n⭐ 难度: ${'⭐'.repeat(step.difficulty || 1)}\n\n💡 应对方案: ${step.antidote || '一步一步来'}`,
      location: '',
      status: 'CONFIRMED',
      busyStatus: 'BUSY',
    };
  });

  const { error, value } = createEvents(events);
  if (error) {
    console.error('ICS generation error:', error);
    throw new Error('日历生成失败');
  }

  // Trigger download
  const blob = new Blob([value], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${taskTitle}_计划.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
