import { useState } from 'react';
import { ESQUEMA_PERFIL, GRUPOS_MOVIMENTO, IMPLEMENTACAO, PERFIL_PADRAO, TODOS_PAPEIS, completarPerfil, type NoEsquema as No, type Perfil } from '@geg-labs/core';
import { Botao, BotaoIcone, Campo, Chip, Deslizante, Etiqueta, Interruptor, Segmentado, Selecao } from '@geg-labs/react';

const ROTULOS: Record<string, string> = {
  nome: 'Nome', marca: 'Marca', primaria: 'Cor primária', sobrescrever: 'Sobrescrever papéis', neutros: 'Neutros', tipografia: 'Tipografia', texto: 'Texto', numeros: 'Números', pesos: 'Pesos', hierarquia: 'Hierarquia',
  cabecalho: 'Cabeçalho', estilo: 'Estilo', desktop: 'No desktop', cobrinha: 'Cobrinha', posicao: 'Posição', intensidade: 'Intensidade', escala: 'Espessura', usos: 'Usos',
  forma: 'Forma', raio: 'Raio', densidade: 'Densidade', superficie: 'Superfície', agrupamento: 'Agrupamento', redundancia: 'Redundância', composicaoDesktop: 'Composição no desktop',
  movimento: 'Movimento', perfil: 'Perfil', velocidade: 'Velocidade', amplitude: 'Amplitude das ondas', curva: 'Curva', escolhas: 'Alternativas por animação',
  visualizacao: 'Dados', linguagem: 'Linguagem', paletas: 'Paletas', categorica: 'Categórica', sequencial: 'Sequencial', divergente: 'Divergente', indicadores: 'Indicadores', calendario: 'Calendário (mês)', calendarioLongo: 'Calendário (histórico)',
  tabelas: 'Tabelas', divisorias: 'Divisórias', moldura: 'Moldura', destaqueLinha: 'Realce da linha', tema: 'Tema', padrao: 'Tema inicial', icone: 'Ícone do app', glifo: 'Glifo',
};
export const rotular = (v: string) => (v === '' ? 'padrão da linguagem' : (ROTULOS[v] ?? v.replace(/-/g, ' ')).replace(/^./, (c) => c.toUpperCase()));
const obter = (o: unknown, c: string[]) => c.reduce<unknown>((x, k) => (x && typeof x === 'object' ? (x as Record<string, unknown>)[k] : undefined), o);
function definir(p: Perfil, c: string[], v: unknown): Perfil {
  const raiz = structuredClone(p) as Record<string, unknown>; let o = raiz;
  for (const k of c.slice(0, -1)) { if (!o[k] || typeof o[k] !== 'object') o[k] = {}; o = o[k] as Record<string, unknown>; }
  if (v === undefined || v === '') delete o[c[c.length - 1]]; else o[c[c.length - 1]] = v;
  return raiz as Perfil;
}
const ESTADO = { orientacao: ['info', 'orientação'], laboratorio: ['aviso', 'laboratório'] } as const;

function Selo({ caminho }: { caminho: string }) {
  const i = IMPLEMENTACAO[caminho]; if (!i || i.estado === 'biblioteca') return null;
  const [tom, txt] = ESTADO[i.estado];
  return <span title={i.nota}><Etiqueta tom={tom}>{txt}</Etiqueta></span>;
}

function CampoNo({ no, c, perfil, mudar }: { no: No; c: string[]; perfil: Perfil; mudar: (p: Perfil) => void }) {
  const caminho = c.join('.'), nome = c[c.length - 1], efetivo = obter(completarPerfil(perfil), c), valor = obter(perfil, c);
  const rot = rotular(nome), set = (v: unknown) => mudar(definir(perfil, c, v));
  const cab = <div className="pg-rot"><span>{rot}</span><Selo caminho={caminho} /></div>;
  switch (no.t) {
    case 'enum': {
      if (no.v.length === 1) return null;
      const ops = no.v.map((v) => ({ valor: v, rotulo: rotular(v) }));
      return <div className="pg-campo">{cab}{ops.length <= 3 && ops.every((o) => o.rotulo.length < 12)
        ? <Segmentado rotulo={rot} opcoes={ops} valor={String(efetivo ?? '')} aoMudar={set} />
        : <Selecao rotulo={rot} opcoes={ops} valor={String(efetivo ?? '')} aoMudar={set} className="pg-sem-rotulo" />}{IMPLEMENTACAO[caminho]?.estado !== 'biblioteca' && IMPLEMENTACAO[caminho] && <small className="pg-nota">{IMPLEMENTACAO[caminho].nota}</small>}</div>;
    }
    case 'hex': return <div className="pg-campo">{cab}<div className="geg-linha"><input type="color" aria-label={rot} value={String(efetivo ?? '#2563EB')} onChange={(e) => set(e.target.value.toUpperCase())} className="pg-cor" /><Campo rotulo={rot} rotuloOculto valor={String(valor ?? efetivo ?? '')} aoMudar={(v) => /^#[0-9a-fA-F]{6}$/.test(v) ? set(v.toUpperCase()) : undefined} className="pg-flex" /></div></div>;
    case 'texto': return nome === '$schema' ? null : <Campo rotulo={rot} valor={String(valor ?? '')} aoMudar={(v) => set(v.slice(0, no.max ?? 80))} className="pg-campo" />;
    case 'num': return <Deslizante rotulo={rot} valor={Number(efetivo ?? 1)} min={no.min} max={no.max} passo={0.05} formatar={(v) => `${v.toFixed(2)}×`} aoMudar={set} className="pg-campo" />;
    case 'bool': return <Interruptor rotulo={rot} ligado={efetivo !== false} aoMudar={set} className="pg-campo" />;
    case 'lista': {
      const de = no.de; if (de.t !== 'enum') return null;
      const atual = (Array.isArray(efetivo) ? efetivo : []) as string[];
      return <div className="pg-campo">{cab}<div className="geg-chips">{de.v.map((v) => <Chip key={v} rotulo={rotular(v)} ativo={atual.includes(v)} aoPressionar={() => set(atual.includes(v) ? atual.filter((x) => x !== v) : [...atual, v])} />)}</div>{IMPLEMENTACAO[caminho] && <small className="pg-nota">{IMPLEMENTACAO[caminho].nota}</small>}</div>;
    }
    case 'obj': {
      if (nome === 'sobrescrever') return <Sobrescritas perfil={perfil} mudar={mudar} />;
      if (nome === 'escolhas') return <Escolhas perfil={perfil} mudar={mudar} />;
      return <>{Object.entries(no.campos).map(([k, n]) => <CampoNo key={k} no={n} c={[...c, k]} perfil={perfil} mudar={mudar} />)}</>;
    }
    default: return null;
  }
}

function Escolhas({ perfil, mudar }: { perfil: Perfil; mudar: (p: Perfil) => void }) {
  const esc = perfil.movimento?.escolhas ?? {};
  return (
    <details className="pg-sub"><summary>Alternativas por animação <Selo caminho="movimento.escolhas" /></summary>
      <small className="pg-nota">{IMPLEMENTACAO['movimento.escolhas'].nota}</small>
      {GRUPOS_MOVIMENTO.map((g) => {
        const atual = esc[g.id] ?? [g.padrao];
        return <div key={g.id} className="pg-campo"><div className="pg-rot"><span>{g.nome}</span></div><div className="geg-chips">{g.alternativas.map((a) => (
          <Chip key={a.id} rotulo={a.nome + (a.estabilidade === 'experimental' ? ' ·exp' : '')} ativo={atual.includes(a.id)}
            aoPressionar={() => { const n = atual.includes(a.id) ? atual.filter((x) => x !== a.id) : [...atual, a.id]; mudar(definir(perfil, ['movimento', 'escolhas', g.id], n.length && !(n.length === 1 && n[0] === g.padrao) ? n : undefined)); }} />
        ))}</div></div>;
      })}
    </details>
  );
}

function Sobrescritas({ perfil, mudar }: { perfil: Perfil; mudar: (p: Perfil) => void }) {
  const [modo, setModo] = useState<'claro' | 'escuro'>('claro'); const [papel, setPapel] = useState<string>('primaria'); const [cor, setCor] = useState('#2563EB');
  const sob = (perfil.marca?.sobrescrever?.[modo] ?? {}) as Record<string, string>;
  return (
    <details className="pg-sub"><summary>Sobrescrever papéis ({Object.keys(perfil.marca?.sobrescrever?.claro ?? {}).length + Object.keys(perfil.marca?.sobrescrever?.escuro ?? {}).length})</summary>
      <Segmentado rotulo="Tema" opcoes={[{ valor: 'claro', rotulo: 'Claro' }, { valor: 'escuro', rotulo: 'Escuro' }]} valor={modo} aoMudar={(v) => setModo(v as 'claro')} />
      <div className="geg-linha pg-campo" style={{ alignItems: 'flex-end' }}>
        <Selecao rotulo="Papel" opcoes={TODOS_PAPEIS.map((p) => ({ valor: p, rotulo: p }))} valor={papel} aoMudar={setPapel} className="pg-flex" />
        <input type="color" aria-label="Cor" value={cor} onChange={(e) => setCor(e.target.value.toUpperCase())} className="pg-cor" />
        <Botao variante="tonal" aoPressionar={() => mudar(definir(perfil, ['marca', 'sobrescrever', modo, papel], cor))}>Aplicar</Botao>
      </div>
      <ul className="pg-lista">{Object.entries(sob).map(([k, v]) => <li key={k}><i style={{ background: v }} />{k} <code>{v}</code><BotaoIcone icone="x" rotulo={`Remover ${k}`} aoPressionar={() => mudar(definir(perfil, ['marca', 'sobrescrever', modo, k], undefined))} /></li>)}</ul>
    </details>
  );
}

const SECOES = ['nome', 'marca', 'neutros', 'tema', 'tipografia', 'cabecalho', 'cobrinha', 'forma', 'movimento', 'visualizacao', 'tabelas', 'icone'];
/** Editor gerado do esquema do perfil: todo campo do perfil aparece aqui, nada fica de fora. */
export function Editor({ perfil, mudar }: { perfil: Perfil; mudar: (p: Perfil) => void }) {
  const campos = (ESQUEMA_PERFIL as Extract<No, { t: 'obj' }>).campos;
  return (
    <div className="pg-editor">
      {SECOES.map((k) => {
        const no = campos[k];
        if (no.t !== 'obj') return <CampoNo key={k} no={no} c={[k]} perfil={perfil} mudar={mudar} />;
        return <details key={k} className="pg-secao" open={['marca', 'cabecalho', 'forma'].includes(k)}><summary>{rotular(k)}</summary><CampoNo no={no} c={[k]} perfil={perfil} mudar={mudar} /></details>;
      })}
      <p className="pg-nota">Faltou algo? O editor é gerado de <code>ESQUEMA_PERFIL</code>: um campo novo no esquema aparece aqui sozinho. Padrões: {PERFIL_PADRAO.marca.primaria}.</p>
    </div>
  );
}
