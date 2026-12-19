// OPTIONAL (safer): keeps your key secret on Netlify.
// Netlify > Site settings > Environment variables > add GEMINI_API_KEY
exports.handler = async (event) => {
    if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method not allowed" };
    const key = process.env.GEMINI_API_KEY;
    if (!key) return { statusCode: 500, body: JSON.stringify({ error: { message: "GEMINI_API_KEY is not set on Netlify" } }) };

    const r = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
        { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: event.body }
    );
    return { statusCode: r.status, headers: { "Content-Type": "application/json" }, body: await r.text() };
};
