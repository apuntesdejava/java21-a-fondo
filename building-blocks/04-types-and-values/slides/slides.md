# Java 21 a Fondo

## Tipos y valores en Java

### Episodio 04

**El código a la izquierda. Aquí explicamos por qué.**

---

## ¿Compila?

### `int` → `short`

**El valor es 1. ¿Basta para asignarlo?**

<p class="fragment status-bad">NO COMPILA</p>

<p class="fragment minor">El tipo de la expresión es <code>int</code>, aunque el valor sea pequeño.</p>

<small>JLS 21 §5.2 · Ejemplo 01</small>

Note:
01-assignment-variable/AssignmentVariable.java

---

## Cambiamos una palabra: `final`

### Constante conocida en compilación

<p class="fragment status-good">SÍ COMPILA</p>

<p class="fragment">Una expresión constante de tipo <code>int</code>, representable en <code>short</code>, admite esta conversión de asignación.</p>

<small>JLS 21 §§5.2, 15.29 · Ejemplo 02</small>

Note:
02-assignment-constant/AssignmentConstant.java

---

## Tres preguntas diferentes

<div class="value-grid"><div>Valor</div><div>Tipo de la expresión</div><div>Tipo del destino</div></div>

<p class="fragment lead">¿Qué conversión autoriza Java <strong>en compilación</strong>?</p>

Note:
02-assignment-constant/AssignmentConstant.java

---

## Ocho tipos primitivos

<div class="type-grid"><div class="type-card"><strong>Integrales</strong><p><code>byte</code> · <code>short</code> · <code>int</code><br><code>long</code> · <code>char</code></p></div><div class="type-card"><strong>Flotantes</strong><p><code>float</code> · <code>double</code></p></div><div class="type-card"><strong>Lógico</strong><p><code>boolean</code></p></div></div>

<small>JLS 21 §4.2</small>

---

## Enteros con signo

| Tipo | Bits del valor | Rango |
| --- | ---: | --- |
| `byte` | 8 | −128 … 127 |
| `short` | 16 | −32 768 … 32 767 |
| `int` | 32 | −2³¹ … 2³¹−1 |
| `long` | 64 | −2⁶³ … 2⁶³−1 |

<small>El tamaño del valor no fija la memoria física de cada variable. JLS §4.2.1</small>

---

## ¿Por qué no usar siempre `long`?

<div class="concept-stack"><p>Rango y significado</p><p>Interoperabilidad y formatos</p><p>Legibilidad del modelo</p></div>

<p class="fragment lead">El tipo expresa una decisión de diseño, no solo un número de bits.</p>

---

## `long` no repara un overflow anterior

### Observa los dos cálculos del editor

<p class="fragment status-bad"><code>MAX_VALUE + 1</code> → −2147483648</p>

<p class="fragment status-good"><code>MAX_VALUE + 1L</code> → 2147483648</p>

<small>JLS 21 §§4.2.2, 5.6 · Ejemplo 03</small>

Note:
03-overflow-before-assignment/OverflowBeforeAssignment.java

---

## ¿Dónde sucede el overflow?

<div class="pipeline"><span><code>int + int</code></span><b>→</b><span>resultado <code>int</code></span><b>→</b><span><code>long</code></span></div>

<p class="fragment lead">La asignación ocurre <strong>después</strong> de la operación.</p>

<p class="fragment minor">El destino no puede recuperar información perdida.</p>

Note:
03-overflow-before-assignment/OverflowBeforeAssignment.java

---

## Cambia el literal, cambia la operación

<div class="pipeline"><span><code>int + long</code></span><b>→</b><span>operación <code>long</code></span></div>

<p class="fragment status-good">2147483648</p>

<small>También recuerda: `short + short` produce `int`.</small>

Note:
03-overflow-before-assignment/OverflowBeforeAssignment.java

---

## Literales: distintas escrituras

<div class="triple"><div><code>010</code><strong>8</strong><small>octal</small></div><div><code>0b1010</code><strong>10</strong><small>binario</small></div><div><code>0xA</code><strong>10</strong><small>hexadecimal</small></div></div>

<p class="fragment lead">¡El cero inicial de un entero puede indicar octal!</p>

<small>JLS 21 §3.10.1 · Ejemplo 04</small>

Note:
04-literal-notations/LiteralNotations.java

---

## Las reglas de escritura importan

<div class="compare"><div><span class="status-good"><code>1__000</code></span><p>Válido</p></div><div><span class="status-bad"><code>123_</code></span><p>NO COMPILA</p></div></div>

<p class="fragment">Y <code>1.0</code> tiene tipo <strong><code>double</code></strong> por defecto: `float f = 1.0;` <strong>NO COMPILA</strong>.</p>

<small>JLS 21 §§3.10.1–3.10.2 · Ejemplos 05 y 06</small>

Note:
05-literal-underscore-invalid/LiteralUnderscoreInvalid.java
06-float-literal-invalid/FloatLiteralInvalid.java

---

## `char`: integral, sin signo

<div class="metric">16 <span>bits</span></div>

**Rango: 0 … 65 535**

<p class="fragment"><code>'A'</code> representa 65; <code>'A' + 1</code> produce 66.</p>

<small>JLS 21 §4.2.1 · Ejemplo 07</small>

Note:
07-char-numeric/CharNumeric.java

---

## `char` no equivale a «símbolo visible»

### Una unidad de código UTF-16

**Un punto de código suplementario puede ocupar dos unidades.**

<p class="fragment lead">¿Cuánto devuelve <code>"😀".length()</code>?</p>

Note:
08-char-utf16/CharUtf16.java

---

## UTF-16: un punto de código

<div class="emoji-box"><strong>😀</strong><span>U+1F600</span></div>

<p class="fragment minor">Punto de código Unicode</p>

Note:
08-char-utf16/CharUtf16.java

---

## UTF-16: dos unidades

<div class="emoji-box"><strong>😀</strong><span>U+1F600</span></div>

<div class="utf-flow"><span class="fragment fade-in-then-semi-out">unidad alta<br><strong>D83D</strong></span><span class="fragment fade-in">unidad baja<br><strong>DE00</strong></span></div>

<p class="fragment lead"><code>length() == 2</code> · <code>codePointCount(...) == 1</code></p>

<small>Representación UTF-16, no dos caracteres visibles · Ejemplo 08</small>

Note:
08-char-utf16/CharUtf16.java

---

## `boolean` no es numérico

<div class="compare"><div><strong class="status-good">true</strong></div><div><strong class="status-good">false</strong></div></div>

<p class="fragment status-bad"><code>(boolean) 1</code> → NO COMPILA</p>

<p class="fragment minor">La representación interna de una JVM no permite conversiones numéricas en el lenguaje Java.</p>

<small>JLS 21 §4.2.5 · Ejemplo 09</small>

Note:
09-boolean-cast-invalid/BooleanCastInvalid.java

---

## `float` y `double`

| | `float` | `double` |
| --- | --- | --- |
| IEEE 754 | binary32 | binary64 |
| Significando | 24 bits | 53 bits |

**Rango ≠ precisión**

<small>JLS 21 §4.2.3</small>

---

## ¿Sumar 1 siempre cambia un `float`?

<div class="metric">2²⁴</div>

<p class="lead">En el editor: <code>16_777_216f</code></p>

<p class="fragment status-good"><code>f == f + 1f</code> → true</p>

Note:
10-float-precision/FloatPrecision.java

---

## Valores representables cerca de 2²⁴

<div class="float-track"><div class="float-line"></div><span class="float-dot first"></span><span class="float-dot last"></span><span class="float-label first">16 777 216</span><span class="float-label last">16 777 218</span></div>

<p class="minor">Valores <code>float</code> consecutivos en este intervalo.</p>

Note:
10-float-precision/FloatPrecision.java

---

## La suma ideal cae a mitad de camino

<div class="float-track"><div class="float-line"></div><span class="float-dot first"></span><span class="float-dot last"></span><span class="float-candidate fragment fade-in">16 777 217 ↓</span><span class="float-label first">16 777 216</span><span class="float-label last">16 777 218</span></div>

<p class="fragment lead">Ese valor entero no es representable como <code>float</code> aquí.</p>

Note:
10-float-precision/FloatPrecision.java

---

## Redondeo: empate al par

<div class="float-track"><div class="float-line"></div><span class="float-dot first target"></span><span class="float-dot last"></span><span class="float-moving fragment custom float-round">+1</span><span class="float-label first">16 777 216</span><span class="float-label last">16 777 218</span></div>

<p class="fragment status-good"><code>f == f + 1f</code> → true</p>

<small>No «ignora el uno»: aplica redondeo a un valor representable.</small>

Note:
10-float-precision/FloatPrecision.java

---

## ¿Y con `double`?

<div class="compare"><div><small>float</small><strong class="status-good">true</strong></div><div><small>double</small><strong class="status-bad">false</strong></div></div>

<p class="fragment minor">Aquí, <code>double</code> puede representar exactamente ambos enteros.</p>

<small>Ejemplo 10 · JLS 21 §4.2.3</small>

Note:
10-float-precision/FloatPrecision.java

---

## Los decimales tampoco son exactos siempre

<div class="metric">0.1 + 0.2</div>

<p class="fragment lead">0.30000000000000004</p>

<p class="fragment status-bad"><code>0.1 + 0.2 == 0.3</code> → false</p>

<small>Ejemplo 11 · Aproximación binaria y redondeo</small>

Note:
11-double-decimals/DoubleDecimals.java

---

## Copiar un primitivo

<div class="reference-diagram"><div class="ref-variable"><span>a</span><strong>7</strong></div><div class="ref-variable"><span>b</span><strong class="fragment">9</strong></div></div>

<p class="fragment lead">Cambiar <code>b</code> no cambia el valor de <code>a</code>.</p>

<small>Ejemplo 12</small>

Note:
12-copy-vs-alias/CopyVsAlias.java

---

## Copiar una referencia

<div class="reference-diagram"><div class="reference-names"><div><strong>a</strong> ────┐</div><div><strong>b</strong> ────┘</div></div><div class="ref-arrow">→</div><div class="ref-object">array <code>int[]</code><strong class="fragment custom cell-change">7 → 9</strong></div></div>

<p class="fragment lead">Dos variables; <strong>un solo array</strong>.</p>

<small>Modelo lógico, no mapa físico de memoria · JLS §4.3</small>

Note:
12-copy-vs-alias/CopyVsAlias.java

---

## ¿Qué copiamos al asignar?

<div class="compare"><div><small>Primitivo</small><strong>valor</strong></div><div><small>Referencia</small><strong>referencia</strong></div></div>

<p class="fragment lead">Copiar la referencia <strong>no copia el objeto</strong>.</p>

Note:
12-copy-vs-alias/CopyVsAlias.java

---

## `String` es un tipo de referencia

<div class="type-card central"><strong>String</strong><p>Clase, no noveno primitivo</p></div>

<p class="fragment minor">Un literal de texto no convierte a <code>String</code> en un tipo primitivo.</p>

<small>JLS 21 §4.3.3 · Ejemplo 13</small>

Note:
13-string-is-reference/StringIsReference.java

---

## Boxing y unboxing

<div class="boxing-flow"><span class="primitive-box"><code>int</code><strong>42</strong></span><span class="fragment fade-in arrow-word">boxing →</span><span class="wrapper-box fragment fade-in"><code>Integer</code><strong>42</strong></span></div>

<p class="fragment lead">El compilador puede invocar <code>Integer.valueOf</code>.</p>

<small>Ejemplo 14 · Inspección con <code>javap -c</code></small>

Note:
14-boxing-inspection/BoxingInspection.java

---

## Volvemos a `int`

<div class="boxing-flow"><span class="wrapper-box"><code>Integer</code><strong>42</strong></span><span class="fragment fade-in arrow-word">unboxing →</span><span class="primitive-box fragment fade-in"><code>int</code><strong>42</strong></span></div>

<p class="fragment lead"><code>intValue()</code> aparece en el bytecode.</p>

<small>JLS 21 §§5.1.7–5.1.8</small>

Note:
14-boxing-inspection/BoxingInspection.java

---

## Dos comparaciones con `null`

### Observa el código del editor

<div class="compare"><div><code>value == null</code><strong class="fragment status-good">true</strong></div><div><code>value == 0</code><strong class="fragment status-bad">NPE</strong></div></div>

<p class="fragment lead">El código **compila**. La segunda comparación falla en runtime.</p>

<small>Ejemplo 15</small>

Note:
15-null-unboxing/NullUnboxing.java

---

## El punto donde falla

<div class="boxing-flow"><span class="wrapper-box"><code>Integer</code><strong>null</strong></span><span class="fragment fade-in arrow-word">unboxing →</span><span class="fragment status-bad"><strong>NullPointerException</strong></span></div>

<p class="fragment minor">Comparar con <code>0</code> exige convertir la referencia a <code>int</code>.</p>

<small>JLS 21 §§5.1.8, 15.21</small>

Note:
15-null-unboxing/NullUnboxing.java

---

## OCP WATCH: tres preguntas

<div class="concept-stack"><p><strong>Compile-time:</strong> ¿compila?</p><p><strong>Runtime:</strong> ¿qué hace o qué excepción lanza?</p><p><strong>Práctica:</strong> ¿sería un diseño adecuado?</p></div>

**La legalidad del código y su calidad son cuestiones diferentes.**

---

## Lo que ya sabemos explicar

- El destino no redefine una operación previa.
- Un `char` almacena una unidad UTF-16.
- `boolean` no es numérico.
- `float` representa valores discretos.
- Copiar una referencia no copia un objeto.
- El unboxing puede fallar en runtime.

---

## Seguimos en Java 21 a Fondo

**Tipos y valores** nos preparan para:

### Declaraciones · Inicialización · Inferencia · Ámbito

**Próximo episodio: Variables en Java**

---

## Referencias y experimentos

- [JLS 21 — Tipos y valores](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html)
- [JLS 21 — Conversiones](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html)
- [JLS 21 — Literales](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10)
- [JVMS 21 — Tipos primitivos](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.3)
- [API Java SE 21](https://docs.oracle.com/en/java/javase/21/docs/api/index.html)

**El código reproducible está en `examples/` y `experiments/`.**
