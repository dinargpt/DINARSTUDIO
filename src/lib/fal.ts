import { fal as falClient } from '@fal-ai/client';
import { FAL_MODEL } from './constants';

// Configure fal client
falClient.config({
  credentials: process.env.FAL_KEY,
});

export interface KlingVideoInput {
  prompt: string;
  duration?: '5' | '10';
  aspect_ratio?: '9:16' | '16:9' | '1:1';
  image_url?: string;
}

export interface FalQueueResponse {
  request_id: string;
  status: string;
}

export async function submitVideoGeneration(
  input: KlingVideoInput,
  webhookUrl: string,
  model?: string
): Promise<FalQueueResponse> {
  const falInput: Record<string, unknown> = {
    prompt: input.prompt,
    duration: input.duration || '5',
    aspect_ratio: input.aspect_ratio || '9:16',
  };
  if (input.image_url) falInput.image_url = input.image_url;

  const result = await falClient.queue.submit(model || FAL_MODEL, {
    input: falInput,
    webhookUrl,
  });

  return {
    request_id: result.request_id,
    status: 'queued',
  };
}

export async function getVideoStatus(requestId: string) {
  return await falClient.queue.status(FAL_MODEL, {
    requestId,
    logs: false,
  });
}

export { falClient };
