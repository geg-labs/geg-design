# @geg-labs/fonts

Fontes do perfil para web. Importe só as que o seu perfil usa:

```ts
import '@geg-labs/fonts/jakarta.css'; // tipografia.texto = 'jakarta' (padrão)
import '@geg-labs/fonts/mono.css';    // tipografia.numeros = 'mono'
```

Arquivos: `jakarta`, `inter`, `nunito`, `mono`, `serifa`, `archivo` e `todas`. Os nomes batem com `tipografia.texto` e `tipografia.numeros` do perfil.
`sistema` não precisa de fonte.

No React Native, use `@expo-google-fonts/*` (veja `docs/guias/expo.md`).
