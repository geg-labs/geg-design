# Expo / React Native

Requisitos: React 19 e React Native 0.78 ou mais novo (Expo SDK 53+). Testado com o SDK 58.

## Instalar
```bash
V=1.0.0; R=https://github.com/geg-labs/geg-design/releases/download/v$V
npm i $R/geg-labs-core-$V.tgz $R/geg-labs-native-$V.tgz
npx expo install react-native-svg expo-font react-native-safe-area-context
npx expo install @expo-google-fonts/plus-jakarta-sans @expo-google-fonts/nunito
```

Sem Reanimated nem plugin de Babel: a biblioteca usa `Animated` do próprio React Native.

## Fontes
Cada peso é uma família no nativo. Carregue as que o perfil usa:

```tsx
import { useFonts } from 'expo-font';
import { PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold, PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans';
import { Nunito_400Regular, Nunito_500Medium, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold } from '@expo-google-fonts/nunito';

const FONTES = { PlusJakartaSans_400Regular, /* … */ Nunito_800ExtraBold };
const [pronto] = useFonts(FONTES);
```

`familiasNecessarias(criarTemas(perfil).claro)` devolve a lista exata. Em desenvolvimento, compare com o que você carregou
(o exemplo faz isso). Perfil com `tipografia.texto: 'sistema'` dispensa a fonte de texto; os gráficos continuam pedindo Nunito
no Orgânico.

## Raiz
```tsx
import perfil from './geg.perfil.json';
import { GegProvider, NotificacoesProvider, Estrutura } from '@geg-labs/native';

<SafeAreaProvider>
  <GegProvider perfil={perfil}>
    <NotificacoesProvider>
      <Estrutura nome="Meu App" nav={…}>
        <ScrollView>{/* Cabecalho, Conteudo… */}</ScrollView>
      </Estrutura>
    </NotificacoesProvider>
  </GegProvider>
</SafeAreaProvider>
```

## Diferenças da web
| Web | Native |
|---|---|
| `className`, CSS `var(--geg-*)` | `style`, `useTema().cores.*`, `useTema().densidade.*` |
| `Tabela`, `Trilha`, `Dica` | Não existem (use `Grupo`/`Item`; sem hover no toque) |
| `Selecao` usa `<select>` | Abre lista em modal |
| Gráfico: mouse e setas | Gráfico: toque e segure |
| Estrutura por container query | Estrutura por `useWindowDimensions` |

Com react-native-web (`expo start --web`) tudo funciona igual. O exemplo é verificado assim no CI.

Exemplo completo: [examples/expo](../../examples/expo).
