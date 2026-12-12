# @geg-labs/native

Componentes React Native / Expo do GEG Labs Design System. Peers: `@geg-labs/core`, React 19, React Native 0.78+,
`react-native-svg` 15+. Sem Reanimated: usa `Animated`.

```tsx
import perfil from './geg.perfil.json';
import { GegProvider, Botao, familiasNecessarias } from '@geg-labs/native';

<GegProvider perfil={perfil}><Botao>Começar</Botao></GegProvider>
```

Carregue as fontes com `@expo-google-fonts` (lista exata: `familiasNecessarias(tema)`).
Guia Expo: https://github.com/geg-labs/geg-design/blob/main/docs/guias/expo.md
