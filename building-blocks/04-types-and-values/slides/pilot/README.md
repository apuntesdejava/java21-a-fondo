# Piloto de presentación 40/60 — Episodio 04

Este directorio contiene una **prueba técnica ejecutable** de composición y movimiento con reveal.js. **No sustituye** la fuente canónica del episodio: [`../slides.md`](../slides.md). Tampoco contiene la configuración definitiva de OBS.

## Objetivo

Comprobar con el ejemplo Java verificado `FloatPrecision.java` que pueden coexistir:
- 40 % de área de código/terminal a la izquierda;
- 60 % para la presentación y una animación real a la derecha;
- avance manual sin alternar toda la pantalla.

En la vista piloto el código **es una reproducción de lectura**, no gVim real. Cuando se componga en OBS, cada área se obtendrá de su ventana real.

## Requisitos

Node.js y npm locales (sin derechos de administrador). El visor utiliza `reveal.js@6.0.2` como dependencia del proyecto. El servidor utiliza el módulo HTTP nativo de Node; no instala servicios ni requiere Docker. Se necesita acceso al registro npm **solo para la primera instalación**.

> La serie Java usa JDK 21. Este piloto visual no compila Java; reproduce la salida ya verificada del ejemplo público.

## Ejecución en PowerShell

Desde la **raíz del repositorio público** en la rama de este PR:

```powershell
cd building-blocks/04-types-and-values/slides/pilot
npm install
npm start
```

Abrir **http://127.0.0.1:4173/** para ver la composición 40/60. Los botones **Anterior** y **Siguiente** controlan el reveal.js de la derecha. Para ver únicamente la zona de teoría, abrir **http://127.0.0.1:4173/theory.html**.

Si PowerShell bloquea `npm.ps1`, ejecutar `npm.cmd install` y `npm.cmd start`. Si el puerto 4173 ya está ocupado, establecer un puerto alternativo en esa sesión (ej. `$env:PORT = "4174"`) antes de iniciar.

Pulsar **Ctrl+C** en la terminal para detener el servidor.

## Qué observar

1. El panel izquierdo mantiene la misma posición mientras avanza reveal.js.
2. En el lado derecho aparecen primero los valores `16_777_216` y `16_777_218`.
3. Se añade `16_777_217`, que no es representable en ese intervalo como valor `float`.
4. El marcador se mueve al valor `16_777_216` y se explica el **empate al par**.
5. La comparación `float` imprime `true`; `double` imprime `false`.

La secuencia utiliza **Auto-Animate**, no solo fragmentos que aparecen y desaparecen. Está controlada por el usuario y no depende del tiempo de la locución.

## Límites explícitos

- El piloto usa un diseño de referencia **1920 × 1080**. Probar maximizado o con una ventana de esas dimensiones y después comprobar legibilidad en OBS.
- El código está representado como texto estático para probar composición. Sustituirlo por gVim y terminal reales requiere configurar sus capturas en OBS.
- Esta prueba **no valida visualmente** por sí sola las 34 diapositivas ni sus fragmentos; `slides.md` permanece sin cambios.
- Tampoco prueba el efecto de la compresión de vídeo, resolución de móvil, controles del navegador o el cambio de foco durante una grabación real.
- El piloto es HTML/CSS versionado para comprobación; una vez aprobado el lenguaje visual, adaptar el episodio dentro de la fuente canónica `slides.md`.

**Referencia normativa:** [JLS 21 §4.2.3](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.3).
