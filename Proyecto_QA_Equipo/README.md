# Proyecto final de QA · SauceDemo y API local

**Asignatura:** Pruebas de Software · ESEIT · Docente: Francisco Samacá
**Integrante:** Tatiana Vanessa Campo Matute (trabajo individual)
**Repositorio de GitHub:** (https://github.com/Vanessa140295/proyecto-qa-saucedemo)
**Video de sustentación:** [pegar enlace con acceso para el docente]

## Aportes
| Integrante | Aporte |
|---|---|
| Tatiana Vanessa Campo Matute | Plan de pruebas, diseño y ejecución de los 10 casos manuales, registro de los 5 hallazgos, automatización con Playwright, pruebas de API con Postman, pruebas de rendimiento con k6, informe final y video. |

## Sistemas probados
- **Web:** SauceDemo, https://www.saucedemo.com (sitio público de demostración). Usuarios y contraseña de demostración publicados en el propio sitio.
- **API:** API local de productos (`05_Postman/api.cjs`), en http://127.0.0.1:3035.

## Contenido
| Carpeta | Contenido |
|---|---|
| 01_Plan | Plan de pruebas (PDF y Word) |
| 02_Casos | Matriz de los 10 casos manuales ejecutados (Excel), con hoja de trazabilidad |
| 03_Hallazgos | Índice de los 5 issues, enlaces y copias de las evidencias |
| 04_Playwright | Pruebas, configuración, package.json, package-lock.json y reporte HTML (sin node_modules) |
| 05_Postman | Colección, API local y resumen de ejecución |
| 06_k6 | Scripts de humo y carga y sus resultados |
| 07_Evidencias | Capturas de los casos manuales, nombradas por ID |
| 08_Informe | Informe final en PDF |

## Requisitos
- Node.js 20 o superior
- Google Chrome
- Postman de escritorio
- k6 (https://grafana.com/docs/k6/latest/set-up/install-k6/)

## Cómo reproducir las pruebas

### 1. Playwright (SauceDemo)
```bash
cd 04_Playwright
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report
```
Las 8 pruebas llevan el ID del caso manual en su nombre (MAN-01, MAN-02, MAN-03, MAN-05, MAN-06, MAN-07, MAN-09 y MAN-10). Cada una inicia sesión por su cuenta, así que son independientes.

### 2. API local
```bash
cd 05_Postman
node api.cjs
```
Deja esa terminal abierta. En el navegador, http://127.0.0.1:3035/productos debe mostrar «Cuaderno».

### 3. Postman
1. Importar `05_Postman/Proyecto_QA_API_local.postman_collection.json`.
2. Reiniciar la API (Ctrl+C y `node api.cjs`) para partir del estado inicial.
3. Ejecutar la colección completa, en orden, con **Run collection**. La variable `baseUrl` ya viene en la colección y no hay secretos.

### 4. k6 (en otra terminal, con la API encendida)
```bash
cd 06_k6
k6 run humo.js --summary-export=resultados/humo.json
k6 run carga.js --summary-export=resultados/carga.json
```

## Uso de inteligencia artificial
Se usó Claude (Anthropic) como apoyo para redactar el borrador del plan, proponer los casos de prueba, escribir el código de Playwright, la colección de Postman y los scripts de k6, y armar las plantillas de los issues y del informe.

Cómo se verificó: ejecuté yo misma los 10 casos manuales en SauceDemo y anoté en el Excel lo que vi en cada uno, con su captura. Reproduje cada hallazgo antes de registrarlo en GitHub. Corrí las 8 pruebas de Playwright y revisé que cada una comprobara el resultado esperado; además, cambié el total esperado en MAN-10 para confirmar que la prueba fallaba cuando el dato no coincidía. Ejecuté la colección de Postman y los dos escenarios de k6 con la API local, y comparé las respuestas con el contrato del enunciado. Todos los resultados del informe provienen de mis ejecuciones. Todos los resultados del informe provienen de ejecuciones reales.
