export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY belum diatur di Vercel Environment Variables' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const { imageBase64, mimeType } = body;
    if (!imageBase64) {
      return res.status(400).json({ error: 'Gambar bon tidak ditemukan' });
    }

    const prompt = `Kamu membaca foto struk/bon belanja atau makan (biasanya Indonesia, Rupiah).
Balas HANYA JSON murni dengan bentuk:
{"merchant": string, "items": [{"name": string, "qty": number, "total": number}], "tax": number, "service": number, "discount": number, "total": number}
Aturan:
- "total" pada tiap item adalah harga baris itu (qty x harga satuan), dalam Rupiah utuh tanpa titik/koma ribuan.
- "tax" = pajak (PB1/PPN), "service" = service charge, "discount" = total diskon/potongan (angka positif). Isi 0 bila tidak ada. Pembulatan kecil digabung ke "tax".
- "total" paling bawah adalah total akhir yang harus dibayar.
- Jangan masukkan baris subtotal, pajak, service, atau total sebagai item.
- Jika foto bukan struk atau tidak terbaca, balas {"merchant":"","items":[],"tax":0,"service":0,"discount":0,"total":0}.`;

    const response = await fetch(
      `[https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$](https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$){apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inline_data: {
                    mime_type: mimeType || 'image/jpeg',
                    data: imageBase64,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            response_mime_type: 'application/json',
            temperature: 0.1,
          },
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || 'Gagal menghubungi Gemini API',
      });
    }

    const rawText = (data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}')
      .replace(/^```json\s*/i, '')
      .replace(/```$/i, '')
      .trim();
    const parsed = JSON.parse(rawText);
    return res.status(200).json(parsed);
  } catch (err) {
    return res.status(500).json({ error: String(err.message || err) });
  }
}
