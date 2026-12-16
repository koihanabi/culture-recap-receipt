// YouTube · Spotify 링크에서 곡 제목/아티스트 가져오기 (키 필요 없음)

function send(res, status, body) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', status === 200 ? 's-maxage=86400' : 'no-store');
  res.status(status).send(JSON.stringify(body));
}

const YT = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtu.be'];
const SP = ['open.spotify.com', 'spotify.link'];

function cleanTitle(t) {
  return String(t || '')
    .replace(/\s*[\(\[][^\)\]]*(official|m\/?v|music video|lyric|audio|visualizer|performance|teaser|4k|hd)[^\)\]]*[\)\]]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}
function cleanArtist(a) {
  return String(a || '').replace(/\s*-\s*Topic$/i, '').replace(/VEVO$/i, '').replace(/\s*official$/i, '').trim();
}

module.exports = async function handler(req, res) {
  let u;
  try { u = new URL(String(req.query.url || '')); } catch (e) { return send(res, 400, { error: 'bad url' }); }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return send(res, 400, { error: 'bad url' });
  const host = u.hostname.toLowerCase();
  try {
    if (YT.includes(host)) {
      const r = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(u.href));
      if (!r.ok) return send(res, 404, {});
      const d = await r.json();
      let title = String(d.title || '');
      let artist = cleanArtist(d.author_name);
      // "아티스트 - 곡 제목 (Official Video)" 형태면 나눠서 사용
      const m = title.match(/^(.+?)\s+[-–]\s+(.+)$/);
      if (m) { artist = m[1].trim(); title = m[2]; }
      return send(res, 200, { title: cleanTitle(title), artist });
    }
    if (SP.includes(host)) {
      let href = u.href;
      if (host === 'spotify.link') {
        const r0 = await fetch(href, { redirect: 'follow' });
        href = r0.url;
        if (new URL(href).hostname !== 'open.spotify.com') return send(res, 404, {});
      }
      const r = await fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(href));
      if (!r.ok) return send(res, 404, {});
      const d = await r.json();
      // Spotify oEmbed는 아티스트를 주지 않아서 제목만 채웁니다.
      return send(res, 200, { title: cleanTitle(d.title), artist: '' });
    }
    return send(res, 400, { error: 'YouTube나 Spotify 링크만 돼요.' });
  } catch (e) {
    return send(res, 502, {});
  }
};
