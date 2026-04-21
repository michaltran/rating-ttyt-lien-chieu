// Vercel Serverless Function — POST /api/ratings
// Production note: trong thực tế bạn cần kết nối DB (Postgres/Supabase/MongoDB).
// File này là demo — ghi log request, trả về ticket code. Không lưu persistent.

export default function handler(req, res) {
  // CORS cho trường hợp gọi từ domain khác (PWA, QR)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};
  const { staffId, stars, dept, comment, tags } = body;

  // Validation cơ bản
  if (!staffId || !stars || stars < 1 || stars > 5) {
    return res.status(400).json({ error: 'Invalid payload: staffId và stars (1-5) là bắt buộc.' });
  }

  // Log để xem trên Vercel dashboard → Logs
  console.log('[rating]', {
    staffId,
    stars,
    dept,
    tagsCount: (tags || []).length,
    commentLen: (comment || '').length,
    ip: req.headers['x-forwarded-for'] || 'unknown',
    at: new Date().toISOString()
  });

  const ticket = 'PH' + Date.now().toString().slice(-7);

  // TODO khi deploy production:
  // - Kết nối Supabase / Postgres: await db.ratings.insert({...})
  // - Rate limit theo IP (Upstash Redis)
  // - Verify OTP / QR token
  // - Push notification cho trưởng khoa nếu stars <= 2

  return res.status(200).json({
    ok: true,
    ticket,
    message: 'Đã ghi nhận đánh giá. Cảm ơn bạn!'
  });
}
