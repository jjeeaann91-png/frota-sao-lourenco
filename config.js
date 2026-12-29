// config.js - Configuração central do Supabase e do Município
window.APP_CONFIG = {
  SUPABASE_URL: "https://swtakycxfmkrsxcrlvij.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_vKYNwisjCKj1dwy2lw6ntQ_feYSBpeF",

  // Centro padrão: São Lourenço do Piauí - PI (IBGE 2210359)
  MUNICIPIO_CENTRO: [-9.1678, -42.5419],
  ZOOM_PADRAO: 12,

  // Destinos pré-cadastrados para agilizar o uso do motorista
  DESTINOS: [
    { nome: "Sede - São Lourenço do Piauí", lat: -9.1678, lng: -42.5419, velMedia: 45 },
    { nome: "Hospital - São Raimundo Nonato", lat: -9.0156, lng: -42.6994, velMedia: 75 },
    { nome: "Teresina - PI (TFD)", lat: -5.0892, lng: -42.8016, velMedia: 85 },
    { nome: "Localidade Caraíbas", lat: -9.1450, lng: -42.5620, velMedia: 40 },
    { nome: "Localidade Morro Alto", lat: -9.1200, lng: -42.5200, velMedia: 40 },
    { nome: "Localidade Pocinho das Pedras", lat: -9.1850, lng: -42.5100, velMedia: 40 },
    { nome: "Localidade Xique-Xique", lat: -9.2050, lng: -42.4950, velMedia: 40 }
  ],

  // Tempo limite sem sinal (em segundos) para marcar como "Sem sinal"
  TIMEOUT_OFFLINE_SEG: 120
};

// Função utilitária Haversine (distância em km entre dois pontos)
window.calcularDistanciaKm = function (lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

// Estima km por estrada (fator 1.25) e previsão de chegada (ISO string)
window.calcularETA = function (lat, lng, destLat, destLng, velMediaKmh = 55) {
  const kmReta = window.calcularDistanciaKm(lat, lng, destLat, destLng);
  const kmEstrada = +(kmReta * 1.25).toFixed(1);
  const horas = kmEstrada / Math.max(velMediaKmh, 20);
  const chegada = new Date(Date.now() + horas * 3600 * 1000).toISOString();
  return { kmRestante: kmEstrada, chegadaPrevista: chegada };
};
