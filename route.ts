import { NextRequest, NextResponse } from "next/server";

// Slack Events API endpoint placeholder for a future web-hosted deployment.
// For the local Bolt app, use src/index.ts and configure Slack's Request URL
// to your ngrok forwarding address instead.
export async function POST(_request: NextRequest) {
  return NextResponse.json(
    { message: "Use the local Slack Bolt listener in src/index.ts for now." },
    { status: 200 }
  );
}
