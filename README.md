# Entreno — PWA personal de entrenamiento

App estática (HTML + CSS + JS vanilla, sin dependencias) pensada para GitHub Pages e instalable como PWA en iPhone. Datos 100% en local (`localStorage`).

## Probar en local

```bash
cd app-entreno
python3 -m http.server 8000
```

Abre `http://localhost:8000` en el navegador (mejor en modo responsive/iPhone). El service worker funciona en `localhost` sin HTTPS.

## Subir a GitHub Pages

1. Crea un repo nuevo en GitHub (p. ej. `entreno`), público.
2. Desde esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Entreno PWA v1"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/entreno.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. En 1-2 min la app estará en `https://TU_USUARIO.github.io/entreno/`.

> Al actualizar archivos, sube también un cambio de versión para que los iPhones instalados reciban lo nuevo: en `sw.js` sube el número de `CACHE` (`entreno-v4` → `entreno-v5`) y en `index.html` el `?v=4` de los enlaces a `styles.css`/`app.js`.

## Instalar en iPhone

1. Abre la URL de GitHub Pages en **Safari** (no Chrome).
2. Botón **Compartir** (cuadrado con flecha) → **Añadir a pantalla de inicio** → Añadir.
3. Abre la app desde el icono: pantalla completa, offline y con sus datos propios.

## Copias de seguridad

Pestaña **Datos → Exportar JSON** descarga todo. **Importar JSON** lo restaura (sirve para pasar datos del Mac al iPhone).

## Mapa muscular (imagen + overlay)

El mapa usa una **imagen de fondo** + un **overlay SVG** de zonas táctiles que tiñen el músculo según tu nivel.

1. Pon tu imagen fotorrealista (frente + espalda lado a lado, fondo oscuro) como **`muscle-map.png`** en la carpeta de la app. Mientras no exista, se ve un placeholder gris.
2. La imagen se asume **cuadrada**. Si la tuya tiene otra proporción, ajusta `aspect-ratio` en `.muscle-map-wrap` dentro de `styles.css`.
3. **Calibrar las zonas a tu imagen**: las coordenadas están en `app.js`, en `ZONES_FRONT` y `ZONES_BACK` (lienzo 0–1000; mitad izquierda = figura frontal, derecha = espalda). Defines solo la mitad izquierda de cada músculo y la derecha se genera por espejo.
4. Si tu imagen es clara, cambia `--map-blend: screen` a `multiply` en `styles.css` (`:root`).

## Icono

Los PNG se generan con `icons/generate_icon.py` (requiere Pillow): `python3 icons/generate_icon.py`.
