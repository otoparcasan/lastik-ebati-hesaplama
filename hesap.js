// Ortak hesaplar. Bağımlılık yok, internet isteği yok.
export function lastik(yazi) {
  const m = /^\s*(\d{3})\s*\/\s*(\d{2})\s*Z?R?\s*(\d{2})C?\s*$/i.exec(yazi ?? '');
  if (!m) return null;
  const [genislik, oran, jant] = m.slice(1).map(Number);
  const yanak = genislik * oran / 100;
  return { genislik, oran, jant, yanak, cap: jant * 25.4 + 2 * yanak };
}

export function lastikKarsilastir(a, b) {
  const eski = lastik(a), yeni = lastik(b);
  if (!eski || !yeni) return null;
  return {
    eski, yeni,
    fark: (yeni.cap - eski.cap) / eski.cap * 100,
    gercekHiz: 100 * yeni.cap / eski.cap,
    yukseklikFarki: (yeni.cap - eski.cap) / 2,
  };
}
