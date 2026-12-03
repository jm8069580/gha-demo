# GitHub Actions Demo

Demo práctica de CI con GitHub Actions para clase.

## Qué hace

El workflow `.github/workflows/ci.yml` se ejecuta en:

- `push` a `main`
- `pull_request`

Pasos: checkout, setup Node 24, `npm ci`, `npm test`.

## Ejecutar localmente

```bash
npm install
npm test
```

## Guion de demostración en clase

1. **Verde en `main`**: hacer push y mostrar la pestaña **Actions** con el job pasando.
2. **Rojo en PR**: crear una rama, romper una función en `src/math.js` (por ejemplo cambiar `a + b` por `a - b`), abrir PR y mostrar el check fallido.
3. **Log del fallo**: abrir el job, enseñar la línea del test que falló.
4. **Arreglar**: corregir la función, hacer push a la rama y mostrar el check en verde.
5. **Badge opcional**: agregar al README (reemplaza `OWNER/REPO`):

```md
![CI](https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg)
```

## Extensiones opcionales (si sobra tiempo)

- **Matrix**: probar en Node 22 y 24.
- **Lint**: agregar ESLint y un paso `npm run lint`.
- **Cache**: ya está habilitado con `cache: npm` en `setup-node`.
