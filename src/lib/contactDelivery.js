import { profile } from '../data/profile.js';

export async function sendContactMessage({ name, subject, message, website = '' }) {
  const sender = name.trim();
  const content = message.trim();
  const topic = subject.trim().replace(/[\r\n]+/g, ' ') || 'Portfolio enquiry';
  if (!sender || !content || sender.length > 120 || topic.length > 180 || content.length > 2500) {
    throw new Error('Please enter your name and message within the field limits.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
      method: 'POST',
      credentials: 'omit',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        name: sender,
        subject: topic,
        message: content,
        _subject: `Portfolio: ${topic}`,
        _template: 'table',
        _honey: website,
      }),
    });
    const result = await response.json();
    if (response.ok && /activat|confirm.{0,30}(email|address)/i.test(result?.message || '')) {
      return 'activation-required';
    }
    if (!response.ok || ![true, 'true'].includes(result?.success)) {
      throw new Error('Submission was not accepted.');
    }
    return 'submitted';
  } catch (error) {
    if (error.name === 'AbortError') {
      const timeoutError = new Error('Confirmation is taking longer than expected. Your message may have arrived; please wait before resending or contact me directly.');
      timeoutError.deliveryUncertain = true;
      throw timeoutError;
    }
    throw new Error('Your message could not be submitted. Please try again or email me directly.');
  } finally {
    clearTimeout(timeout);
  }
}
