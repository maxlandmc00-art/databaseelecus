export default async function handler(req, res) {
  // Sadece POST isteklerini kabul et (güvenlik için)
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Sadece POST desteklenir' });
  }

  const { dosyaAdi, icerik } = req.body;
  const token = process.env.GITHUB_TOKEN; // Bunu birazdan Vercel'e ekleyeceğiz
  const username = "maxlandmc00-art"; // <--- BURAYI DEĞİŞTİR
  const repo = "veritabanıelecus"; // <--- BURAYI DEĞİŞTİR

  const path = `veriler/${dosyaAdi}.json`;
  const contentBase64 = Buffer.from(JSON.stringify(icerik, null, 2)).toString('base64');

  try {
    const response = await fetch(`https://api.github.com/repos/${username}/${repo}/contents/${path}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: `Veri kaydedildi: ${dosyaAdi}`,
        content: contentBase64
      }),
    });

    if (response.ok) {
      res.status(200).json({ mesaj: "Başarılı!" });
    } else {
      const errorData = await response.json();
      res.status(500).json({ hata: errorData.message });
    }
  } catch (error) {
    res.status(500).json({ hata: "Bağlantı hatası" });
  }
}