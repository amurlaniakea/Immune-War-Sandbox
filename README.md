<!-- SPDX-License-Identifier: AGPL-3.0-or-later | Author: Pedro Sordo Martínez <amurlaniakea@gmail.com> -->
# 🧬 Immune-War-Sandbox

> **Autómatas Celulares de Respuesta Inmune Innata // Innate Immune Response Cellular Automata**  
> Laboratorio interactivo de inmunología computacional construido con HTML5 Canvas, CSS Bio-HUD de alto contraste y JavaScript ES6+ puro (**cero dependencias externas**).

[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0%20(Vanilla%20JS)-00f3ff?style=flat-square)](#)
[![GitHub Pages Ready](https://img.shields.io/badge/GitHub%20Pages-Ready-00ff9d?style=flat-square)](#)
[![Languages](https://img.shields.io/badge/i18n-ES%20%7C%20EN%20%7C%20FR-ffb800?style=flat-square)](#)

---

**Live Demo**: https://amurlaniakea.github.io/Immune-War-Sandbox/

## 🎯 Enfoque Didáctico

**Immune-War-Sandbox** adapta la filosofía de los autómatas celulares tipo *"Juego de la Vida"* a una matriz tisular hexagonal (geodésica) para enseñar de forma visual e intuitiva cómo la **complejidad emergente del sistema inmunitario innato** surge a partir de reglas locales simples sin control centralizado:

1. **Señalización Paracrina (Citocinas):** Las células epiteliales dañadas o infectadas liberan citocinas proinflamatorias ($IL\text{-}8$, $TNF\text{-}\alpha$) que se difunden por el espacio intersticial mediante un operador laplaciano discreto.
2. **Quimiotaxis Dirigida ($\nabla C$):** Los leucocitos evalúan la concentración química en sus 6 vecinos hexagonales y sesgan su desplazamiento estocástico hacia el foco de inflamación.
3. **División del Trabajo Leucocitario:**
   - **Neutrófilos:** Primera línea de respuesta rápida reclutada desde capilares periféricos; fagocitan patógenos agresivamente y tienen una vida media corta (culminando en *NETosis*).
   - **Macrófagos:** Centinelas residentes y fagocitos de limpieza que eliminan bacterias, células infectadas y amplifican la alarma inflamatoria.
4. **Dinámica Patógena Diferenciada:**
   - **Bacterias:** Proliferación extracelular por fisión binaria con necrosis tisular local.
   - **Virus:** Secuestro de células epiteliales sanas, replicación intracelular y lisis explosiva con liberación de viriones.

---

## ✨ Características Principales

- **Renderizado Geodésico con Brillo de Neón (`shadowBlur`):** Matriz celular hexagonal con ondas bioluminiscentes de citocinas y vectores de gradiente químico opcionales.
- **Interfaz Trilingüe Instantánea (`ES` / `EN` / `FR`):** Traducción dinámica de toda la interfaz, leyendas, estados clínicos y tarjetas didácticas sin recargar la página.
- **Pinceles de Inoculación en Tiempo Real:** Haz clic o arrastra sobre el tejido para introducir bacterias, virus, pulsos de citocinas, neutrófilos o macrófagos.
- **Escenarios Experimentales Preconfigurados:** *Herida Bacteriana*, *Brote Viral*, *Tormenta de Citocinas* y *Homeostasis*.
- **Telemetría en Vivo:** Monitorización porcentual de tejido sano, carga patógena, leucocitos activos e índice inflamatorio con gráfico histórico (*sparkline*).

---

## 🚀 Despliegue en GitHub Pages

Este repositorio está diseñado como un sitio estático autocontenido (`index.html`) sin procesos de compilación (*build steps*):

1. Crea un nuevo repositorio en GitHub llamado `Immune-War-Sandbox`.
2. Sube los archivos `index.html` y `README.md` a la rama `main`.
3. Ve a **Settings → Pages** en tu repositorio.
4. En **Source**, selecciona `Deploy from a branch`, elige la rama `main` y la carpeta `/ (root)`.
5. Guarda los cambios: tu simulador docente estará disponible en `https://<tu-usuario>.github.io/Immune-War-Sandbox/`.

---

## 🧪 Estructura del Proyecto

```text
Immune-War-Sandbox/
├── index.html    # Aplicación completa autocontenida (HTML5 + CSS Bio-HUD + Motor ES6 + i18n)
└── README.md     # Documentación académica y guía de despliegue en GitHub Pages
```
## Idiomas / Languages / Langues (ES · EN · FR)
- **Español (ES)**: Simulación didáctica de respuesta inmune innata, citocinas y quimiotaxis.
- **English (EN)**: Educational simulation of innate immune response, cytokines, and chemotaxis.
- **Français (FR)**: Simulation pédagogique de la réponse immunitaire innée, cytokines et chimiotactisme.

**Autor / Author / Auteur**: Pedro Sordo Martínez (`amurlaniakea@gmail.com`) · **Licencia / License**: `AGPL-3.0-or-later` · [Repositorio](https://github.com/amurlaniakea/Immune-War-Sandbox)
