# Projeto novo

## 1. Perfil
Monte o perfil no playground (aba **Exportar → Baixar**) e salve como `geg.perfil.json` na raiz do app. Sem playground:

```bash
npx geg-ds init --nome "Meu App" --marca "#2563EB"      # ou --preset expressivo|sobrio|minimo|denso
npx geg-ds check                                          # valida e confere contraste
```

## 2. Instalar
Pacotes em GitHub Releases. Defina a versão uma vez:

```bash
V=1.0.0; R=https://github.com/geg-labs/geg-design/releases/download/v$V
```

**Web (Vite, Next, etc.):**
```bash
npm i $R/geg-labs-core-$V.tgz $R/geg-labs-react-$V.tgz $R/geg-labs-fonts-$V.tgz
```

**Expo:**
```bash
npm i $R/geg-labs-core-$V.tgz $R/geg-labs-native-$V.tgz
npx expo install react-native-svg expo-font @expo-google-fonts/plus-jakarta-sans @expo-google-fonts/nunito
```

O `package.json` fica com as URLs, então todo mundo (e o CI/EAS) instala a mesma versão. pnpm e yarn aceitam as mesmas URLs.

## 3. Raiz do app (web)
O mínimo é o `GegProvider` (e o `NotificacoesProvider`, se usar avisos). O resto do esqueleto abaixo é só um exemplo de app com navegação: decida a composição pela [direção de arte](direcao-de-arte.md).

```tsx
// main.tsx
import '@geg-labs/react/styles.css';
import '@geg-labs/fonts/jakarta.css';   // uma linha por chave de fontesNecessarias(perfil)
import '@geg-labs/fonts/nunito.css';    // Nunito: gráficos da linguagem Orgânico

// App.tsx
import perfil from './geg.perfil.json';
import { GegProvider, NotificacoesProvider, Estrutura, Cabecalho, Conteudo } from '@geg-labs/react';

export function App() {
  return (
    <GegProvider perfil={perfil}>
      <NotificacoesProvider>
        <Estrutura nome="Meu App" nav={{ itens: [...], valor, aoMudar }}>
          <Cabecalho titulo="Início" />
          <Conteudo>…</Conteudo>
        </Estrutura>
      </NotificacoesProvider>
    </GegProvider>
  );
}
```

- `GegProvider` aplica as variáveis `--geg-*` num `div.geg-app`. Coloque-o o mais alto possível.
- `tema="sistema" | "claro" | "escuro"` (padrão: o do perfil). Com `"sistema"`, segue o aparelho.
- Expo: veja [expo.md](expo.md).

## 4. Registre no projeto
No `CLAUDE.md` / `AGENTS.md` do app (inclua a direção de arte em poucas linhas):

```md
## Design
GEG Labs Design System, nível **Base**, versão 1.x. Leia node_modules/@geg-labs/core/README.md e
https://github.com/geg-labs/geg-design/blob/main/AGENTS.md antes de mexer em UI.
Perfil: geg.perfil.json. Componentes do produto: src/ui/.
Direção: <finalidade; composição principal; o que evita (ex.: sem painéis, sem cartões na lista)>.
```

## 5. Confira
- `npx geg-ds check` sem erros.
- Console sem `[geg] perfil com problemas` em desenvolvimento.
- Tela em 360 px sem rolagem lateral; tema escuro; movimento reduzido.

Exemplo completo: [examples/web](../../examples/web).
