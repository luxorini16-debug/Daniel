# Daniel
blackbox ai projetcs

## Respuestas

1) Diferencia entre `for` y `while`
- Un bucle `for` se usa cuando conoces de antemano la cantidad de iteraciones o estás recorriendo una colección.
- Un bucle `while` se usa cuando la condición de término es dinámica y no sabes cuántas iteraciones habrá.

2) Recursión
- La recursión es una técnica donde una función se llama a sí misma para resolver un problema dividiéndolo en subproblemas más pequeños.
- Ejemplo: cálculo del factorial de un número, donde `factorial(n) = n * factorial(n-1)` con caso base `factorial(0) = 1`.

3) Estructuras de datos
- Son formas organizadas de almacenar y gestionar datos para facilitar su acceso y modificación.
- Ejemplos comunes:
  - Lista/Arreglo: colección ordenada de elementos por índice.
  - Pila (Stack): estructura LIFO (último en entrar, primero en salir).
  - Cola (Queue): estructura FIFO (primero en entrar, primero en salir).

4) Programación orientada a objetos (POO)
- Es un paradigma que organiza el código en objetos que combinan datos (atributos) y comportamiento (métodos).
- Principios fundamentales:
  - Encapsulamiento: oculta detalles internos y expone una interfaz clara.
  - Abstracción: modela lo esencial y omite detalles innecesarios.
  - Herencia: permite crear clases nuevas a partir de clases existentes.
  - Polimorfismo: un mismo método puede comportarse de forma distinta según el objeto.

5) Algoritmo de ordenamiento y Bubble Sort
- Un algoritmo de ordenamiento organiza elementos según un criterio (por ejemplo, ascendente).
- Bubble Sort compara elementos adyacentes e intercambia si están en el orden incorrecto; repite pasadas hasta que no hay intercambios.

6) Función en Python: suma de números pares
```python
def suma_pares(numeros):
    return sum(n for n in numeros if n % 2 == 0)
```

7) Pruebas unitarias (unit tests)
- Son pruebas que verifican el funcionamiento de unidades pequeñas de código (funciones o métodos) de forma aislada.
- Son importantes porque detectan errores temprano, facilitan cambios seguros y documentan el comportamiento esperado.
