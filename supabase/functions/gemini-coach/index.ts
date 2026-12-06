// SkillBridge AI — Gemini proxy edge function (scaffold).
// Securely calls the Google Gemini API server-side using the GEMINI_API_KEY
// secret. The key is never exposed to the browser. No API key is set yet —
// the function returns a clear 503 until one is added.
import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface GeminiRequestBody {
  requestId?: string;
  device_id?: string;
  request_type?: string;
  prompt?: unknown;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== 'POST') {
      return new Response(
        JSON.stringify({ error: 'Method not allowed. Use POST.' }),
        { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const geminiApiKey = Deno.env.get('GEMINI_API_KEY');
    if (!geminiApiKey) {
      return new Response(
        JSON.stringify({
          error: 'Gemini API key is not configured yet. Add the GEMINI_API_KEY secret to enable AI features.',
        }),
        { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const body: GeminiRequestBody = await req.json();
    const deviceId = body.device_id;
    const requestType = body.request_type ?? 'generic';
    const promptPayload = body.prompt;

    if (!deviceId || typeof deviceId !== 'string' || deviceId.length > 100) {
      return new Response(
        JSON.stringify({ error: 'device_id is required (max 100 characters).' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    if (!promptPayload || typeof promptPayload !== 'object') {
      return new Response(
        JSON.stringify({ error: 'prompt must be a JSON object.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Create or reuse the request log row (server-side, bypasses RLS by design)
    let requestId = body.requestId;
    if (requestId) {
      const { data: existing, error: existingErr } = await supabase
        .from('gemini_requests')
        .select('id, status')
        .eq('id', requestId)
        .maybeSingle();
      if (existingErr) throw existingErr;
      if (!existing) {
        return new Response(
          JSON.stringify({ error: 'Unknown requestId.' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    } else {
      const { data: created, error: insertErr } = await supabase
        .from('gemini_requests')
        .insert({ device_id: deviceId, request_type: requestType, prompt: promptPayload })
        .select('id')
        .single();
      if (insertErr) throw insertErr;
      requestId = created.id as string;
    }

    // Call the Gemini API (never exposes the key to the client)
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiApiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: JSON.stringify(promptPayload) }] }],
        }),
      }
    );

    const geminiData = await geminiResponse.json();

    if (!geminiResponse.ok) {
      const message = geminiData?.error?.message ?? `Gemini API error (${geminiResponse.status})`;
      await supabase
        .from('gemini_requests')
        .update({ status: 'failed', error_message: message, completed_at: new Date().toISOString() })
        .eq('id', requestId);
      return new Response(JSON.stringify({ error: message, requestId }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    await supabase
      .from('gemini_requests')
      .update({ status: 'completed', response: geminiData, completed_at: new Date().toISOString() })
      .eq('id', requestId);

    return new Response(JSON.stringify({ requestId, result: geminiData }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Unexpected server error.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
