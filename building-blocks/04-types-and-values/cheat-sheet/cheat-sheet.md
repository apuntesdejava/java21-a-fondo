# Episodio 04 — Hoja de consulta: tipos y valores en Java 21

**Java 21 a Fondo · Building Blocks · OCP Java SE 21**

Esta hoja resume **reglas y observaciones originales** del episodio. No reemplaza la explicación ni los experimentos. Para razonar cada caso: **¿compila? → si compila, ¿qué ocurre en runtime? → ¿es adecuado en un proyecto real?**

- [Experimentos reproducibles](../experiments/README.md)
- [Ejemplos Java 21](../examples/)
- [Presentación del episodio](../slides/slides.md)

## 1. Tipos primitivos: ocho, no nueve

| Tipo | Valores y alcance del lenguaje | Uso o advertencia |
| --- | --- | --- |
| `byte` | Entero con signo, 8 bits: −128 a 127 | Interoperabilidad con formatos de 8 bits; no es necesariamente la mejor elección para cualquier cuenta. |
| `short` | Entero con signo, 16 bits: −32 768 a 32 767 | Campos de 16 bits y formatos específicos. |
| `int` | Entero con signo, 32 bits: −2³¹ a 2³¹−1 | Tipo integral habitual; puede desbordarse. |
| `long` | Entero con signo, 64 bits: −2⁶³ a 2⁶³−1 | Valores que requieren mayor rango; sufijo `L` en literales cuando corresponda. |
| `char` | Integral **sin signo**, 16 bits: 0 a 65 535 | Una **unidad de código UTF-16**, no necesariamente un punto de código completo. |
| `float` | Punto flotante IEEE 754 **binary32**, significando de 24 bits de precisión | Aproximaciones; sufijo `f`/`F` para literales de tipo `float`. |
| `double` | Punto flotante IEEE 754 **binary64**, significando de 53 bits de precisión | Tipo predeterminado de literales decimales de punto flotante; no garantiza exactitud decimal. |
| `boolean` | Solo `true` y `false` | No admite conversiones numéricas; la JLS no fija un tamaño físico universal por variable. |

**No confundir** bits del valor definido por el lenguaje con los bytes que ocupa siempre una variable local, campo u objeto en cualquier implementación de JVM. Los wrappers son objetos y no tienen el mismo modelo de almacenamiento que un valor primitivo aislado.

**`String` es una clase**, es decir, un tipo de referencia; no es un noveno primitivo.

Referencias: [JLS §4.2](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2), [JLS §4.3.3](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.3.3).

## 2. Tipo de expresión, valor y asignación no son lo mismo

```java
int value = 1;
short small = value;       // NO COMPILA
```

Una variable `int` no se estrecha automáticamente a `short` por contener casualmente el valor `1`.

```java
final int value = 1;
short small = value;       // COMPILA
```

Este segundo caso permite la conversión de estrechamiento en el contexto de asignación porque `value` es una **variable constante** cuyo valor es representable en `short`. **`final` por sí solo no autoriza cualquier conversión**: importan la expresión constante, el tipo y el rango.

Una conversión explícita puede compilar y, aun así, **perder información**. No confundir «se permite escribir el cast» con «el resultado conserva el valor original».

| Pregunta | Qué comprobar |
| --- | --- |
| **Compile-time** | Tipo de la expresión; reglas de conversión; si aplica una expresión constante representable. |
| **Runtime** | Resultado después de operar y convertir; posible pérdida de información. |
| **Práctica** | Rango del dominio y legibilidad; no añadir casts solo para silenciar errores. |

Referencias: [JLS §5.2](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.2), [JLS §15.29](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.29). Ejemplos: [01](../examples/01-assignment-variable/) y [02](../examples/02-assignment-constant/).

## 3. La operación ocurre antes de la asignación

```java
long a = Integer.MAX_VALUE + 1;
long b = Integer.MAX_VALUE + 1L;
```

| Expresión | Tipo de la suma | Resultado |
| --- | --- | --- |
| `Integer.MAX_VALUE + 1` | `int` | `-2147483648` por overflow de `int` |
| `Integer.MAX_VALUE + 1L` | `long` | `2147483648` |

El destino `long` de `a` **no repara** una operación que ya se evaluó como `int`.

Además, la promoción numérica hace que expresiones como `short + short` tengan tipo `int`.

Referencias: [JLS §4.2.2](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.2), [JLS §5.6](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.6). [Experimento 03](../examples/03-overflow-before-assignment/).

## 4. Literales: la escritura tiene reglas

| Literal o declaración | Significado / compilación |
| --- | --- |
| `010` | Octal: **8**. |
| `0b1010` | Binario: **10**. |
| `0xA` | Hexadecimal: **10**. |
| `1__000` | **Válido**: 1000. |
| `123_` | **NO COMPILA**: underscore al final. |
| `1.0` | Literal de tipo **`double`**. |
| `float f = 1.0;` | **NO COMPILA**: no hay conversión implícita general de `double` a `float` aquí. |
| `float f = 1.0f;` | **COMPILA**. |

En el OCP, identifica primero **base, sufijo, separadores y tipo del literal**, antes de calcular la salida. No asumas que todas las ubicaciones de `_` son válidas.

Referencia: [JLS §3.10](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10). Ejemplos [04](../examples/04-literal-notations/), [05](../examples/05-literal-underscore-invalid/) y [06](../examples/06-float-literal-invalid/).

## 5. `char`, Unicode y UTF-16

```java
char c = 'A';
System.out.println((int) c); // 65
System.out.println(c + 1);   // 66
```

`char` es un integral de 16 bits sin signo y participa en operaciones numéricas. Pero **un `char` almacena una unidad de código UTF-16**, no necesariamente un carácter visible completo.

Ejemplo con el punto de código **U+1F600** (😀):

| Concepto | Resultado |
| --- | --- |
| Punto de código Unicode | `U+1F600` |
| Unidades UTF-16 | `D83D` y `DE00` |
| `"😀".length()` | **2** (cuenta unidades UTF-16) |
| `"😀".codePointCount(0, "😀".length())` | **1** |

**Punto de código**, **unidad de código** y **grafema visible** son conceptos distintos. No confundas el número de elementos que cuenta `String.length()` con el número de símbolos que percibe una persona.

Referencias: [JLS §3.1](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.1), [API `String.length()`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html#length()), [API `String.codePointCount()`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html#codePointCount(int,int)). Ejemplos [07](../examples/07-char-numeric/) y [08](../examples/08-char-utf16/).

## 6. `boolean`: ni cero ni uno

```java
boolean enabled = true;
boolean wrong = (boolean) 1; // NO COMPILA
```

En Java `boolean` no es un entero y no se convierte numéricamente mediante cast. Que el bytecode de una JVM utilice algunas instrucciones de tipo `int` para operaciones booleanas no cambia el sistema de tipos de Java.

Referencias: [JLS §4.2.5](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.5), [JVMS §2.3.4](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.3.4). [Ejemplo 09](../examples/09-boolean-cast-invalid/).

## 7. Punto flotante: rango y precisión son cosas diferentes

```java
float f = 16_777_216f;
double d = 16_777_216d;

System.out.println(f == f + 1f); // true
System.out.println(d == d + 1d); // false
```

En la zona de **2²⁴**, los valores `float` representables consecutivos son `16_777_216` y `16_777_218`; `16_777_217` queda en el punto medio y la suma se redondea a `16_777_216` mediante empate al par. `double` todavía puede representar exactamente ambos enteros.

```java
System.out.println(0.1 + 0.2);        // 0.30000000000000004
System.out.println(0.1 + 0.2 == 0.3); // false
```

No todos los valores decimales son exactos en binario. `double` aporta más precisión que `float`, pero **no precisión infinita**. Para exactitud decimal con reglas controladas (por ejemplo, ciertos cálculos monetarios) puede corresponder estudiar `BigDecimal`, no usar automáticamente `double`.

**Atención a los nombres de constantes:** `Float.MIN_VALUE` y `Double.MIN_VALUE` representan el **menor valor positivo no nulo** de sus tipos, no el límite negativo.

Referencias: [JLS §4.2.3](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.3), [API Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html), [API Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html). Ejemplos [10](../examples/10-float-precision/) y [11](../examples/11-double-decimals/).

## 8. Copia de valores y referencias

**Primitivos:** una asignación copia el valor; cambiar la nueva variable no modifica la original.

**Referencias:** una asignación copia el **valor de referencia**; dos variables pueden referirse al **mismo objeto**. Alterar ese objeto mediante una referencia permite observar el cambio desde la otra.

```java
int[] a = {7};
int[] b = a;
b[0] = 9;
System.out.println(a[0]); // 9
```

Estos ejemplos expresan **relaciones lógicas**, no un esquema obligatorio de stack/heap o distribución física.

Y recuerda: `String` es una **clase**. La sintaxis `"hola"` no lo convierte en un primitivo.

Referencias: [JLS §4.3](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.3), [JLS §4.3.3](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.3.3). Ejemplos [12](../examples/12-copy-vs-alias/) y [13](../examples/13-string-is-reference/).

## 9. Wrappers, boxing y unboxing

| Primitivo | Wrapper |
| --- | --- |
| `boolean` | `Boolean` |
| `byte` | `Byte` |
| `short` | `Short` |
| `char` | `Character` |
| `int` | `Integer` |
| `long` | `Long` |
| `float` | `Float` |
| `double` | `Double` |

```java
int n = 42;
Integer box = n; // boxing
int copy = box;  // unboxing
```

En el ejemplo compilado con Java 21, `javap -c` muestra llamadas a **`Integer.valueOf`** y **`intValue`**. No significa que cada boxing tenga que crear un objeto nuevo; no deduzcas identidad ni disposición de memoria a partir de la sintaxis.

**El caso `null`:**

```java
Integer value = null;
System.out.println(value == null); // true
System.out.println(value == 0);    // NullPointerException en runtime
```

La primera comparación enfrenta referencias; la segunda requiere unboxing para comparar con `int` y falla al intentar extraer el valor de `null`. **Compila y falla en ejecución**: no confundas excepción con error de compilación. El ejemplo público captura la excepción para mostrar su nombre.

También **NO COMPILA** una asignación directa de `Integer` a `Long`: las conversiones entre wrappers no son libres.

Referencias: [JLS §5.1.7](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.1.7), [JLS §5.1.8](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.1.8), [JLS §15.21](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.21). Ejemplos [14](../examples/14-boxing-inspection/), [15](../examples/15-null-unboxing/) y [16](../examples/16-wrapper-assignment-invalid/).

## 10. Repaso rápido OCP / práctica profesional

| Situación | Compile-time | Runtime / práctica |
| --- | --- | --- |
| Variable `int` a `short` sin cast | **NO COMPILA** | La magnitud actual no cambia el tipo estático. |
| `final int` constante representable a `short` | **COMPILA** | Excepción específica para constantes. |
| Overflow `int` asignado a `long` | **COMPILA** | El overflow ya ocurrió. |
| `boolean` desde `int` mediante cast | **NO COMPILA** | No son tipos numéricamente convertibles. |
| `"😀".length()` | **COMPILA** | Devuelve 2 unidades UTF-16. |
| `f == f + 1f` cerca de 2²⁴ | **COMPILA** | Puede devolver `true` por redondeo. |
| Comparar un `Integer null` con cero | **COMPILA** | Lanza `NullPointerException` por unboxing. |
| Copiar referencia a array y alterar elemento | **COMPILA** | Ambas referencias observan el mismo array. |

**Método de examen:** 1) ¿Compila? 2) Si compila, ¿qué imprime o qué excepción ocurre? 3) ¿Qué regla lo explica?

**Método profesional:** además, evalúa rango, precisión, claridad del código, interoperabilidad y comportamiento ante `null`. **Una trampa OCP no es una recomendación de estilo.**

---

**Referencia general:** [Java Language Specification 21](https://docs.oracle.com/javase/specs/jls/se21/html/index.html) · [Java SE 21 API](https://docs.oracle.com/en/java/javase/21/docs/api/index.html) · [Java Virtual Machine Specification 21](https://docs.oracle.com/javase/specs/jvms/se21/html/index.html).
