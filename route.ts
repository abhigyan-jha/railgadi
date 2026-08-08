// Elevation data is not in the provided APIs.
// We return a graceful empty response rather than using mock data.
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  return NextResponse.json({
    success: false,
    error:   'Elevation data not available in the current API plan.',
    data:    [],
  }, { status: 501 });
}
