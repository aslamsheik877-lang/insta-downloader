import { handleAuthCallback } from '@/lib/auth/routes'

// The implementation lives in src/lib/auth/routes.ts, shared with the
// Cloudflare Worker entrypoint (see src/lib/apiRoutes.ts). This wrapper is
// what a Next host (Vercel) serves; without it /api/auth/* 404s there even
// though the Worker dispatch table has the route.
export async function GET(request: Request) {
  return handleAuthCallback(request)
}
