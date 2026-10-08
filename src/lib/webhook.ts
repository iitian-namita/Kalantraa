const WEBHOOK_URL =
  'https://namita1.app.n8n.cloud/webhook/80f4ff82-8025-435f-bb98-0ae8954c2da8';

export async function queueSubmission<T>(submission: T): Promise<void> {
  const response = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(submission),
  });

  if (!response.ok) {
    throw new Error(`Webhook request failed with status ${response.status}`);
  }
}
