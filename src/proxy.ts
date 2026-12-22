import { NextResponse } from 'next/server';

// The homepage is the latest published issue, selected by next.config.ts.
// Locale-specific legacy issue routes remain independently accessible.
export function proxy() {
  return NextResponse.next();
}

export const config = { matcher: ['/'] };
