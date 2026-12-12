import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act, cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import axe from 'axe-core';
import { useState } from 'react';
import { CATALOGO, PRESETS } from '@geg-labs/core';
import * as R from '../src';

afterEach(cleanup);

class RO { observe() {} disconnect() {} }
(globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = RO;
HTMLCanvasElement.prototype.getContext = (() => null) as never;

async function semViolacoes(el: Element) {
  const r = await axe.run(el, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false }, 'landmark-unique': { enabled: false } } }); // Estrutura tem lateral e barra; o CSS esconde uma (jsdom não aplica CSS)
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([]);
}

function Galeria() {
  const [c, setC] = useState(''), [s, setS] = useState(true), [seg, setSeg] = useState('d'), [aba, setAba] = useState('a');
  return (
    <R.Estrutura nome="Teste" marca={<R.IconeApp />} nav={{ itens: [{ valor: 'i', rotulo: 'Início', icone: 'home' }, { valor: 'c', rotulo: 'Ajustes', icone: 'gear' }], valor: 'i' }}>
      <R.Cabecalho titulo="Título" subtitulo="sub" acoes={<R.BotaoIcone icone="search" rotulo="Buscar" />}><R.Chip rotulo="Todos" ativo /></R.Cabecalho>
      <R.Conteudo>
        <R.TituloSecao titulo="Seção" acao={{ rotulo: 'Ver tudo', aoPressionar: () => {} }} />
        <R.Botao icone="download">Baixar</R.Botao><R.Botao variante="tonal" carregando>Salvando</R.Botao><R.Botao variante="destrutivo" desativado>Excluir</R.Botao>
        <R.Campo rotulo="Nome" valor={c} aoMudar={setC} ajuda="Ajuda" /><R.Campo rotulo="E-mail" valor="x" erro="Inválido" /><R.Campo rotulo="Notas" linhas={3} />
        <R.Selecao rotulo="Tipo" opcoes={[{ valor: 'a', rotulo: 'A' }]} valor="a" />
        <R.Deslizante rotulo="Volume" valor={30} />
        <R.Caixa rotulo="Aceito" marcado /><R.GrupoRadio rotulo="Plano" opcoes={[{ valor: 'a', rotulo: 'A' }, { valor: 'b', rotulo: 'B' }]} valor="a" />
        <R.Interruptor rotulo="Wi-Fi" ligado={s} aoMudar={setS} />
        <R.Segmentado rotulo="Período" opcoes={[{ valor: 'd', rotulo: 'Dia' }, { valor: 's', rotulo: 'Semana' }]} valor={seg} aoMudar={setSeg} />
        <R.Chip rotulo="tag" aoRemover={() => {}} /><R.Etiqueta tom="sucesso" ponto>Ativo</R.Etiqueta><R.Avatar nome="Ana Souza" />
        <R.Alerta tom="erro" titulo="Falhou">Detalhe</R.Alerta><R.Alerta titulo="Info" aoFechar={() => {}} />
        <R.Abas abas={[{ valor: 'a', rotulo: 'A' }, { valor: 'b', rotulo: 'B' }]} valor={aba} aoMudar={setAba} rotulo="Seções" />
        <R.Trilha itens={[{ rotulo: 'Início', href: '#' }, { rotulo: 'Aqui' }]} /><R.Paginacao pagina={5} total={12} />
        <R.Grupo><R.Item titulo="Item" meta="meta" aoPressionar={() => {}} /><R.Item titulo="Outro" href="#" /></R.Grupo>
        <R.Cartao tom="destaque"><h3>Cartão</h3></R.Cartao><R.Kpi rotulo="Receita" valor="R$ 10" delta="4%" tendencia="sobe" serie={[1, 3, 2, 5]} />
        <R.Progresso valor={0.4} /><R.Progresso /><R.ProgressoOnda valor={0.6} rotulo="Baixando" /><R.Anel valor={0.5} ondulado mostrarValor /><R.Girador />
        <R.Passos passos={['Um', 'Dois', 'Três']} atual={1} /><R.Esqueleto />
        <R.Tabela rotulo="Pedidos" colunas={[{ chave: 'id', titulo: 'ID', ordenavel: true }, { chave: 'v', titulo: 'Valor', numerica: true }]} linhas={[{ id: 'a', v: 1 }]} chave={(l) => l.id} ordem={{ chave: 'id', direcao: 'asc' }} selecionadas={new Set()} />
        <R.Vazio titulo="Nada aqui" texto="Ainda." acoes={<R.Botao>Criar</R.Botao>} />
        <R.Dica texto="Mais opções"><R.BotaoIcone icone="more" rotulo="Mais" /></R.Dica>
      </R.Conteudo>
    </R.Estrutura>
  );
}

describe('@geg-labs/react', () => {
  it('exporta todo componente que o catálogo diz existir na web', () => {
    for (const c of CATALOGO.filter((x) => x.plataformas.includes('web'))) expect(typeof (R as Record<string, unknown>)[c.nome], c.nome).toMatch(/function|object/);
  });

  it.each(Object.keys(PRESETS))('galeria sem violações de a11y — preset %s, claro e escuro', async (p) => {
    for (const tema of ['claro', 'escuro'] as const) {
      const { container, unmount } = render(<R.GegProvider perfil={PRESETS[p].perfil} tema={tema}><Galeria /></R.GegProvider>);
      const raiz = container.querySelector('.geg-app') as HTMLElement;
      expect(raiz.dataset.tema).toBe(tema);
      expect(raiz.style.getPropertyValue('--geg-primaria')).toMatch(/^#/);
      await semViolacoes(container);
      unmount();
    }
  });

  it('provedor aplica perfil e segue o sistema', () => {
    const mm = vi.fn((q: string) => ({ matches: q.includes('dark') || q.includes('reduce'), addEventListener() {}, removeEventListener() {} }));
    vi.stubGlobal('matchMedia', mm);
    const { container } = render(<R.GegProvider perfil={{ marca: { primaria: '#EA580C' } }}><span /></R.GegProvider>);
    const el = container.firstElementChild as HTMLElement;
    expect(el.dataset.tema).toBe('escuro');
    expect(el.style.getPropertyValue('--geg-mov-desloc')).toBe('0px'); // reduced-motion também casou
    vi.unstubAllGlobals();
  });

  it('botão: clique, carregando bloqueia', () => {
    const f = vi.fn();
    const { rerender } = render(<R.Botao aoPressionar={f}>Ok</R.Botao>);
    fireEvent.click(screen.getByRole('button', { name: 'Ok' })); expect(f).toHaveBeenCalledTimes(1);
    rerender(<R.Botao aoPressionar={f} carregando>Ok</R.Botao>);
    fireEvent.click(screen.getByRole('button', { name: 'Ok' })); expect(f).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button').getAttribute('aria-busy')).toBe('true');
  });

  it('campo com erro: aria-invalid e descrição', () => {
    render(<R.Campo rotulo="E-mail" valor="x" erro="Inválido" />);
    const i = screen.getByLabelText('E-mail');
    expect(i.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(i.getAttribute('aria-describedby')!)!.textContent).toContain('Inválido');
  });

  it('segmentado e abas: setas mudam e movem o foco', () => {
    function T() { const [v, setV] = useState('a'); return <R.Abas rotulo="x" abas={[{ valor: 'a', rotulo: 'A' }, { valor: 'b', rotulo: 'B' }, { valor: 'c', rotulo: 'C' }]} valor={v} aoMudar={setV} />; }
    render(<T />);
    const a = screen.getByRole('tab', { name: 'A' }); a.focus();
    fireEvent.keyDown(a, { key: 'ArrowLeft' });
    expect(screen.getByRole('tab', { name: 'C' }).getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(screen.getByRole('tab', { name: 'C' }));
  });

  it('interruptor alterna', () => {
    function T() { const [v, setV] = useState(false); return <R.Interruptor rotulo="Som" ligado={v} aoMudar={setV} />; }
    render(<T />);
    const s = screen.getByRole('switch', { name: 'Som' });
    fireEvent.click(s); expect(s.getAttribute('aria-checked')).toBe('true');
  });

  it('diálogo: foco entra, Esc fecha, foco volta', () => {
    function T() { const [a, setA] = useState(false); return <R.GegProvider><R.Botao aoPressionar={() => setA(true)}>Abrir</R.Botao><R.Dialogo aberto={a} titulo="Excluir?" aoFechar={() => setA(false)} acoes={<R.Botao aoPressionar={() => setA(false)}>Sim</R.Botao>}>Sem volta.</R.Dialogo></R.GegProvider>; }
    render(<T />);
    const abrir = screen.getByRole('button', { name: 'Abrir' }); abrir.focus(); fireEvent.click(abrir);
    const d = screen.getByRole('dialog', { name: 'Excluir?' });
    expect(d.contains(document.activeElement)).toBe(true);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(abrir);
  });

  it('menu: abre, setas, Esc devolve foco', () => {
    const f = vi.fn();
    render(<R.Menu gatilho={<R.BotaoIcone icone="more" rotulo="Mais" />} itens={[{ rotulo: 'Editar', aoPressionar: f }, 'separador', { rotulo: 'Excluir', perigo: true, aoPressionar: () => {} }]} />);
    const g = screen.getByRole('button', { name: 'Mais' });
    fireEvent.click(g); expect(g.getAttribute('aria-expanded')).toBe('true');
    const itens = screen.getAllByRole('menuitem'); expect(document.activeElement).toBe(itens[0]);
    fireEvent.keyDown(itens[0], { key: 'ArrowDown' }); expect(document.activeElement).toBe(itens[1]);
    fireEvent.keyDown(itens[1], { key: 'Escape' }); expect(screen.queryByRole('menu')).toBeNull(); expect(document.activeElement).toBe(g);
    fireEvent.click(g); fireEvent.click(screen.getByRole('menuitem', { name: 'Editar' })); expect(f).toHaveBeenCalled();
  });

  it('notificação aparece e some', () => {
    vi.useFakeTimers();
    function T() { const n = R.useNotificacao(); return <R.Botao aoPressionar={() => n.mostrar({ texto: 'Salvo', duracao: 1000 })}>Salvar</R.Botao>; }
    render(<R.NotificacoesProvider><T /></R.NotificacoesProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Salvar' }));
    expect(screen.getByText('Salvo')).toBeTruthy();
    act(() => { vi.advanceTimersByTime(1100); });
    expect(screen.queryByText('Salvo')).toBeNull();
    vi.useRealTimers();
  });

  it('tabela: ordenar e selecionar todas', () => {
    const ord = vi.fn(), sel = vi.fn();
    render(<R.Tabela rotulo="T" colunas={[{ chave: 'id', titulo: 'ID', ordenavel: true }]} linhas={[{ id: 'a' }, { id: 'b' }]} chave={(l) => l.id} aoOrdenar={ord} selecionadas={new Set(['a'])} aoSelecionar={sel} />);
    fireEvent.click(screen.getByRole('button', { name: /ID/ })); expect(ord).toHaveBeenCalledWith({ chave: 'id', direcao: 'asc' });
    const todas = screen.getByLabelText('Selecionar todas') as HTMLInputElement; expect(todas.indeterminate).toBe(true);
    fireEvent.click(todas); expect([...sel.mock.calls[0][0]]).toEqual(['a', 'b']);
  });

  it('progresso: valor acessível', () => {
    render(<R.GegProvider><R.ProgressoOnda valor={0.42} rotulo="Baixando" /></R.GegProvider>);
    expect(screen.getByRole('progressbar', { name: 'Baixando' }).getAttribute('aria-valuenow')).toBe('42');
  });

  it('cobrinha some com posição nenhuma e segue o perfil', () => {
    const { container, rerender } = render(<R.GegProvider perfil={{ cobrinha: { posicao: 'nenhuma' } }}><R.Cabecalho titulo="X" /></R.GegProvider>);
    expect(container.querySelector('.geg-cobrinha')).toBeNull();
    rerender(<R.GegProvider perfil={{ cobrinha: { posicao: 'canto' } }}><R.Cabecalho titulo="X" /></R.GegProvider>);
    expect(container.querySelectorAll('.geg-cobrinha path').length).toBe(2);
  });
});

describe('gráficos web', () => {
  const dias = Array.from({ length: 30 }, (_, i) => 40 + (i % 7) * 5);
  it('renderizam com descrição, alvos focáveis, legenda e sem violações', async () => {
    const { container } = render(
      <R.GegProvider>
        <R.GraficoLinha titulo="Prática" dados={{ series: [{ nome: 'Dez', valores: dias }, { nome: 'Nov', valores: dias.map((v) => v - 5) }], rotulosX: dias.map((_, i) => `${i + 1} dez`), unidade: 'min' }} />
        <R.GraficoBarras dados={{ valores: [1, 2, 3], rotulos: ['a', 'b', 'c'] }} />
        <R.GraficoRanking dados={{ itens: [['x', 3], ['y', 1]] }} />
        <R.GraficoRosca dados={{ fatias: [['a', 1], ['b', 3]], centro: { valor: '4' } }} />
        <R.CalendarioMes dados={{ ano: 2026, mes: 11, valores: dias, hoje: 11 }} />
        <R.CalendarioLongo dados={{ fim: new Date(2026, 11, 12), valores: dias }} />
        <R.GraficoMeta dados={{ valor: 5, meta: 10, esperado: 6 }} />
        <R.MiniGrafico valores={[1, 3, 2]} />
      </R.GegProvider>,
    );
    expect(container.querySelectorAll('figure.geg-grafico')).toHaveLength(7);
    expect(container.querySelector('desc')!.textContent).toMatch(/Prática/);
    expect(screen.getByRole('img', { name: '1 dez: Dez: 40 min · Nov: 35 min' })).toBeTruthy();
    expect(screen.getAllByText('Nov').length).toBeGreaterThan(0);
    await semViolacoes(container);
  });
  it('setas percorrem os pontos e mostram a dica', () => {
    render(<R.GegProvider><R.GraficoBarras dados={{ valores: [1, 2, 3], rotulos: ['a', 'b', 'c'], unidade: 'min' }} /></R.GegProvider>);
    const a = screen.getByRole('img', { name: 'a: 1 min' }); fireEvent.focus(a);
    expect(document.querySelector('.geg-grafico-dica')!.textContent).toBe('a1 min');
    fireEvent.keyDown(a, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(screen.getByRole('img', { name: 'b: 2 min' }));
  });
});

describe('provedor avisa perfil errado', () => {
  it('campo desconhecido gera console.warn em desenvolvimento', () => {
    const w = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<R.GegProvider perfil={PRESETS.sobrio as never}><span /></R.GegProvider>);
    expect(w.mock.calls[0][0]).toMatch(/perfil: campo desconhecido/);
    w.mockRestore();
  });
});
