# Portafolio profesional - Cruz Pablo Pérez

## Visión general

Portafolio estático de **Cruz Pablo Pérez**, Arquitecto de Software y Especialista en Ciberseguridad (AppSec). Presenta el perfil profesional, tres casos de estudio de arquitectura y seguridad, la matriz de competencias técnicas y la trayectoria académica y laboral.

Sitio publicado en: <https://cpablop1.github.io/cv/>

Está hecho con HTML5, CSS3 y JavaScript plano: sin frameworks, sin fuentes web, sin CDN y sin paso de compilación.

## Arquitectura del sitio

```text
/
├── index.html          Estructura, contenido, metadatos SEO y JSON-LD
├── css/styles.css      Estilos (tema oscuro, mobile-first, variables CSS)
├── js/main.js          Interacción (menú móvil, enlace activo, acordeones, aparición al hacer scroll)
├── assets/
│   ├── favicon.svg     Ícono vectorial (monograma "CP")
│   └── favicon.ico     Ícono de respaldo
├── CV Pablo 2.0.pdf    CV descargable
└── README.md
```

Secciones de `index.html`:

1. **Header / navegación**: enlaces a cada sección, botón "Descargar CV" y menú hamburguesa en móvil.
2. **Hero** (`#inicio`): titular, insignias y botones de acción.
3. **Perfil** (`#perfil`): rol, formación, propuesta de valor y principios de gobernanza técnica.
4. **Casos de Estudio** (`#casos`): tres tarjetas con acordeones nativos (`<details>`), más "Otros proyectos con demo". El caso de ciberseguridad tiene el id `#seguridad`.
5. **Habilidades** (`#habilidades`): matriz de competencias en cuadrícula.
6. **Trayectoria** (`#trayectoria`): experiencia, educación y certificaciones.
7. **Contacto** (`#contacto`): pie de página con enlaces a WhatsApp, LinkedIn, GitHub y GitLab.

Los acordeones funcionan sin JavaScript; el script solo añade mejoras progresivas.

## Previsualización local

Desde la raíz del repositorio:

```bash
python -m http.server 8000
```

Luego abrir <http://localhost:8000>.

## Despliegue en GitHub Pages

El sitio se despliega desde la rama `main` (Settings > Pages > Source: `main`, carpeta `/ (root)`). Al fusionar cambios en `main`, GitHub Pages publica la nueva versión.

## Flujo de trabajo

El trabajo de los agentes se realiza siempre en la rama `dev`, sin hacer commit ni merge. El propietario revisa los cambios, los confirma y hace el *merge* hacia `main`.
