import { useState } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react-native';
import { CATALOGO, PRESETS } from '@geg-labs/core';
import * as N from '../src';

function Galeria() {
  const [s, setS] = useState(false), [seg, setSeg] = useState('d'), [sel, setSel] = useState('a'), [c, setC] = useState('');
  return (
    <N.Estrutura nome="Teste" nav={{ itens: [{ valor: 'i', rotulo: 'Início', icone: 'home' }, { valor: 'c', rotulo: 'Ajustes', icone: 'gear' }], valor: 'i' }}>
      <N.Cabecalho titulo="Título" subtitulo="sub" acoes={<N.BotaoIcone icone="search" rotulo="Buscar" />}><N.Chip rotulo="Todos" ativo sobreCabecalho /></N.Cabecalho>
      <N.Conteudo>
        <N.TituloSecao titulo="Seção" />
        <N.Botao icone="download" aoPressionar={() => {}}>Baixar</N.Botao><N.Botao variante="tonal" carregando>Salvando</N.Botao>
        <N.Campo rotulo="Nome" valor={c} aoMudar={setC} ajuda="Ajuda" /><N.Campo rotulo="E-mail" valor="x" erro="Inválido" />
        <N.Selecao rotulo="Tipo" opcoes={[{ valor: 'a', rotulo: 'Alfa' }, { valor: 'b', rotulo: 'Beta' }]} valor={sel} aoMudar={setSel} />
        <N.Deslizante rotulo="Volume" valor={30} />
        <N.Caixa rotulo="Aceito" marcado /><N.GrupoRadio rotulo="Plano" opcoes={[{ valor: 'a', rotulo: 'A' }]} valor="a" />
        <N.Interruptor rotulo="Wi-Fi" ligado={s} aoMudar={setS} />
        <N.Segmentado rotulo="Período" opcoes={[{ valor: 'd', rotulo: 'Dia' }, { valor: 's', rotulo: 'Semana' }]} valor={seg} aoMudar={setSeg} />
        <N.Chip rotulo="tag" aoRemover={() => {}} /><N.Etiqueta tom="sucesso" ponto>Ativo</N.Etiqueta><N.Avatar nome="Ana Souza" />
        <N.Alerta tom="erro" titulo="Falhou">Detalhe</N.Alerta>
        <N.Abas abas={[{ valor: 'a', rotulo: 'A' }]} valor="a" /><N.Paginacao pagina={2} total={5} />
        <N.Grupo><N.Item titulo="Item" meta="meta" aoPressionar={() => {}} /><N.Item titulo="Outro" /></N.Grupo>
        <N.Cartao tom="destaque"><N.Texto>Cartão</N.Texto></N.Cartao><N.Kpi rotulo="Receita" valor="R$ 10" delta="4%" tendencia="sobe" serie={[1, 3, 2]} />
        <N.Progresso valor={0.4} /><N.Progresso /><N.ProgressoOnda valor={0.6} rotulo="Baixando" /><N.Anel valor={0.5} ondulado mostrarValor /><N.Girador />
        <N.Passos passos={['Um', 'Dois']} atual={1} /><N.Esqueleto /><N.Vazio titulo="Nada" texto="Ainda." />
        <N.IconeApp /><N.Menu gatilho={<N.BotaoIcone icone="more" rotulo="Mais" />} itens={[{ rotulo: 'Editar', aoPressionar: () => {} }]} />
      </N.Conteudo>
    </N.Estrutura>
  );
}

describe('@geg-labs/native', () => {
  it('familiasNecessarias cobre texto e gráficos (Orgânico usa Nunito)', () => {
    const t = N.criarTemas().claro;
    const f = N.familiasNecessarias(t);
    expect(f).toEqual(expect.arrayContaining(['PlusJakartaSans_700Bold', 'PlusJakartaSans_800ExtraBold', 'Nunito_800ExtraBold', 'Nunito_500Medium']));
    expect(N.familiaDaChave('mono', 900)).toBe('JetBrainsMono_800ExtraBold');
  });
  it('exporta todo componente que o catálogo diz existir no native', async () => {
    for (const c of CATALOGO.filter((x) => x.plataformas.includes('native'))) expect([c.nome, typeof (N as Record<string, unknown>)[c.nome]]).toEqual([c.nome, 'function']);
  });

  it.each(Object.keys(PRESETS))('galeria renderiza — preset %s, claro e escuro', async (p) => {
    for (const tema of ['claro', 'escuro'] as const) {
      const r = await render(<N.GegProvider perfil={PRESETS[p].perfil} tema={tema}><Galeria /></N.GegProvider>);
      expect(screen.getByRole('header', { name: 'Título' })).toBeTruthy();
      await r.unmount();
    }
  });

  it('papéis e estados acessíveis', async () => {
    await render(<N.GegProvider><Galeria /></N.GegProvider>);
    expect(screen.getByRole('switch', { name: 'Wi-Fi' }).props.accessibilityState.checked).toBe(false);
    await fireEvent.press(screen.getByRole('switch', { name: 'Wi-Fi' }));
    expect(screen.getByRole('switch', { name: 'Wi-Fi' }).props.accessibilityState.checked).toBe(true);
    await fireEvent.press(screen.getByRole('radio', { name: 'Semana' }));
    expect(screen.getByRole('radio', { name: 'Semana' }).props.accessibilityState.checked).toBe(true);
    expect(screen.getByRole('progressbar', { name: 'Baixando' }).props.accessibilityValue.now).toBe(60);
    expect(screen.getByRole('button', { name: 'Buscar' })).toBeTruthy();
    expect(screen.getByRole('checkbox', { name: 'Aceito' }).props.accessibilityState.checked).toBe(true);
  });

  it('seleção abre lista e escolhe', async () => {
    await render(<N.GegProvider><Galeria /></N.GegProvider>);
    await fireEvent.press(screen.getByRole('button', { name: 'Tipo: Alfa' }));
    await fireEvent.press(screen.getByRole('radio', { name: 'Beta' }));
    expect(screen.getByRole('button', { name: 'Tipo: Beta' })).toBeTruthy();
  });

  it('botão carregando fica ocupado e não dispara', async () => {
    const f = jest.fn();
    await render(<N.GegProvider><N.Botao aoPressionar={f} carregando rotulo="Salvar">Salvar</N.Botao></N.GegProvider>);
    const b = screen.getByRole('button', { name: 'Salvar' });
    expect(b.props.accessibilityState.busy).toBe(true);
    await fireEvent.press(b); expect(f).not.toHaveBeenCalled();
  });

  it('notificação aparece e some', async () => {
    jest.useFakeTimers();
    function T() { const n = N.useNotificacao(); return <N.Botao aoPressionar={() => n.mostrar({ texto: 'Salvo', duracao: 1000 })}>Salvar</N.Botao>; }
    await render(<N.GegProvider><N.NotificacoesProvider><T /></N.NotificacoesProvider></N.GegProvider>);
    await fireEvent.press(screen.getByText('Salvar'));
    expect(screen.getByText('Salvo')).toBeTruthy();
    await act(async () => { jest.advanceTimersByTime(1100); });
    expect(screen.queryByText('Salvo')).toBeNull();
    jest.useRealTimers();
  });

  it('diálogo abre e fecha', async () => {
    function T() { const [a, setA] = useState(true); return <N.GegProvider><N.Dialogo aberto={a} titulo="Excluir?" aoFechar={() => setA(false)} acoes={<N.Botao aoPressionar={() => setA(false)}>Sim</N.Botao>}>Sem volta.</N.Dialogo></N.GegProvider>; }
    await render(<T />);
    expect(screen.getByRole('header', { name: 'Excluir?' })).toBeTruthy();
    await fireEvent.press(screen.getByText('Sim'));
    expect(screen.queryByText('Excluir?')).toBeNull();
  });

  it('fontes: famílias por peso do perfil', async () => {
    const t = N.criarTemas({ tipografia: { texto: 'jakarta', numeros: 'mono' } }).claro;
    expect(N.fonte(t, 700)).toEqual({ fontFamily: 'PlusJakartaSans_700Bold' });
    expect(N.fonte(t, 700, true)).toEqual({ fontFamily: 'JetBrainsMono_700Bold' });
    expect(N.fonte(N.criarTemas({ tipografia: { texto: 'sistema' } }).claro, 600)).toEqual({ fontWeight: '600' });
    expect(N.familiasNecessarias(t)).toContain('PlusJakartaSans_800ExtraBold');
  });
});

describe('gráficos native', () => {
  const dias = Array.from({ length: 30 }, (_, i) => 40 + (i % 7) * 5);
  it('renderizam e expõem alvos acessíveis', async () => {
    await render(
      <N.GegProvider>
        <N.GraficoLinha titulo="Prática" dados={{ series: [{ nome: 'Dez', valores: dias }], rotulosX: dias.map((_, i) => `${i + 1} dez`), unidade: 'min' }} />
        <N.GraficoBarras dados={{ valores: [1, 2, 3], rotulos: ['a', 'b', 'c'], unidade: 'min' }} />
        <N.GraficoRanking dados={{ itens: [['x', 3]] }} /><N.GraficoRosca dados={{ fatias: [['a', 1], ['b', 3]] }} />
        <N.CalendarioMes dados={{ ano: 2026, mes: 11, valores: dias, hoje: 11 }} /><N.CalendarioLongo dados={{ fim: new Date(2026, 11, 12), valores: dias }} />
        <N.GraficoMeta dados={{ valor: 5, meta: 10, esperado: 6 }} /><N.MiniGrafico valores={[1, 3, 2]} />
      </N.GegProvider>,
    );
    expect(screen.getByLabelText('b: 2 min')).toBeTruthy();
    expect(screen.getByLabelText('12 dez: 60')).toBeTruthy();
    await fireEvent(screen.getByLabelText('b: 2 min'), 'pressIn');
    expect(screen.getAllByText('2 min').length).toBeGreaterThan(0);
  });
});
