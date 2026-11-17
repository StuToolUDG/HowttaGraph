# Plan de commits · HowttaGraph

Reparto del trabajo del equipo LEARN&TUDY para que cada integrante suba sus propios archivos con su propio usuario de git.

| Integrante | Archivos | Commits |
|---|---|---|
| **Carlos** Adrian Ramirez Gutiérrez | `README.md`, `.gitignore`, `css/base.css`, `js/grafo.js`, `grafos.html`, `js/visualizador.js`, `aprender.html`, `js/aprender.js`, `js/shell.js` | 5 + 3 + 2 + 2 |
| **Isaac** Saldivar Zaldivar | `js/algoritmos.js`, `css/grafos.css`, `docs/ALGORITMOS.md`, `docs/PLAN_DE_COMMITS.md`, `js/curso.js`, `docs/CURSO.md`, `js/actividades.js` | 4 + 2 + 2 + 2 |
| **Daniel** Padilla Echeverria | `index.html`, `css/portada.css`, `js/portada.js`, `docs/MANUAL.md`, `docs/DOCUMENTACION.md`, `css/aprender.css` | 5 + 3 + 2 + 2 |

Las rondas 1 a 5 son la primera versión (visualizador y portada). Las rondas 6 a 8 agregan la **ruta de aprendizaje** la ronda 9 el **banco de preguntas y el reconocimiento**, y la ronda 10 la **interfaz tipo app y las actividades**. Empiecen en la ronda que les falte.

---

## 0. Preparación (una sola vez)

**Carlos** crea el repositorio `howttagraph` en GitHub (vacío, sin README) y agrega a Isaac y Daniel en *Settings → Collaborators*.

**Cada integrante**, en su computadora:

```bash
git clone https://github.com/USUARIO/howttagraph.git
cd howttagraph

# que el commit salga con TU nombre y TU correo de GitHub
git config user.name "Tu Nombre"
git config user.email "tu-correo-de-github@ejemplo.com"
```

Cada quien descarga el zip del proyecto completo y **solo copia a su carpeta los archivos que le tocan**, respetando las subcarpetas (`css/`, `js/`, `docs/`).

> **Regla de oro:** antes de cada commit, `git pull`. Después de cada commit, `git push`.

---

## 1. Ronda 1 · Base del proyecto (Carlos)

```bash
git pull
git add README.md .gitignore
git commit -m "chore: estructura inicial del proyecto y README"
git add css/base.css
git commit -m "feat(estilos): paleta de colores, tipografías y tema oscuro"
git add js/grafo.js
git commit -m "feat(grafo): generación del mapa con pesos y lista de adyacencia"
git push
```

## 2. Ronda 2 · Algoritmos (Isaac)

```bash
git pull
git add js/algoritmos.js
git commit -m "feat(algoritmos): BFS, DFS, Dijkstra y A* con código Python explicado"
git add css/grafos.css
git commit -m "feat(estilos): estilos del visualizador, código, tablas y comparativa"
git push
```

## 3. Ronda 3 · Visualizador (Carlos)

```bash
git pull
git add grafos.html
git commit -m "feat(visualizador): maqueta de la página del visualizador"
git add js/visualizador.js
git commit -m "feat(visualizador): dibujo del grafo, controles paso a paso, tabla y comparativa"
git push
```

Aquí `grafos.html` ya funciona completo.

## 4. Ronda 4 · Portada (Daniel)

```bash
git pull
git add index.html
git commit -m "feat(portada): página de presentación de HowttaGraph"
git add css/portada.css
git commit -m "feat(portada): estilos de la portada"
git add js/portada.js
git commit -m "feat(portada): animación de BFS e integrantes del equipo"
git push
```

## 5. Ronda 5 · Documentación (Isaac y Daniel)

**Isaac:**

```bash
git pull
git add docs/ALGORITMOS.md
git commit -m "docs: teoría, complejidad y comparación de los algoritmos"
git add docs/PLAN_DE_COMMITS.md
git commit -m "docs: plan de trabajo y reparto de commits"
git push
```

**Daniel** (después de que Isaac haga push):

```bash
git pull
git add docs/MANUAL.md
git commit -m "docs: manual de usuario"
git add docs/DOCUMENTACION.md
git commit -m "docs: documentación técnica"
git push
```

---

## 6. Ronda 6 · Contenido del curso (Isaac)

```bash
git pull
git add js/curso.js
git commit -m "feat(curso): 12 clases en 4 niveles con explicaciones y 49 preguntas"
git add docs/CURSO.md
git commit -m "docs: temario y reglas de la ruta de aprendizaje"
git push
```

## 7. Ronda 7 · App de estudio (Carlos)

```bash
git pull
git add aprender.html
git commit -m "feat(aprender): página de la ruta de aprendizaje"
git add js/aprender.js
git commit -m "feat(aprender): ruta por niveles, cuestionarios, XP, estrellas y reto final"
git add grafos.html README.md
git commit -m "docs: README con la ruta de aprendizaje y enlace desde el visualizador"
git push
```

## 8. Ronda 8 · Estilos y documentación (Daniel)

```bash
git pull
git add css/aprender.css
git commit -m "feat(estilos): diseño de la ruta, clases y preguntas"
git add index.html css/portada.css js/portada.js
git commit -m "feat(portada): sección de ruta de aprendizaje, nuevos accesos y roles del equipo"
git add docs/MANUAL.md docs/DOCUMENTACION.md
git commit -m "docs: manual y documentación técnica de la ruta de aprendizaje"
git push
```

> En las rondas 7 y 8 se suben archivos que ya existían (`grafos.html`, `README.md`, `index.html`, `css/portada.css`, `js/portada.js` y los docs). Hay que **reemplazarlos** por la versión nueva del zip antes del `git add`.
>
> Si el repo empieza de cero, en las rondas 1 a 5 ya se suben esas versiones nuevas, así que en las rondas 7 y 8 esos `git add` no tendrán cambios y git dirá *nothing to commit*. En ese caso solo sáltense ese commit.

## 9. Ronda 9 · Banco de preguntas, rediseño y reconocimiento (los tres)

Esta ronda viene de la versión 3 del zip. Reemplacen los archivos por los nuevos antes de cada `git add`.

**Isaac:**

```bash
git pull
git add js/curso.js
git commit -m "feat(curso): banco de 128 preguntas, secciones en cada clase y configuración del reto"
git add docs/CURSO.md
git commit -m "docs: banco de preguntas, reglas de evaluación y reconocimiento"
git push
```

**Carlos** (después de Isaac):

```bash
git pull
git add js/aprender.js aprender.html
git commit -m "feat(aprender): evaluaciones al azar, índice del curso, revisión de errores y reconocimiento descargable"
git add README.md
git commit -m "docs: README con banco de preguntas y reconocimiento"
git push
```

**Daniel** (después de Carlos):

```bash
git pull
git add css/base.css css/aprender.css index.html grafos.html js/portada.js
git commit -m "style: rediseño educativo con colores por nivel y nueva ruta de aprendizaje"
git add docs/MANUAL.md docs/DOCUMENTACION.md docs/PLAN_DE_COMMITS.md
git commit -m "docs: manual y documentación del rediseño y del reconocimiento"
git push
```

## 10. Ronda 10 · Interfaz tipo app y actividades (los tres)

Versión 4 del zip. Reemplacen los archivos por los nuevos antes de cada `git add`.

**Carlos:**

```bash
git pull
git add css/base.css js/shell.js
git commit -m "feat(app): barra superior, menú lateral y estructura compartida"
git add aprender.html js/aprender.js grafos.html
git commit -m "feat(aprender): escritorio con tablero por niveles, lista de clases y buscador"
git push
```

**Isaac** (después de Carlos):

```bash
git pull
git add js/actividades.js
git commit -m "feat(actividades): 6 prácticas con grafos aleatorios después del reconocimiento"
git add docs/CURSO.md docs/PLAN_DE_COMMITS.md
git commit -m "docs: actividades en el temario y ronda 10 del plan"
git push
```

**Daniel** (después de Isaac):

```bash
git pull
git add css/aprender.css index.html
git commit -m "style: estilo minimalista tipo app para clases, evaluaciones y actividades"
git add README.md docs/MANUAL.md docs/DOCUMENTACION.md
git commit -m "docs: manual y documentación de la interfaz y las actividades"
git push
```

## 11. Ronda 11 · Estilo clásico y claro (los tres)

Versión 5 del zip.

**Daniel:**

```bash
git pull
git add css/base.css css/aprender.css css/portada.css index.html aprender.html grafos.html
git commit -m "style: tema claro clásico y minimalista con Lora y Source Sans 3"
git push
```

**Carlos** (después de Daniel):

```bash
git pull
git add js/aprender.js js/portada.js
git commit -m "style: reconocimiento y animación de portada con la nueva paleta"
git push
```

**Isaac** (después de Carlos):

```bash
git pull
git add README.md docs/DOCUMENTACION.md docs/PLAN_DE_COMMITS.md
git commit -m "docs: documentar el estilo clásico y la ronda 11"
git push
```

## 12. Ronda 12 · Nombre del estudiante (Carlos y Daniel)

**Carlos:**

```bash
git pull
git add js/aprender.js aprender.html grafos.html
git commit -m "feat(perfil): pedir nombre y escuela al entrar y usarlos en el reconocimiento"
git push
```

**Daniel** (después de Carlos):

```bash
git pull
git add css/base.css css/aprender.css docs/MANUAL.md docs/CURSO.md docs/DOCUMENTACION.md docs/PLAN_DE_COMMITS.md
git commit -m "style/docs: pantalla de bienvenida, perfil y documentación"
git push
```

---

## Verificar

```bash
git log --oneline --format="%h %an  %s"
```

Deben aparecer los 39 commits (14 de la primera versión, 8 de la ruta de aprendizaje, 6 del banco de preguntas, 6 de la interfaz tipo app 3 del estilo clásico y 2 del perfil) con el nombre de cada quien. En GitHub se ve en *Insights → Contributors*.

## Si algo sale mal

| Error | Solución |
|---|---|
| `rejected ... fetch first` al hacer push | Alguien subió antes. Haz `git pull` y vuelve a hacer `git push` |
| El commit salió con otro nombre | Revisa `git config user.name` y `git config user.email` dentro de la carpeta del repo |
| Se me olvidó un archivo en el commit | `git add archivo` y `git commit --amend --no-edit` (solo si todavía no hiciste push) |
| GitHub no me deja hacer push | Acepta la invitación de colaborador que llegó a tu correo |
