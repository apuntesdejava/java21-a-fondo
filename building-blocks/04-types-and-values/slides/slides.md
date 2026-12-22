# Java 21 a Fondo

## Tipos y valores en Java

### Episodio 04

**¿Qué significa que un valor tenga un tipo?**

---

## Una pregunta aparentemente sencilla

~~~java
int value = 1;
short small = value;
~~~

<p class="fragment"><strong>¿Compila?</strong></p>

---

## NO COMPILA

~~~java
int value = 1;
short small = value; // NO COMPILA
~~~

**La expresión tiene tipo `int`.**

El valor observado no habilita cualquier conversión.

<small>JLS 5.2 — Assignment Contexts</small>

---

## Cambiemos una pieza

~~~java
final int value = 1;
short small = value;
~~~

<p class="fragment"><strong>SÍ COMPILA:</strong> expresión constante representable en <code>short</code>.</p>

<small>JLS 5.2; 15.29</small>

---

## Nuestra idea central

**Valor** ≠ **tipo de expresión** ≠ **tipo de destino**

<p class="fragment">Antes de ejecutar: <strong>¿qué conversión permite Java?</strong></p>

---

## Ocho tipos primitivos

| Familia | Tipos |
| --- | --- |
| Integrales | `byte`, `short`, `int`, `long`, `char` |
| Flotantes | `float`, `double` |
| Lógico | `boolean` |

**El tipo es una decisión sobre valores y operaciones.**

<small>JLS 4.2</small>

---

## Enteros con signo

| Tipo | Bits del valor | Rango |
| --- | ---: | --- |
| `byte` | 8 | −128 … 127 |
| `short` | 16 | −32 768 … 32 767 |
| `int` | 32 | −2³¹ … 2³¹−1 |
| `long` | 64 | −2⁶³ … 2⁶³−1 |

**Ancho del valor ≠ memoria física universal de una variable.**

<small>JLS 4.2.1</small>

---

## ¿Por qué no usar siempre `long`?

- Rango necesario.
- Formato de datos e interoperabilidad.
- Semántica y legibilidad.
- Volumen de elementos, cuando corresponda.

**Elegimos por el problema, no solo por los bits.**

---

## ¿Salvará `long` este cálculo?

~~~java
long a = Integer.MAX_VALUE + 1;
long b = Integer.MAX_VALUE + 1L;
~~~

<p class="fragment"><strong>¿Tendrán el mismo valor?</strong></p>

---

## El tipo de la operación importa

~~~text
Integer.MAX_VALUE + 1
        int    + int
            ↓
       overflow int
            ↓
        -2147483648
            ↓
        asignación a long
~~~

**Resultado de `a`: −2147483648**

---

## Una diferencia: el sufijo `L`

~~~text
Integer.MAX_VALUE + 1L
        int    + long
            ↓
        operación long
            ↓
         2147483648
~~~

**Resultado de `b`: 2147483648**

<small>JLS 4.2.2; 5.6</small>

---

## El literal también tiene reglas

~~~java
System.out.println(010);    // 8
System.out.println(0b1010); // 10
System.out.println(0xA);    // 10
~~~

**Cero inicial: octal, no decimal.**

<small>JLS 3.10.1</small>

---

## ¿Dónde puede ir `_`?

~~~java
int a = 1__000; // COMPILA
int b = 123_;   // NO COMPILA
~~~

Y **`1.0` es `double` por defecto**:

~~~java
float f = 1.0; // NO COMPILA
~~~

<small>JLS 3.10.1; 3.10.2</small>

---

## `char` también es integral

~~~java
char c = 'A';

System.out.println((int)c); // 65
System.out.println(c + 1);  // 66
~~~

**16 bits sin signo** · 0 … 65 535

<small>JLS 4.2.1</small>

---

## Pero una letra visible no siempre es un `char`

`char` = **una unidad UTF-16**

Un punto de código Unicode suplementario necesita **dos unidades UTF-16**.

**Pregunta:** ¿cuánto mide `"😀"` con `String.length()`?

---

## Un emoji, dos unidades

**Punto de código: U+1F600**

<table class="fragment"><thead><tr><th>Primera unidad UTF-16</th><th>Segunda unidad UTF-16</th></tr></thead><tbody><tr><td><strong>D83D</strong></td><td><strong>DE00</strong></td></tr></tbody></table>

<div class="fragment"><p><code>String.length() == 2</code></p><p><code>codePointCount(0, length()) == 1</code></p></div>

<small>JLS 3.1 · API String</small>

---

## `boolean` no es un número

~~~java
boolean enabled = true;

boolean other = (boolean) 1; // NO COMPILA
~~~

**Solo `true` o `false`.**

<p class="fragment">Que la JVM use instrucciones de tipo <code>int</code> no habilita conversiones numéricas en Java.</p>

<small>JLS 4.2.5 · JVMS 2.3.4</small>

---

## `float` y `double`

| Tipo | Formato | Precisión del significando |
| --- | --- | --- |
| `float` | binary32 | 24 bits |
| `double` | binary64 | 53 bits |

**Rango y precisión son propiedades diferentes.**

<small>JLS 4.2.3</small>

---

## ¿Sumar uno siempre cambia un valor?

~~~java
float f = 16_777_216f;

System.out.println(f == f + 1f);
~~~

<p class="fragment"><strong>true</strong></p>

¿Por qué?

---

## Valores representables: `float`

Alrededor de 2²⁴:

~~~text
16 777 216         16 777 218
     ●──────────────────●
             ↑
        16 777 217
   no representable en float
~~~

<p class="fragment"><strong>Sumar 1f al primer valor redondea al mismo valor.</strong></p>

<small>Esquema de valores discretos; no es una escala de memoria.</small>

---

## Con `double` cambia el resultado

~~~java
float  f = 16_777_216f;
double d = 16_777_216d;

System.out.println(f == f + 1f); // true
System.out.println(d == d + 1d); // false
~~~

**Más precisión ≠ precisión infinita.**

---

## ¿Y `0.1 + 0.2`?

~~~java
System.out.println(0.1 + 0.2);

System.out.println(0.1 + 0.2 == 0.3);
~~~

<pre class="fragment"><code>0.30000000000000004
false</code></pre>

**Aproximación binaria y redondeo.**

---

## Valores primitivos: copiamos el valor

~~~java
int a = 7;
int b = a;
b = 9;

System.out.println(a); // 7
~~~

**La reasignación de `b` no cambia `a`.**

---

## Referencias: también copiamos un valor

~~~java
int[] a = {7};
int[] b = a;

b[0] = 9;
System.out.println(a[0]); // 9
~~~

**El valor copiado es una referencia, no el objeto.**

---

## Dos variables, un mismo array

~~~text
    variable a ─────┐
                    ▼
                [ int[] ]
                    ▲
    variable b ─────┘

          elemento[0] = 9
~~~

<p class="fragment"><strong>Es un modelo lógico, no un mapa físico de memoria.</strong></p>

<small>JLS 4.3</small>

---

## `String` NO es primitivo

~~~java
String text = "hola";
Object object = text;

System.out.println(object instanceof String);
// true
~~~

**Un literal de texto no convierte a `String` en primitivo.**

<small>JLS 4.3.3</small>

---

## De `int` a `Integer` y de regreso

~~~java
int n = 42;
Integer box = n;
int copy = box;
~~~

**boxing** · **unboxing**

<p class="fragment"><code>javap -c</code> permite observar <code>Integer.valueOf</code> y <code>intValue</code> en el bytecode generado.</p>

---

## El camino del unboxing

~~~text
int 42 ── boxing ──► Integer(42)
                           │
                       unboxing
                           ▼
                         int 42
~~~

<p class="fragment"><strong>Automático no significa que siempre pueda completarse.</strong></p>

<small>JLS 5.1.7; 5.1.8</small>

---

## ¿Qué ocurre con `null`?

~~~java
Integer value = null;

System.out.println(value == null);
System.out.println(value == 0);
~~~

**Dos preguntas:**

1. ¿Compila?
2. ¿Qué sucede al ejecutarlo?

---

## El resultado depende de la operación

~~~text
value == null
   │
   └─ comparación de referencias → true

value == 0
   │
   └─ requiere unboxing
                 │
                 └─ null → NullPointerException
~~~

**Compila; la segunda línea falla en runtime.**

<small>JLS 5.1.8; 15.21</small>

---

## OCP WATCH: tres preguntas

1. **¿Compila?** Tipos, conversiones, constantes.
2. **¿Qué pasa en runtime?** Valores, redondeo, excepciones.
3. **¿Qué elegirías profesionalmente?** Rango, precisión, semántica.

**Legalidad y diseño son preguntas distintas.**

---

## Lo que ya podemos razonar

- El destino no determina el tipo de toda operación.
- Un `char` es una unidad UTF-16.
- `boolean` no admite casts numéricos.
- Los flotantes representan valores discretos.
- Copiar una referencia no copia un objeto.
- El unboxing puede fallar en runtime.

---

## Seguimos en Java 21 a Fondo

**Tipos y valores** son la base para entender:

**declaración → inicialización → inferencia → ámbito → ciclo de vida**

### Próximo episodio: Variables en Java

---

## Referencias principales

- [JLS 21 — Tipos y valores](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html)
- [JLS 21 — Conversiones](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html)
- [JLS 21 — Literales](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10)
- [JVMS 21 — Tipos primitivos](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.3)
- [API Java SE 21](https://docs.oracle.com/en/java/javase/21/docs/api/index.html)

**Los experimentos completos están en el repositorio del episodio.**
