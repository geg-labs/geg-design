# Atualizar a versão

1. Leia o changelog da versão nova em [Releases](https://github.com/geg-labs/geg-design/releases).
2. Troque a versão nas URLs do `package.json` (todos os `@geg-labs/*` na **mesma** versão) e reinstale.
3. Rode `npx geg-ds check` e os testes do app; abra o app em claro, escuro e 360 px.

## Semver
- **Patch** (1.0.x): correção. Sem mudança de API.
- **Minor** (1.x.0): componente, prop ou valor de perfil novo. Nada quebra.
- **Major** (x.0.0): algo removido ou renomeado. O changelog diz o que trocar.
- `/experimental` não segue semver: pode mudar em minor.

Perfis antigos continuam válidos: a biblioteca migra (`migrarPerfil`) e o `check` avisa campos obsoletos.
