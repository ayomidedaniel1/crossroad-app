import decisions from "@/data/sample-decisions.json";
import { whatWouldFlip, flipStrategy } from "@/lib/flip";

export const dynamic = "force-dynamic";

export async function GET () {
  try {
    const t0 = performance.now();
    const result = whatWouldFlip(decisions[0]);
    if (!result?.flips?.length) {
      throw new Error("empty result");
    }

    return Response.json({
      ok: true,
      strategy: flipStrategy,
      ms: Math.round(performance.now() - t0),
    });
  } catch (error) {
    return Response.json(
      { ok: false, error: error.message },
      { status: 500 }
    );
  }
}