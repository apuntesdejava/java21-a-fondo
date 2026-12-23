# Episodio 04 — Cuestionario OCP: tipos y valores en Java 21

**Java 21 a Fondo · Práctica original de razonamiento técnico**

Este cuestionario complementa los [ejemplos](../examples/), los [experimentos](../experiments/README.md), la [presentación](../slides/slides.md) y la [hoja de consulta](../cheat-sheet/cheat-sheet.md). No reproduce preguntas de Oracle ni del libro de estudio.

**Instrucciones:** utiliza Java 21. Salvo indicación contraria, considera que los fragmentos aparecen dentro de un método válido, con las variables necesarias declaradas en el propio fragmento. Los bloques independientes **no** comparten variables. Una pregunta marcada **«Elige dos»** tiene exactamente dos respuestas correctas; las demás tienen una. Primero decide **si compila**, luego qué sucede en **runtime**, y solo entonces selecciona una opción. Las respuestas explicadas se encuentran **al final**.

---

## Preguntas

### 1. El valor cabe, ¿pero compila?

~~~java
int number = 3;
short smaller = number;
System.out.println(smaller);
~~~

¿Cuál es la respuesta correcta?

- **A.** Imprime \`3\`.
- **B.** No compila porque la conversión implícita de una variable \`int\` a \`short\` no está permitida aquí.
- **C.** Lanza \`ClassCastException\` al ejecutarse.
- **D.** Imprime \`0\` debido al estrechamiento.

### 2. Constantes y rango — Elige dos

¿Cuáles de las siguientes asignaciones **compilan**? Considera cada opción como un fragmento independiente.

- **A.** \`final int x = 127; byte y = x;\`
- **B.** \`final int x = 128; byte y = x;\`
- **C.** \`int x = 127; byte y = x;\`
- **D.** \`final int x = 32_000; short y = x;\`
- **E.** \`final long x = 12L; byte y = x;\`

### 3. La promoción llega antes

~~~java
short left = 10;
short right = 20;
short result = left + right;
System.out.println(result);
~~~

¿Qué ocurre?

- **A.** Imprime \`30\`.
- **B.** Imprime \`0\`.
- **C.** No compila porque \`left + right\` tiene tipo \`int\`.
- **D.** Lanza \`ArithmeticException\`.

### 4. ¿Puede \`long\` salvar el resultado?

~~~java
long first = Integer.MAX_VALUE + 1;
long second = Integer.MAX_VALUE + 1L;
System.out.println(first + " / " + second);
~~~

¿Qué imprime?

- **A.** \`2147483648 / 2147483648\`
- **B.** \`-2147483648 / 2147483648\`
- **C.** \`-2147483648 / -2147483648\`
- **D.** No compila.

### 5. Un literal que parece decimal

~~~java
System.out.println(010 + 0b10 + 0xA);
~~~

¿Qué imprime?

- **A.** \`22\`.
- **B.** \`20\`.
- **C.** \`12\`.
- **D.** No compila.

### 6. Separadores numéricos — Elige dos

¿Cuáles de estos **literales enteros** son válidos en una declaración \`int\`?

- **A.** \`1__000\`
- **B.** \`_1000\`
- **C.** \`1000_\`
- **D.** \`0b10_10\`
- **E.** \`0x_FF\`

### 7. Un decimal sin sufijo

~~~java
float rate = 1.0;
System.out.println(rate);
~~~

¿Qué ocurre?

- **A.** Imprime \`1.0\` porque el valor cabe exactamente en \`float\`.
- **B.** No compila porque el literal \`1.0\` es de tipo \`double\`.
- **C.** Imprime \`1\` porque \`float\` elimina la fracción.
- **D.** Compila, pero lanza \`ClassCastException\`.

### 8. \`char\` participa en operaciones numéricas

~~~java
char letter = 'A';
System.out.println(letter + 2);
~~~

¿Qué imprime?

- **A.** \`C\`.
- **B.** \`A2\`.
- **C.** \`67\`.
- **D.** No compila.

### 9. Un punto de código suplementario

~~~java
String face = "\uD83D\uDE00";
System.out.println(face.length());
System.out.println(face.codePointCount(0, face.length()));
~~~

¿Qué aparece en las dos líneas?

- **A.** \`1\` y \`1\`.
- **B.** \`2\` y \`2\`.
- **C.** \`1\` y \`2\`.
- **D.** \`2\` y \`1\`.

### 10. ¿Y si hacemos un cast a \`boolean\`?

~~~java
boolean active = (boolean) 1;
System.out.println(active);
~~~

¿Cuál es el resultado?

- **A.** \`true\`.
- **B.** \`false\`.
- **C.** No compila.
- **D.** Lanza \`IllegalArgumentException\`.

### 11. Un \`float\` muy concreto

~~~java
float f = 16_777_216f;
double d = 16_777_216d;
System.out.println(f == f + 1f);
System.out.println(d == d + 1d);
~~~

¿Qué imprime?

- **A.** \`false\` y \`false\`.
- **B.** \`true\` y \`true\`.
- **C.** \`true\` y \`false\`.
- **D.** \`false\` y \`true\`.

### 12. Tres literales \`double\`

~~~java
System.out.println(0.1 + 0.2 == 0.3);
~~~

¿Qué imprime con Java 21?

- **A.** \`true\`, porque Java usa decimales exactos.
- **B.** \`false\`, debido a aproximaciones binarias y redondeo.
- **C.** No compila porque comparar \`double\` con \`==\` está prohibido.
- **D.** Lanza \`ArithmeticException\`.

### 13. ¿Qué se copia: el array o la referencia?

~~~java
int[] original = {4};
int[] alias = original;
alias[0] = 9;
System.out.println(original[0]);
~~~

¿Qué imprime?

- **A.** \`4\`, porque la asignación copia el array.
- **B.** \`0\`, porque el nuevo array se inicializa con cero.
- **C.** No compila.
- **D.** \`9\`, porque ambas variables hacen referencia al mismo array.

### 14. Un literal de texto no es un primitivo

~~~java
String message = "hola";
Object object = message;
System.out.println(object instanceof String);
~~~

¿Qué imprime?

- **A.** \`true\`.
- **B.** \`false\`.
- **C.** No compila porque \`String\` es un primitivo.
- **D.** Lanza \`ClassCastException\`.

### 15. Comparar un wrapper nulo

~~~java
Integer value = null;
System.out.println(value == null);
System.out.println(value == 0);
~~~

¿Qué sucede?

- **A.** Imprime \`true\` y \`false\`.
- **B.** No compila: \`Integer\` nunca puede ser \`null\`.
- **C.** Imprime \`true\` y luego lanza \`NullPointerException\`.
- **D.** Imprime \`false\` y luego \`false\`.

### 16. Entre wrappers no hay magia

~~~java
Integer small = 12;
Long big = small;
System.out.println(big);
~~~

¿Qué ocurre?

- **A.** Imprime \`12\`.
- **B.** Imprime \`12L\`.
- **C.** Compila pero lanza \`ClassCastException\`.
- **D.** No compila: no existe esa conversión de asignación directa de \`Integer\` a \`Long\`.

---

## Soluciones razonadas

**No consultes esta sección hasta haber respondido las dieciséis preguntas.** La explicación distingue la regla del lenguaje de lo que observaríamos ejecutando un programa válido.

| Pregunta | Respuesta | Dimensión principal |
| ---: | :---: | --- |
| 1 | **B** | Compile-time: conversión de asignación |
| 2 | **A y D** | Compile-time: constante y representabilidad |
| 3 | **C** | Compile-time: promoción numérica |
| 4 | **B** | Runtime: overflow antes de la asignación |
| 5 | **B** | Literales: bases numéricas |
| 6 | **A y D** | Compile-time: separadores léxicos |
| 7 | **B** | Compile-time: tipo predeterminado del literal |
| 8 | **C** | Runtime: promoción de \`char\` a \`int\` |
| 9 | **D** | Runtime: unidades UTF-16 frente a puntos de código |
| 10 | **C** | Compile-time: \`boolean\` no numérico |
| 11 | **C** | Runtime: precisión de \`float\`/\`double\` |
| 12 | **B** | Runtime: aproximación de \`double\` |
| 13 | **D** | Runtime: copia de referencia |
| 14 | **A** | Tipos: \`String\` es referencia |
| 15 | **C** | Runtime: unboxing de \`null\` |
| 16 | **D** | Compile-time: wrappers incompatibles |

### 1. B — Una variable \`int\` no es una constante de compilación

Aunque \`3\` cabría en \`short\`, la expresión \`number\` tiene tipo \`int\` y no es una expresión constante admisible en este contexto. El error ocurre al **compilar**, no se lanza ninguna excepción. [JLS §5.2](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.2). [Experimento relacionado](../examples/01-assignment-variable/).

### 2. A y D — Importan el tipo y el rango

\`final int x = 127\` constituye una variable constante representable en \`byte\`. \`final int x = 32_000\` es representable en \`short\`. En B, \`128\` excede el rango de \`byte\`; C no usa una variable constante; E usa \`long\`, que no participa en esta excepción de estrechamiento de expresiones constantes hacia \`byte\`. **No basta poner \`final\`.** [JLS §§5.2, 15.29](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.2).

### 3. C — \`short + short\` se promueve a \`int\`

La promoción numérica de los operandos produce una expresión \`int\`. No existe una conversión de asignación implícita general de ese resultado a \`short\`. No confundas el valor matemático 30 con el **tipo de expresión**. [JLS §5.6](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.6).

### 4. B — El tipo del destino llega tarde

La primera suma opera como \`int\` y desborda antes de convertirse a \`long\`. El sufijo \`L\` de la segunda expresión provoca que la suma opere como \`long\`. [JLS §§4.2.2, 5.6](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.2). [Experimento](../examples/03-overflow-before-assignment/).

### 5. B — \`010\` no es diez decimal

\`010\` equivale a 8, \`0b10\` a 2 y \`0xA\` a 10. La suma es **20**. [JLS §3.10.1](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10.1). [Experimento](../examples/04-literal-notations/).

### 6. A y D — Los underscores separan cifras, no reemplazan cifras

En literales enteros pueden aparecer varios underscores entre dígitos, como \`1__000\`; y uno en medio de dígitos binarios, como \`0b10_10\`. No pueden aparecer al principio o al final ni inmediatamente después de \`0x\` en el caso mostrado. [JLS §3.10.1](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10.1).

### 7. B — \`1.0\` es \`double\`

Un literal decimal de punto flotante sin sufijo \`f\`/\`F\` tiene tipo \`double\`. La asignación directa a \`float\` no compila en este caso. No es un fallo de runtime. [JLS §3.10.2](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10.2). [Experimento](../examples/06-float-literal-invalid/).

### 8. C — La suma es numérica

\`'A'\` tiene el valor numérico 65. En \`letter + 2\`, el \`char\` se promociona y la suma produce el \`int\` **67**; no el carácter \`C\`. [JLS §§4.2.1, 5.6](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1). [Experimento](../examples/07-char-numeric/).

### 9. D — Dos unidades, un punto de código

La cadena contiene la pareja UTF-16 \`D83D DE00\`: \`length()\` cuenta **2** unidades de código, mientras \`codePointCount\` devuelve **1** punto de código. Se usan escapes Java para hacer explícitas ambas unidades. [JLS §3.1](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.1) y [API String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html). [Experimento](../examples/08-char-utf16/).

### 10. C — \`boolean\` no admite casts numéricos

\`boolean\` no es equivalente a los enteros cero y uno. El cast mostrado no es válido y falla en **compile-time**. [JLS §4.2.5](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.5). [Experimento](../examples/09-boolean-cast-invalid/).

### 11. C — Los enteros consecutivos dejan de estar garantizados para \`float\`

Cerca de \`2²⁴\`, \`float\` no representa \`16_777_217\`: la operación \`+ 1f\` redondea hacia \`16_777_216\` en este empate. Por eso la primera comparación es \`true\`. \`double\` aún representa el valor consecutivo exactamente y produce \`false\`. [JLS §4.2.3](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.3). [Experimento](../examples/10-float-precision/).

### 12. B — La suma binaria no coincide exactamente con el otro literal

En Java 21, \`0.1 + 0.2\` no tiene la misma representación \`double\` que \`0.3\`; la igualdad es \`false\`. Es legal comparar con \`==\`, aunque a menudo sea mala elección para expresar igualdad matemática aproximada. [JLS §4.2.3](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.3). [Experimento](../examples/11-double-decimals/).

### 13. D — Se copia un valor de referencia, no el contenido del objeto

\`alias\` y \`original\` refieren al mismo array. Cambiar su elemento mediante cualquiera de las referencias modifica el mismo objeto; se imprime **9**. [JLS §4.3](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.3). [Experimento](../examples/12-copy-vs-alias/).

### 14. A — \`String\` es una clase

\`message\` referencia un objeto \`String\`, que también puede tratarse como \`Object\`. El test \`instanceof String\` es \`true\`. La sintaxis de literal de cadena no lo transforma en un tipo primitivo. [JLS §4.3.3](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.3.3). [Experimento](../examples/13-string-is-reference/).

### 15. C — Unboxing de \`null\` ocurre en runtime

\`value == null\` es comparación de referencias y produce \`true\`. \`value == 0\` exige convertir el \`Integer\` a \`int\` para comparar numéricamente; el unboxing de \`null\` lanza **\`NullPointerException\`**. El fragmento de la pregunta no captura la excepción: la segunda llamada no imprime un booleano. [JLS §§5.1.8, 15.21](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.1.8). [Experimento](../examples/15-null-unboxing/).

### 16. D — No existe conversión directa entre esos wrappers

Que \`Integer\` y \`Long\` sean wrappers de primitivos numéricos no significa que Java permita cualquier conversión de asignación entre ellos. \`Long big = small;\` no compila. [JLS §5.2](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.2). [Experimento](../examples/16-wrapper-assignment-invalid/).

---

## Cómo continuar el estudio

Si has fallado una pregunta, vuelve a la regla correspondiente de la [hoja de consulta](../cheat-sheet/cheat-sheet.md), **predice el resultado antes de ejecutar** y compruébalo con un ejemplo de Java 21. Separa tres categorías en tus apuntes: **NO COMPILA**, **COMPILA Y EJECUTA** y **COMPILA PERO FALLA EN RUNTIME**.

**Referencias normativas principales:** [JLS 21](https://docs.oracle.com/javase/specs/jls/se21/html/index.html) · [Java SE 21 API](https://docs.oracle.com/en/java/javase/21/docs/api/index.html).