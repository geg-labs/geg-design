import { useEffect, useMemo, useRef, useState } from 'react';
import { PRESETS, androidDoPerfil, criarTemas, cssDoPerfil, figmaDoPerfil, type Perfil } from '@geg-labs/core';
import { Abas, Alerta, Botao, BotaoIcone, GegProvider, Menu, NotificacoesProvider, Segmentado, Selecao, useNotificacao } from '@geg-labs/react';
import { Editor } from './editor';
import { Cores, Dados, Galeria, TelaApp, TelaBiblioteca, TelaDiario, TelaFoco } from './previas';
import { apagar, baixar, exportar, guardarAtual, importar, lerAtual, lerSalvos, salvar, slug } from './perfis';

/** Perfil fixo da própria ferramenta (o painel); a prévia usa o perfil em edição. */
const PERFIL_FERRAMENTA: Perfil = { marca: { primaria: '#4F46E5' }, forma: { densidade: 'compacta', superficie: 'contornada' }, cabecalho: { estilo: 'neutro' }, cobrinha: { posicao: 'nenhuma' } };
const LARGURAS = [{ valor: '390', rotulo: 'Celular' }, { valor: '768', rotulo: 'Tablet' }, { valor: '1280', rotulo: 'Desktop' }];
const COMPOSICOES = [{ valor: 'painel', rotulo: 'Painel' }, { valor: 'foco', rotulo: 'Foco' }, { valor: 'lista', rotulo: 'Lista' }, { valor: 'leitura', rotulo: 'Leitura' }];
const ABAS = [{ valor: 'app', rotulo: 'Tela' }, { valor: 'comp', rotulo: 'Componentes' }, { valor: 'dados', rotulo: 'Dados' }, { valor: 'cores', rotulo: 'Cores' }, { valor: 'saida', rotulo: 'Exportar' }];

export function App() {
  const [perfil, setPerfil] = useState<Perfil>(lerAtual);
  const [tema, setTema] = useState<'claro' | 'escuro'>('claro');
  const [largura, setLargura] = useState('390');
  const [aba, setAba] = useState('app');
  const [composicao, setComposicao] = useState('painel');
  useEffect(() => guardarAtual(perfil), [perfil]);
  const temas = useMemo(() => criarTemas(perfil), [perfil]);
  return (
    <GegProvider perfil={PERFIL_FERRAMENTA} tema={tema} className="pg-raiz">
      <NotificacoesProvider>
        <aside className="pg-painel" aria-label="Perfil do produto">
          <header className="pg-topo"><b>GEG Labs · Playground</b><small>perfil v2 · @geg-labs/react</small></header>
          <Arquivo perfil={perfil} mudar={setPerfil} />
          <Editor perfil={perfil} mudar={setPerfil} />
        </aside>
        <main className="pg-palco">
          <div className="pg-barra">
            <Abas rotulo="Prévia" abas={ABAS} valor={aba} aoMudar={setAba} />
            <div className="pg-sp" />
            <Segmentado rotulo="Largura" opcoes={LARGURAS} valor={largura} aoMudar={setLargura} />
            <Segmentado rotulo="Tema" opcoes={[{ valor: 'claro', rotulo: 'Claro' }, { valor: 'escuro', rotulo: 'Escuro' }]} valor={tema} aoMudar={(v) => setTema(v as 'claro')} />
          </div>
          {aba === 'saida' ? <Saidas perfil={perfil} /> : (
            <>
            {aba === 'app' && (
              <div className="pg-composicao">
                <Segmentado rotulo="Composição de exemplo" opcoes={COMPOSICOES} valor={composicao} aoMudar={setComposicao} />
                <p>Demonstrações do vocabulário visual, não layouts a copiar. Cada produto define a própria composição e direção de arte.</p>
              </div>
            )}
            <div className="pg-moldura" style={{ maxWidth: ['app', 'comp', 'dados'].includes(aba) ? Number(largura) : undefined }}>
              <GegProvider perfil={perfil} tema={tema} className="pg-previa">
                <NotificacoesProvider>
                  {aba === 'app' && composicao === 'painel' && <TelaApp nome={perfil.nome || 'Meu app'} />}
                  {aba === 'app' && composicao === 'foco' && <TelaFoco />}
                  {aba === 'app' && composicao === 'lista' && <TelaBiblioteca />}
                  {aba === 'app' && composicao === 'leitura' && <TelaDiario />}
                  {aba === 'comp' && <Galeria />}
                  {aba === 'dados' && <Dados />}
                  {aba === 'cores' && <Cores tema={temas[tema]} />}
                </NotificacoesProvider>
              </GegProvider>
            </div>
            </>
          )}
        </main>
      </NotificacoesProvider>
    </GegProvider>
  );
}

function Arquivo({ perfil, mudar }: { perfil: Perfil; mudar: (p: Perfil) => void }) {
  const n = useNotificacao(); const arq = useRef<HTMLInputElement>(null);
  const [msgs, setMsgs] = useState<{ erros: string[]; avisos: string[] } | null>(null);
  const [salvos, setSalvos] = useState(lerSalvos);
  const carregar = (texto: string) => {
    const r = importar(texto);
    setMsgs({ erros: r.erros.map((e) => `${e.caminho || 'perfil'}: ${e.mensagem}`), avisos: r.avisos.map((e) => `${e.caminho || 'perfil'}: ${e.mensagem}`) });
    if (Object.keys(r.perfil).length > 1) { mudar(r.perfil); n.mostrar({ texto: r.ok ? 'Perfil importado' : 'Importado com campos descartados' }); }
  };
  return (
    <div className="pg-arquivo">
      <Selecao rotulo="Começar de um preset" opcoes={[{ valor: '', rotulo: '—' }, ...Object.entries(PRESETS).map(([k, x]) => ({ valor: k, rotulo: `${x.nome}: ${x.descricao}` }))]} valor="" aoMudar={(k) => k && mudar({ ...PRESETS[k].perfil, nome: perfil.nome })} />
      <div className="geg-linha" style={{ flexWrap: 'wrap', gap: 6 }}>
        <Botao tamanho="pequeno" icone="download" aoPressionar={() => baixar(`${slug(perfil.nome || 'perfil')}.geg.json`, exportar(perfil))}>Exportar</Botao>
        <Botao tamanho="pequeno" variante="tonal" icone="upload" aoPressionar={() => arq.current?.click()}>Importar</Botao>
        <Botao tamanho="pequeno" variante="secundario" icone="copy" aoPressionar={async () => { await navigator.clipboard?.writeText(exportar(perfil)); n.mostrar({ texto: 'JSON copiado' }); }}>Copiar</Botao>
        <Botao tamanho="pequeno" variante="secundario" icone="star" aoPressionar={() => { salvar(perfil.nome || 'Sem nome', perfil); setSalvos(lerSalvos()); n.mostrar({ texto: `Salvo neste navegador: ${perfil.nome || 'Sem nome'}` }); }}>Salvar</Botao>
        {salvos.length > 0 && <Menu rotulo="Perfis salvos" alinhar="esquerda" gatilho={<BotaoIcone icone="folder" rotulo="Perfis salvos" />} itens={salvos.flatMap((s) => [{ rotulo: `Abrir ${s.nome}`, icone: 'folder' as const, aoPressionar: () => mudar(s.perfil) }, { rotulo: `Apagar ${s.nome}`, icone: 'trash' as const, perigo: true, aoPressionar: () => { apagar(s.nome); setSalvos(lerSalvos()); } }])} />}
      </div>
      <input ref={arq} type="file" accept=".json,application/json" hidden onChange={async (e) => { const f = e.target.files?.[0]; if (f) carregar(await f.text()); e.target.value = ''; }} />
      <details className="pg-sub"><summary>Colar JSON</summary><textarea className="pg-json" aria-label="JSON do perfil" placeholder='{"versao":2,...}' onBlur={(e) => e.target.value.trim() && carregar(e.target.value)} /></details>
      {msgs && (msgs.erros.length > 0 || msgs.avisos.length > 0) && (
        <Alerta tom={msgs.erros.length ? 'erro' : 'info'} titulo={msgs.erros.length ? 'Campos descartados na importação' : 'Avisos do perfil'} aoFechar={() => setMsgs(null)}>
          <ul className="pg-msgs">{[...msgs.erros, ...msgs.avisos].map((m) => <li key={m}>{m}</li>)}</ul>
        </Alerta>
      )}
    </div>
  );
}

function Saidas({ perfil }: { perfil: Perfil }) {
  const [qual, setQual] = useState('json');
  const textos = useMemo(() => {
    const a = androidDoPerfil(perfil);
    return {
      json: exportar(perfil), css: cssDoPerfil(perfil),
      android: Object.entries(a).map(([k, v]) => `<!-- ${k} -->\n${v}`).join('\n\n'),
      figma: JSON.stringify(figmaDoPerfil(perfil), null, 2),
      react: `import '@geg-labs/react/styles.css';\nimport '@geg-labs/fonts/${perfil.tipografia?.texto ?? 'jakarta'}.css';\nimport { GegProvider } from '@geg-labs/react';\nimport perfil from './${slug(perfil.nome || 'perfil')}.geg.json';\n\nexport function Raiz({ children }) {\n  return <GegProvider perfil={perfil}>{children}</GegProvider>;\n}\n`,
      native: `import { GegProvider } from '@geg-labs/native';\nimport perfil from './${slug(perfil.nome || 'perfil')}.geg.json';\n\nexport default function App() {\n  return <GegProvider perfil={perfil}>{/* telas */}</GegProvider>;\n}\n`,
    } as Record<string, string>;
  }, [perfil]);
  const nomes: Record<string, string> = { json: 'perfil.geg.json', css: 'tokens.css', android: 'android.xml', figma: 'figma-variaveis.json', react: 'Raiz.tsx', native: 'App.tsx' };
  return (
    <div className="pg-saidas">
      <div className="geg-linha" style={{ flexWrap: 'wrap' }}>
        <Segmentado rotulo="Formato" opcoes={[{ valor: 'json', rotulo: 'Perfil' }, { valor: 'react', rotulo: 'React' }, { valor: 'native', rotulo: 'Expo' }, { valor: 'css', rotulo: 'CSS' }, { valor: 'android', rotulo: 'Android' }, { valor: 'figma', rotulo: 'Figma' }]} valor={qual} aoMudar={setQual} />
        <Botao tamanho="pequeno" icone="download" aoPressionar={() => baixar(nomes[qual], textos[qual], 'text/plain')}>Baixar</Botao>
      </div>
      <p className="pg-nota">O perfil é o que o app consome: <code>&lt;GegProvider perfil=…&gt;</code> na web e no Expo. CSS, Android e Figma são gerados do mesmo perfil (também por <code>npx geg-ds</code>).</p>
      <pre className="pg-codigo"><code>{textos[qual]}</code></pre>
    </div>
  );
}
