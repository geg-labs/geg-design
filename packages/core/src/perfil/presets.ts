import type { Perfil } from './tipos';

/** Valores fixos atuais da GEG Store (Kotlin), mantidos como sobrescritas. */
export const SOBRESCRITAS_GEG_STORE = {
  claro: { fundo: '#F2F6EF', superficie: '#FFFFFF', 'superficie-2': '#F4F7F2', texto: '#0F1A12', 'texto-2': '#5F6E63', primaria: '#168A14', 'sobre-primaria': '#FFFFFF', 'primaria-suave': '#E3F3DC', 'sobre-primaria-suave': '#146C12', esqueleto: '#E4EBE1', trilho: '#E2E9DF', contorno: '#E1E7DE', 'neutro-tonal': '#EBF0E8', 'interruptor-off': '#C9D2C6', 'cabecalho-inicio': '#7CC51E', 'cabecalho-fim': '#00930F', 'sobre-cabecalho': '#FFFFFF', 'cabecalho-chip-tonal': 'rgb(255 255 255 / .16)', 'cabecalho-chip-borda': 'rgb(255 255 255 / .35)', 'cabecalho-chip-fundo': '#FFFFFF', 'cabecalho-chip-texto': '#146C12', 'icone-inicio': '#7CC51E', 'icone-fim': '#00930F', 'sombra-superficie': '0 4px 8px #0D330D14' },
  escuro: { fundo: '#0B110D', superficie: '#151E18', 'superficie-2': '#1B251E', texto: '#E7EFE8', 'texto-2': '#93A396', primaria: '#5BCB2E', 'sobre-primaria': '#06210A', 'primaria-suave': '#1C3A1D', 'sobre-primaria-suave': '#8EE06A', esqueleto: '#212B24', trilho: '#26332A', contorno: '#26302A', 'neutro-tonal': '#243028', 'interruptor-off': '#3A463D', 'cabecalho-inicio': '#3F7F12', 'cabecalho-fim': '#05570E', 'sobre-cabecalho': '#FFFFFF', 'cabecalho-chip-tonal': 'rgb(255 255 255 / .16)', 'cabecalho-chip-borda': 'rgb(255 255 255 / .35)', 'cabecalho-chip-fundo': '#FFFFFF', 'cabecalho-chip-texto': '#146C12', 'icone-inicio': '#3F7F12', 'icone-fim': '#05570E', 'bolinha-ligada': '#06210A' },
} as const;

/** Pontos de partida. Um preset é um perfil parcial: combine com o seu via spread. */
export const PRESETS: Record<string, { nome: string; descricao: string; perfil: Perfil }> = {
  equilibrado: { nome: 'Equilibrado', descricao: 'O padrão do guia.', perfil: {} },
  expressivo: { nome: 'Expressivo', descricao: 'Mais cobrinha, cantos suaves, mais respiro.', perfil: { cobrinha: { intensidade: 'forte', escala: 'larga' }, forma: { raio: 'suave', densidade: 'confortavel', superficie: 'elevada' }, movimento: { perfil: 'expressivo' } } },
  sobrio: { nome: 'Sóbrio', descricao: 'Cabeçalho tonal, cobrinha no canto, neutros fixos.', perfil: { neutros: 'fixos', cabecalho: { estilo: 'tonal' }, cobrinha: { posicao: 'canto', intensidade: 'sutil' } } },
  minimo: { nome: 'Mínimo', descricao: 'Cabeçalho neutro, cobrinha só como linha, compacto.', perfil: { neutros: 'fixos', cabecalho: { estilo: 'neutro' }, cobrinha: { posicao: 'linha' }, forma: { raio: 'reto', densidade: 'compacta', superficie: 'plana' }, movimento: { perfil: 'preciso' } } },
  denso: { nome: 'Ferramenta densa', descricao: 'Sem cobrinha no cabeçalho, compacto, visualização técnica.', perfil: { neutros: 'fixos', cabecalho: { estilo: 'neutro' }, cobrinha: { posicao: 'nenhuma', usos: ['download'] }, forma: { raio: 'reto', densidade: 'compacta' }, movimento: { perfil: 'preciso' }, visualizacao: { linguagem: 'tecnico' } } },
  'geg-store': { nome: 'GEG Store', descricao: 'Valores atuais da GEG Store (nível Estrito).', perfil: { nome: 'GEG Store', marca: { primaria: '#168A14', sobrescrever: SOBRESCRITAS_GEG_STORE as never }, forma: { raio: 'suave', superficie: 'elevada' }, icone: { glifo: 'flask' } } },
};
