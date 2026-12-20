# Hallazgos registrados en GitHub Issues

Sitio: SauceDemo (https://www.saucedemo.com) · Navegador: Chrome [versión] · Sistema operativo: Windows [versión]

> Antes de crear cada issue, reproduce el hallazgo y toma la captura. Si algo no se reproduce, no lo registres: usa una de las alternativas del final.

## Índice

| ID | Tipo | Título | Caso | Severidad | Prioridad | Enlace | Evidencia |
|---|---|---|---|---|---|---|---|
| HAL-01 | Defecto | Con problem_user todas las fichas del catálogo muestran la misma imagen | MAN-05 (variante) | Media | Media | [https://github.com/Vanessa140295/proyecto-qa-saucedemo/issues/1] | evidencias/HAL-01.png |
| HAL-02 | Defecto | Con problem_user el ordenamiento por precio no cambia el orden de los productos | MAN-05 (variante) | Media | Alta | [https://github.com/Vanessa140295/proyecto-qa-saucedemo/issues/2] | evidencias/HAL-02.png |
| HAL-03 | Defecto | Con problem_user el campo Last Name no conserva lo escrito y la compra no se puede completar | MAN-10 (variante) | Alta | Alta | [https://github.com/Vanessa140295/proyecto-qa-saucedemo/issues/3] | evidencias/HAL-03.png |
| HAL-04 | Riesgo | El código postal acepta cualquier valor de un carácter, sin validar el formato | MAN-09 | No aplica | Media | [https://github.com/Vanessa140295/proyecto-qa-saucedemo/issues/4] | evidencias/HAL-04.png |
| HAL-05 | Mejora | El carrito no permite cambiar la cantidad de un producto | MAN-07 | No aplica | Baja | [https://github.com/Vanessa140295/proyecto-qa-saucedemo/issues/5] | evidencias/HAL-05.png |

Etiquetas en GitHub: `bug` para defectos, `riesgo` para riesgos y `enhancement` para mejoras. Además, una etiqueta de prioridad: `prioridad: alta`, `prioridad: media` o `prioridad: baja`.

---

## Textos para copiar en cada issue

### HAL-01 · [Defecto] Con problem_user todas las fichas del catálogo muestran la misma imagen

**Caso relacionado:** MAN-05, ejecutado con el usuario problem_user
**Entorno:** https://www.saucedemo.com · Chrome [versión] · Windows [versión] · [fecha y hora]

**Pasos**
1. Iniciar sesión con problem_user / secret_sauce.
2. Revisar las imágenes de los 6 productos del catálogo.

**Comportamiento observado:** todos los productos muestran la misma imagen, que no corresponde a ninguno de ellos.
**Comportamiento esperado:** cada producto muestra su propia imagen, como ocurre con standard_user.¿

**Severidad: Media.** La compra se puede hacer, pero el usuario no puede reconocer visualmente lo que compra.
**Prioridad: Media.** Afecta a todo el catálogo, pero no bloquea la compra.
**Evidencia:** captura HAL-01.png (adjuntar)

---

### HAL-02 · [Defecto] Con problem_user el ordenamiento por precio no cambia el orden de los productos

**Caso relacionado:** MAN-05, ejecutado con el usuario problem_user
**Entorno:** https://www.saucedemo.com · Chrome [versión] · Windows [versión] · [fecha y hora]

**Pasos**
1. Iniciar sesión con problem_user / secret_sauce.
2. En el selector de orden, elegir «Price (low to high)».
3. Revisar los precios de arriba abajo.

**Comportamiento observado:** los productos conservan el orden inicial y los precios no quedan de menor a mayor.
**Comportamiento esperado:** los precios quedan en orden ascendente ($7.99 primero y $49.99 al final), como con standard_user en MAN-05.

**Severidad: Media.** La función de ordenar no cumple su propósito, aunque el usuario puede buscar a mano.
**Prioridad: Alta.** Es una función visible del catálogo y el fallo se reproduce siempre.
**Evidencia:** captura HAL-02.png (adjuntar)

---

### HAL-03 · [Defecto] Con problem_user el campo Last Name no conserva lo escrito y la compra no se puede completar

**Caso relacionado:** MAN-10, ejecutado con el usuario problem_user
**Entorno:** https://www.saucedemo.com · Chrome [versión] · Windows [versión] · [fecha y hora]

**Pasos**
1. Iniciar sesión con problem_user / secret_sauce.
2. Agregar Sauce Labs Backpack al carrito, abrir el carrito y pulsar Checkout.
3. Escribir «Laura» en First Name y «Prueba» en Last Name.
4. Escribir 110111 en Zip/Postal Code y pulsar Continue.

**Comportamiento observado:** [describe exactamente lo que ves; por ejemplo, el texto de Last Name aparece en First Name o Last Name queda vacío, y sale «Error: Last Name is required»].
**Comportamiento esperado:** cada campo conserva lo que se escribe y la compra avanza al resumen.

**Severidad: Alta.** Impide terminar la compra, que es el flujo principal del sitio.
**Prioridad: Alta.** Bloquea la compra para todos los usuarios afectados y no hay forma de evitarlo.
**Evidencia:** captura HAL-03.png (adjuntar)

---

### HAL-04 · [Riesgo] El código postal acepta cualquier valor de un carácter, sin validar el formato

**Caso relacionado:** MAN-09
**Entorno:** https://www.saucedemo.com · Chrome [versión] · Windows [versión] · [fecha y hora]

**Pasos**
1. Iniciar sesión con standard_user / secret_sauce y agregar un producto.
2. En Checkout, escribir A, B y «x» (una letra) en el código postal.
3. Pulsar Continue.

**Comportamiento observado:** la compra avanza al resumen con un código postal de una sola letra.
**Comportamiento propuesto:** validar el formato del código postal (solo dígitos y longitud esperada) antes de continuar.

**Impacto:** en una tienda real, una dirección inválida puede hacer que el pedido no se entregue.
**Prioridad: Media.** No rompe el flujo, pero puede generar pedidos con datos de envío inservibles.
**Evidencia:** captura HAL-04.png (adjuntar)

---

### HAL-05 · [Mejora] El carrito no permite cambiar la cantidad de un producto

**Caso relacionado:** MAN-07
**Entorno:** https://www.saucedemo.com · Chrome [versión] · Windows [versión] · [fecha y hora]

**Pasos**
1. Iniciar sesión con standard_user / secret_sauce.
2. Agregar Sauce Labs Backpack y abrir el carrito.
3. Intentar cambiar la cantidad (QTY).

**Comportamiento observado:** la cantidad es fija en 1 y no se puede editar. Para comprar dos unidades no hay ninguna opción.
**Comportamiento propuesto:** permitir aumentar o disminuir la cantidad desde el carrito y recalcular el total.

**Impacto:** usabilidad; el usuario no puede comprar varias unidades del mismo producto.
**Prioridad: Baja.** No hay error, solo una función que falta.
**Evidencia:** captura HAL-05.png (adjuntar)

---

## Alternativas si algún hallazgo no se reproduce

- **Riesgo de rendimiento:** con performance_glitch_user, el inicio de sesión tarda varios segundos. Mide el tiempo con un cronómetro o en las DevTools (pestaña Network) y regístralo.
- **Defecto:** con problem_user, el botón «Add to cart» de algunos productos no responde o «Remove» no los quita. Revisa cuáles y anótalos.
- **Defecto:** con problem_user, al hacer clic en el nombre de un producto se abre la ficha de otro producto.
