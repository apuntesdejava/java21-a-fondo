# Experimentos del episodio 04

Requisitos: **JDK 21**. Compila y ejecuta **cada directorio por separado**. Antes de probarlo, responde: ¿compila? Si compila, ¿qué imprime o qué excepción ocurre?

```bash
cd ../examples/02-assignment-constant
javac AssignmentConstant.java
java AssignmentConstant
```

Los directorios que contienen `.expect-no-compile` **deben fallar en javac**; nunca ejecutes `java` sobre el fallo.

| Caso | Resultado |
| --- | --- |
| `01-assignment-variable` | NO COMPILA (intencional) |
| `02-assignment-constant` | COMPILA |
| `03-overflow-before-assignment` | COMPILA |
| `04-literal-notations` | COMPILA |
| `05-literal-underscore-invalid` | NO COMPILA (intencional) |
| `06-float-literal-invalid` | NO COMPILA (intencional) |
| `07-char-numeric` | COMPILA |
| `08-char-utf16` | COMPILA |
| `09-boolean-cast-invalid` | NO COMPILA (intencional) |
| `10-float-precision` | COMPILA |
| `11-double-decimals` | COMPILA |
| `12-copy-vs-alias` | COMPILA |
| `13-string-is-reference` | COMPILA |
| `14-boxing-inspection` | COMPILA |
| `15-null-unboxing` | COMPILA |
| `16-wrapper-assignment-invalid` | NO COMPILA (intencional) |

## Lo que deberías observar

- Asignación: `AssignmentVariable` no compila, `AssignmentConstant` imprime `1`; importa si la expresión es constante y representable.
- Enteros: `OverflowBeforeAssignment` imprime `-2147483648` y `2147483648`, porque el tipo de la operación se determina antes de asignarla.
- Literales: `LiteralNotations` imprime `8, 10, 10, 1000` (una línea por valor). Los casos con underscore final y `float f = 1.0;` no compilan.
- `CharNumeric` imprime `65` y `66`. `CharUtf16` imprime `2`, `1`, `D83D DE00`: dos unidades UTF-16 para un punto de código suplementario.
- `BooleanCastInvalid`: no se convierte `int` a `boolean` mediante cast.
- `FloatPrecision`: `true`, `false`. `DoubleDecimals`: `0.30000000000000004`, `false`.
- `CopyVsAlias`: `7`, `9`; copiar una referencia no duplica el array. `StringIsReference`: `true`.
- `BoxingInspection`: `42`. Investiga con `javap -c BoxingInspection` las llamadas a `Integer.valueOf` e `intValue`. `NullUnboxing`: `true`, `NullPointerException`. `WrapperAssignmentInvalid`: no compila.

Referencias: [JLS §4](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html) · [JLS §5](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html) · [JLS §3.10](https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10). Los diagnósticos exactos pueden variar según el compilador.
