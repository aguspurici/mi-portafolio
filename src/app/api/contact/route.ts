import { NextResponse, NextRequest } from 'next/server';

interface ContactRequestBody {
  name?: string;
  email?: string;
  message?: string;
  website?: string;
}

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

// In-memory rate limiter (best effort for serverless environments)
// Note: In stateless serverless deployments (like Vercel), this map is not persistent across instances/regions.
// For robust production rate limiting, an external store (such as Redis or Upstash) should be used in the future.
const ipRateLimitMap = new Map<string, RateLimitEntry>();

const WINDOW_DURATION_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function getClientIp(req: NextRequest): string {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const ips = forwardedFor.split(',');
    return ips[0].trim();
  }
  return req.headers.get('x-real-ip') ?? '127.0.0.1';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipRateLimitMap.get(ip);

  if (!entry || now > entry.resetTime) {
    ipRateLimitMap.set(ip, {
      count: 1,
      resetTime: now + WINDOW_DURATION_MS,
    });
    return false;
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  entry.count += 1;
  return false;
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: 'rate_limit_exceeded' },
        { status: 429 }
      );
    }

    let body: ContactRequestBody;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { ok: false, errors: { body: 'invalid_json' } },
        { status: 400 }
      );
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const website = typeof body.website === 'string' ? body.website.trim() : '';

    // Honeypot check: if 'website' is filled, silently return success
    if (website !== '') {
      return NextResponse.json({ ok: true });
    }

    const errors: Record<string, string> = {};

    if (name.length < 2 || name.length > 80) {
      errors.name = 'name_length';
    }

    if (!email || !isValidEmail(email)) {
      errors.email = 'email_invalid';
    }

    if (message.length < 10 || message.length > 2000) {
      errors.message = 'message_length';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    // La interfaz usa canales directos hasta conectar un proveedor de correo.
    return NextResponse.json({ ok: false, error: 'delivery_unavailable' }, { status: 503 });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'internal_server_error' },
      { status: 500 }
    );
  }
}
