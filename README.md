# 🌱 Cafetalera El Carmen — Sitio Web

## 📁 Estructura de archivos

```
cafetalera_el_carmen/
├── index.html          ← Página principal (archivo de inicio)
├── css/
│   └── styles.css      ← Todos los estilos del sitio
├── js/
│   └── main.js         ← JavaScript: animaciones, cursor, admin, parallax
└── images/
    ├── cafetal01.png   ← Hero principal + proceso + galería
    ├── imagen02.png    ← Real cafetal + nosotros + variedades
    ├── imagen03.png    ← Secado granos (proceso + galería)
    ├── imagen_03.png   ← Selección granos (proceso + galería)
    ├── imagen_04.png   ← Cosecha + parallax CTA + galería
    └── imagen05.png    ← Cosecha manual + nosotros + proceso
```

---

## 🚀 Opciones de publicación

### Opción 1 — Hostinger / cPanel (recomendado para México)
1. Entra a tu **cPanel** → **Administrador de archivos**
2. Entra a la carpeta `public_html`
3. Sube **TODOS** los archivos manteniendo la estructura de carpetas:
   - `index.html` va directo en `public_html/`
   - La carpeta `css/` va dentro de `public_html/css/`
   - La carpeta `js/` va dentro de `public_html/js/`
   - La carpeta `images/` va dentro de `public_html/images/`
4. Abre tu dominio en el navegador ✅

### Opción 2 — FileZilla (FTP)
1. Descarga **FileZilla** (gratis): https://filezilla-project.org
2. Conéctate con los datos FTP de tu hosting:
   - Host: `ftp.tudominio.com.mx`
   - Usuario y contraseña: los de tu cPanel
   - Puerto: `21`
3. Del lado derecho navega a `public_html/`
4. Del lado izquierdo abre la carpeta `cafetalera_el_carmen/`
5. Arrastra todos los archivos al lado derecho ✅

### Opción 3 — Netlify (gratis y muy fácil)
1. Ve a https://netlify.com → crea cuenta gratis
2. Arrastra la carpeta `cafetalera_el_carmen/` completa al área de deploy
3. En segundos tendrás URL tipo: `https://el-carmen.netlify.app`
4. Puedes conectar tu dominio propio desde el panel ✅

### Opción 4 — GitHub Pages (gratis)
1. Crea repositorio en https://github.com
2. Sube todos los archivos con la estructura de carpetas
3. Ve a Settings → Pages → Branch: main → Save
4. URL: `https://tuusuario.github.io/nombre-repo/` ✅

---

## 🔐 Panel de Administración

- **Atajo de teclado:** `Ctrl + Shift + A`
- **Por URL:** agrega `?admin=true` al final del dominio  
  Ejemplo: `https://cafetaleraelcarmen.com.mx/?admin=true`
- **Contraseña:** `elcarmen2025`

> ⚠️ Cambia la contraseña editando la línea en `js/main.js`:
> ```javascript
> const ADMIN_PASSWORD = 'elcarmen2025';
> ```

---

## 🖼️ Cambiar imágenes

Simplemente reemplaza los archivos en la carpeta `images/` con tus nuevas fotos.
**Mantén exactamente los mismos nombres de archivo.**

| Archivo         | Tamaño recomendado | Uso                        |
|-----------------|--------------------|----------------------------|
| cafetal01.png   | 1920 × 1080 px     | Hero (fondo principal)     |
| imagen02.png    | 1200 × 900 px      | Nosotros / Variedades      |
| imagen03.png    | 800 × 1000 px      | Proceso paso 3             |
| imagen_03.png   | 800 × 1000 px      | Proceso paso 4             |
| imagen_04.png   | 1920 × 1080 px     | Parallax CTA               |
| imagen05.png    | 800 × 1000 px      | Proceso paso 2             |

---

## ✏️ Cambiar textos y contacto

Abre `index.html` con cualquier editor de texto (VS Code, Notepad++) y busca:

- **Teléfono:** `+52 (222) 123 4567`
- **Email:** `hola@cafetaleraelcarmen.com.mx`
- **Ubicación:** `Sierra Norte de Puebla, México`
- **Redes sociales:** busca `href="#"` en el footer y pon tus URLs reales

---

## 🌐 SEO — Personalizar para Google

En `index.html` líneas 5–10, actualiza:
```html
<meta name="description" content="Tu descripción aquí...">
<meta property="og:title" content="Cafetalera El Carmen | Café de Altura">
<meta property="og:image" content="images/cafetal01.png">
```

---

Desarrollado con ❤️ para Cafetalera El Carmen.
