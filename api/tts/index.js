/* Azure Static Web Apps function: text -> Icelandic neural speech (mp3).
   The Azure Speech key lives in app settings (SPEECH_KEY / SPEECH_REGION)
   and is never exposed to the browser. */
const VALID_VOICES = new Set(["is-IS-GudrunNeural", "is-IS-GunnarNeural"]);

function escapeXml(s) {
  return String(s).replace(/[<>&'"]/g, c =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]));
}

module.exports = async function (context, req) {
  const text = ((req.body && req.body.text) || "").toString().trim().slice(0, 400);
  let voice = (req.body && req.body.voice) || "is-IS-GudrunNeural";
  if (!VALID_VOICES.has(voice)) voice = "is-IS-GudrunNeural";

  if (!text) { context.res = { status: 400, body: "no text" }; return; }

  const key = process.env.SPEECH_KEY;
  const region = process.env.SPEECH_REGION;
  if (!key || !region) { context.res = { status: 500, body: "TTS not configured" }; return; }

  const ssml =
    `<speak version='1.0' xml:lang='is-IS'><voice name='${voice}'>${escapeXml(text)}</voice></speak>`;

  let r;
  try {
    r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
        "User-Agent": "leraislensku"
      },
      body: ssml
    });
  } catch (e) {
    context.res = { status: 502, body: "TTS request failed" };
    return;
  }

  if (!r.ok) {
    const detail = await r.text().catch(() => "");
    context.res = { status: 502, body: "TTS error " + r.status + " " + detail.slice(0, 200) };
    return;
  }

  const buf = Buffer.from(await r.arrayBuffer());
  context.res = {
    status: 200,
    headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=604800" },
    body: buf,
    isRaw: true
  };
};
