// Vercel serverless endpoint: Gemini OCR. The Gemini key is never sent to the browser.
const SUPABASE_URL = "https://kerhrpdrmxkffelufgbh.supabase.co";
const SUPABASE_PUBLIC_KEY = "sb_publishable_YcuXmeEyELRoHV8AFdwi2A_AYfDDPKC";
const GEMINI_MODEL = "gemini-3.8-flash";

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método no permitido." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "El lector inteligente aún no está configurado en el servidor." });

  const authorization = req.headers.authorization || "";
  const accessToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!accessToken) return res.status(401).json({ error: "Inicia sesión para usar el lector." });

  try {
    const userResponse = await fetch(SUPABASE_URL + "/auth/v1/user", {
      headers: {
        apikey: SUPABASE_PUBLIC_KEY,
        Authorization: "Bearer " + accessToken
      }
    });
    if (!userResponse.ok) return res.status(401).json({ error: "Tu sesión no es válida. Inicia sesión de nuevo." });

    const body = req.body || {};
    const imageBase64 = typeof body.imageBase64 === "string" ? body.imageBase64 : "";
    const mimeType = body.mimeType;
    if (!["image/jpeg", "image/png", "image/webp"].includes(mimeType) ||
        !imageBase64 || imageBase64.length > 3800000 ||
        !/^[A-Za-z0-9+/]+={0,2}$/.test(imageBase64)) {
      return res.status(400).json({ error: "La imagen no tiene un formato válido o supera el tamaño permitido." });
    }

    const prompt = [
      "Eres un lector OCR preciso de certificados de votación CHOEAEDOL para BTS.",
      "Lee la imagen y extrae SOLO estos tres campos de la zona inferior del certificado:",
      "1) El nombre de usuario junto a la etiqueta Voter Name (o equivalente).",
      "2) La fecha completa del certificado junto a su etiqueta, incluyendo día, mes y año.",
      "3) La cifra que aparece junto a la etiqueta Voted Hearts / Corazones votados.",
      "No confundas la fecha del certificado con fechas del encabezado o del periodo de votación.",
      "No confundas la cifra de Voted Hearts con otros números de la imagen.",
      "Devuelve la cifra exacta, sin separadores de miles y sin añadir ni quitar dígitos.",
      "No inventes, calcules ni completes datos. Si un campo no se distingue con seguridad, devuelve una cadena vacía para ese campo.",
      "Conserva el nombre tal como aparece, sin @. La fecha debe conservarse como texto legible para que el sistema la valide después.",
      "Responde exclusivamente con el JSON del esquema indicado."
    ].join("\n");

    const geminiResponse = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" + GEMINI_MODEL + ":generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{
            role: "user",
            parts: [
              { text: prompt },
              { inlineData: { mimeType, data: imageBase64 } }
            ]
          }],
          generationConfig: {
            temperature: 0,
            maxOutputTokens: 256,
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                voter_name: { type: "STRING" },
                certificate_date: { type: "STRING" },
                voted_hearts: { type: "STRING" }
              },
              required: ["voter_name", "certificate_date", "voted_hearts"]
            }
          }
        })
      }
    );

    const geminiData = await geminiResponse.json().catch(() => ({}));
    if (!geminiResponse.ok) {
      const status = geminiResponse.status === 429 ? 429 : 502;
      return res.status(status).json({
        error: geminiResponse.status === 429
          ? "El lector alcanzó temporalmente su límite de uso. Espera un momento y vuelve a intentarlo."
          : "Gemini no pudo leer esta imagen. Inténtalo con una captura completa y nítida."
      });
    }

    const responseText = geminiData.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "").join("").trim() || "";
    let fields;
    try {
      fields = JSON.parse(responseText);
    } catch {
      return res.status(422).json({ error: "El lector no devolvió datos verificables. Intenta con otra captura." });
    }

    const voterName = String(fields.voter_name || "").trim().replace(/^@/, "");
    const date = String(fields.certificate_date || "").trim();
    const countDigits = String(fields.voted_hearts || "").replace(/[^0-9]/g, "");
    const count = countDigits && countDigits.length <= 15 ? Number(countDigits) : NaN;

    return res.status(200).json({
      fields: {
        voter_name: /^[A-Za-z0-9][A-Za-z0-9_.-]{1,30}$/.test(voterName) ? voterName : "",
        certificate_date: date.slice(0, 80),
        voted_hearts: Number.isSafeInteger(count) && count > 0 ? String(count) : ""
      }
    });
  } catch (error) {
    return res.status(500).json({ error: "No se pudo completar la lectura del certificado. Inténtalo de nuevo." });
  }
};

module.exports.config = { api: { bodyParser: { sizeLimit: "4mb" } }, maxDuration: 30 };
