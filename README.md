# Emoji Challenge — Adivina el Personaje por los Emojis

Aplicación web hecha con **HTML5, CSS3 y JavaScript Vanilla**.

## Incluye
- Modo Clásico, Rápido y Extremo
- 1 a 4 jugadores
- Turnos alternados por rondas
- Sistema de puntaje y rachas
- Pistas progresivas
- Temporizador visual
- Ranking e historial en `localStorage`
- Logros
- Sonidos con Web Audio API
- Diseño responsive y accesible

## Cómo ejecutar
Abre `index.html` en un navegador moderno o sirve la carpeta con un servidor local.

### Recomendación
Si tu navegador bloquea módulos o recursos locales, usa un servidor simple como:
```bash
python -m http.server 8000
```

Luego abre:
```text
http://localhost:8000
```

## Cómo desplegar en Vercel
Este proyecto está listo para publicarse como sitio estático.

### Opción 1: desde la web de Vercel
1. Sube esta carpeta a un repositorio de GitHub, GitLab o Bitbucket.
2. En Vercel, elige **Add New Project** e importa el repositorio.
3. Usa estos ajustes:
   - Framework Preset: **Other**
   - Build Command: vacío o `npm run build`
   - Output Directory: `.`
4. Presiona **Deploy**.

### Opción 2: con Vercel CLI
```bash
npx vercel
```

Para producción:
```bash
npx vercel --prod
```

El archivo `vercel.json` configura el sitio para servir `index.html` y mantener disponibles los archivos de `css/`, `js/` y `assets/`.

## Estructura
- `index.html`
- `css/styles.css`
- `js/game.js`
- `js/players.js`
- `js/rounds.js`
- `js/ui.js`
- `js/database.js`
- `assets/`
- `vercel.json`
- `package.json`

## Notas
- Los sonidos se generan con Web Audio API, así que no necesitas archivos de audio externos.
- El historial se guarda en `localStorage`.
