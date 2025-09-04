import {NextResponse} from 'next/server';
import {getGreeting} from '@/services/greetingService';
import {logger} from '@/lib/logger';
import {HTTP_STATUS_BAD_REQUEST} from '@/utils/httpStatusCodes';

export interface GreetingRequest {
  name: string;
}

export interface GreetingResponse {
  message: string;
}

/**
 * POST /api/v1/greeting
 * Request: { name: string }
 * Response: { message: string }
 */
export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = (await request.json()) as GreetingRequest;
    const message = await getGreeting(body.name);
    logger.info('Greeting generated', {name: body.name});
    return NextResponse.json<GreetingResponse>({message});
  } catch (error) {
    logger.error('Greeting API error', {error});
    return NextResponse.json(
      {message: 'Error generating greeting'},
      {status: HTTP_STATUS_BAD_REQUEST}
    );
  }
}
