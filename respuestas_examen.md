# Respuestas de examen universitario

1. ¿Cuál es la diferencia entre un bucle for y un bucle while en programación? ¿Cuándo usarías uno sobre el otro?
Un bucle `for` recorre una secuencia conocida de elementos o un rango de iteraciones definido, mientras que un bucle `while` se ejecuta mientras se cumpla una condición y el número de iteraciones no necesariamente está definido de antemano. Usaría `for` cuando conozco cuántas veces iterar o cuando quiero recorrer una colección; usaría `while` cuando la repetición depende de una condición que puede cambiar dinámicamente.

2. Explica el concepto de recursión. Da un ejemplo de un problema que se pueda resolver recursivamente.
La recursión es una técnica en la que una función se llama a sí misma para resolver subproblemas más pequeños hasta llegar a un caso base. Un ejemplo clásico es el cálculo del factorial de un número, donde `factorial(n) = n * factorial(n-1)` y el caso base es `factorial(0) = 1`.

3. ¿Qué son las estructuras de datos? Nombra y describe brevemente tres estructuras de datos comunes.
Las estructuras de datos son formas organizadas de almacenar y gestionar información para facilitar operaciones eficientes. Tres ejemplos comunes son:
- Lista (array/lista): colección ordenada de elementos accesibles por índice.
- Pila (stack): estructura LIFO (último en entrar, primero en salir), usada en llamadas de funciones y deshacer operaciones.
- Cola (queue): estructura FIFO (primero en entrar, primero en salir), usada en colas de tareas o procesamiento.

4. Describe qué es la programación orientada a objetos (POO). Nombra y explica brevemente cuatro principios fundamentales de la POO.
La POO es un paradigma que modela el software como objetos que combinan datos y comportamiento. Cuatro principios fundamentales son:
- Encapsulación: agrupar datos y métodos en una clase, ocultando detalles internos.
- Abstracción: exponer solo lo esencial del objeto y ocultar complejidad.
- Herencia: reutilizar y extender funcionalidades de una clase base en clases derivadas.
- Polimorfismo: permitir que diferentes clases respondan de manera distinta al mismo mensaje o interfaz.

5. ¿Qué es un algoritmo de ordenamiento? Describe brevemente cómo funciona el algoritmo de ordenamiento "Bubble Sort".
Un algoritmo de ordenamiento organiza elementos según un criterio (por ejemplo, ascendente). Bubble Sort compara elementos adyacentes e intercambia los que están desordenados, repitiendo pasadas hasta que no haya intercambios. En cada pasada, los elementos más grandes “burbujearán” hacia el final de la lista.

6. Escribe una función en Python que tome una lista de números y devuelva la suma de todos los números pares en la lista.
```python
def suma_pares(numeros):
    return sum(numero for numero in numeros if numero % 2 == 0)
```

7. ¿Qué son las pruebas unitarias (unit tests)? ¿Por qué son importantes?
Las pruebas unitarias son pruebas automatizadas que verifican el comportamiento de unidades pequeñas de código (funciones o métodos). Son importantes porque detectan errores temprano, facilitan el refactor y aseguran que los cambios no rompan funcionalidades existentes.
