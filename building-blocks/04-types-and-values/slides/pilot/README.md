# Presentación del episodio 04 — Visor 40/60

La **fuente canónica de las diapositivas** es [`../slides.md`](../slides.md). Este directorio contiene el visor reveal.js y la hoja CSS que adaptan ese Markdown al **60 % derecho** de una grabación Full HD. El servidor local no convierte ni exporta el Markdown a PPTX/PDF.

## Ejecutar en PowerShell

Desde la raíz del **repositorio público**, en esta rama:

```powershell
cd building-blocks/04-types-and-values/slides/pilot
npm install
npm start
```

- **http://127.0.0.1:4173/** — **vista de ensayo 40/60**; izquierda = ejemplo `FloatPrecision.java` **estático**, derecha = todas las slides desde `../slides.md`. Botones Anterior/Siguiente.
- **http://127.0.0.1:4173/presentation.html** — **solo teoría**, fuente aconsejada para componer con gVim real mediante OBS.
- **http://127.0.0.1:4173/theory.html** — conserva el **prototipo original de animación `float`** para comparar.

El código ilustrativo **NO cambia al avanzar las slides**. Esta vista es una prueba de geometría y legibilidad. La grabación real debe reemplazar la columna izquierda por captura independiente de gVim y terminal. No confundir el mock con un IDE/terminal operativo.

Si PowerShell bloquea `npm.ps1`, usar `npm.cmd install` y `npm.cmd start`. Para detener el servidor, Ctrl+C. Si el puerto está ocupado, establecer `$env:PORT = "4174"` antes de ejecutar npm start.

## Contenido de la presentación

Las slides se han reescrito para evitar duplicar todo el código mostrado a la izquierda. Conservan la secuencia conceptual del episodio 04, con preguntas de compilación, rangos de primitivos, literales, UTF-16, boolean, precisión flotante, referencias, String y boxing/unboxing. Incluyen visualizaciones progresivas de:

- UTF-16: un punto de código Unicode, dos unidades de código.
- Precisión `float`: valores representables y redondeo cerca de 2²⁴.
- Alias de un array: dos referencias, un solo objeto.
- Boxing, unboxing y la excepción por `null`.

Los cambios progresivos combinan **fragmentos reveal.js y transiciones CSS**. **No sustituirlos por Mermaid sin verificar su renderización**. La secuencia aislada anterior de `float` (en `theory.html`) sigue mostrando el prototipo Auto-Animate y permanece disponible.

## Verificación que debe realizarse antes de grabar

1. Comprobar que las slides se separan correctamente y **no aparece `---` como texto**.
2. Comprobar que se renderizan las tablas y todos los fragmentos, no etiquetas HTML literales.
3. Verificar que las animaciones de `float`, UTF-16, referencia y unboxing se comprenden en el panel de 1152 × 1080.
4. Revisar posibles desbordamientos, especialmente tabla de rangos, flujo de referencias, fragmentos y referencia final.
5. Comprobar lectura en pantalla pequeña y en una reproducción de vídeo comprimida.
6. En OBS, verificar que las dos capturas siguen visibles al cambiar foco y que gVim/terminal se leen a 768 px de anchura.

**La revisión estática del repositorio no sustituye la inspección visual en navegador.** Si algo se ve mal, corregir primero la fuente versionada.

## Contenido público y rigores técnicos

- Todos los ejemplos compilables y no compilables viven en `../../examples/`.
- Normas de Java 21: [JLS](https://docs.oracle.com/javase/specs/jls/se21/html/index.html), [JVMS](https://docs.oracle.com/javase/specs/jvms/se21/html/index.html).
- No se ha modificado el guion del Studio ni se han generado derivados.
