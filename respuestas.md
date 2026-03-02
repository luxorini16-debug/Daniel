1. Diferencia entre `for` y `while`:
   - `for` se usa cuando se conoce la cantidad de iteraciones o se recorre una colección.
   - `while` se usa cuando la cantidad de iteraciones depende de una condición que se evalúa en cada ciclo.
   Se prefiere `for` para iteraciones controladas y `while` para ciclos condicionales.

2. Recursión:
   Es una técnica donde una función se llama a sí misma para resolver un problema dividiéndolo en subproblemas más pequeños. Ejemplo: cálculo del factorial de un número (`n! = n * (n-1)!`).

3. Estructuras de datos:
   Son formas de organizar y almacenar datos para acceder y modificarlos eficientemente. Ejemplos comunes:
   - Lista (Array): colección ordenada de elementos.
   - Pila (Stack): estructura LIFO (último en entrar, primero en salir).
   - Cola (Queue): estructura FIFO (primero en entrar, primero en salir).

4. Programación orientada a objetos (POO):
   Paradigma que modela el software con objetos que combinan datos y comportamiento. Principios fundamentales:
   - Encapsulamiento: ocultar los detalles internos y exponer una interfaz.
   - Abstracción: representar solo los aspectos esenciales.
   - Herencia: crear nuevas clases basadas en clases existentes.
   - Polimorfismo: permitir que distintas clases respondan a la misma interfaz.

5. Algoritmo de ordenamiento y Bubble Sort:
   Un algoritmo de ordenamiento organiza elementos según un criterio (ascendente/descendente). Bubble Sort compara pares adyacentes y los intercambia si están en el orden incorrecto, repitiendo el proceso hasta que no haya intercambios.

6. Función en Python (suma de pares):
   ```python
   def suma_pares(numeros):
       return sum(n for n in numeros if n % 2 == 0)
   ```

7. Pruebas unitarias:
   Son tests que verifican el comportamiento de unidades pequeñas de código (funciones o métodos). Son importantes porque detectan errores temprano, facilitan refactorizaciones y mejoran la calidad del software.
