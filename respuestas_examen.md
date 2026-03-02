# Respuestas al Examen Universitario de Programación

## 1. Diferencia entre bucle for y bucle while

**Bucle for:**
- Se utiliza cuando se conoce de antemano el número de iteraciones
- Tiene una estructura definida: inicialización, condición y actualización
- Ideal para iterar sobre colecciones (arrays, listas, rangos)

**Bucle while:**
- Se utiliza cuando el número de iteraciones no se conoce de antemano
- Continúa ejecutándose mientras una condición sea verdadera
- Ideal para bucles que dependen de eventos o condiciones dinámicas

**Cuándo usar cada uno:**
- **For**: Recorrer elementos de una lista, repetir una acción N veces conocidas
- **While**: Esperar input del usuario, procesar datos hasta una condición específica, bucles de servidor

```python
# Ejemplo for
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

# Ejemplo while
contador = 0
while contador < 5:
    print(contador)
    contador += 1
```

---

## 2. Concepto de Recursión

La **recursión** es una técnica de programación donde una función se llama a sí misma para resolver un problema dividiéndolo en subproblemas más pequeños del mismo tipo.

**Componentes esenciales:**
1. **Caso base**: Condición que detiene la recursión
2. **Caso recursivo**: La función se llama a sí misma con un problema más pequeño

**Ejemplo - Cálculo del Factorial:**

```python
def factorial(n):
    # Caso base
    if n == 0 or n == 1:
        return 1
    # Caso recursivo
    else:
        return n * factorial(n - 1)

# factorial(5) = 5 * 4 * 3 * 2 * 1 = 120
print(factorial(5))  # Output: 120
```

**Otros problemas resolubles recursivamente:**
- Secuencia de Fibonacci
- Torres de Hanoi
- Recorrido de árboles
- Búsqueda en directorios

---

## 3. Estructuras de Datos

Las **estructuras de datos** son formas de organizar y almacenar datos en la memoria de manera que puedan ser utilizados eficientemente.

### Tres estructuras comunes:

**1. Array (Arreglo/Lista):**
- Colección ordenada de elementos del mismo tipo
- Acceso directo mediante índices (O(1))
- Tamaño fijo (en algunos lenguajes) o dinámico
- Ejemplo: `[1, 2, 3, 4, 5]`

**2. Pila (Stack):**
- Estructura LIFO (Last In, First Out)
- Operaciones principales: push (agregar) y pop (extraer)
- Uso: gestión de llamadas a funciones, deshacer/rehacer, navegación
- Ejemplo: historial de navegador

**3. Cola (Queue):**
- Estructura FIFO (First In, First Out)
- Operaciones principales: enqueue (agregar al final) y dequeue (extraer del inicio)
- Uso: procesamiento de tareas, sistemas de impresión, BFS en grafos
- Ejemplo: fila de atención al cliente

---

## 4. Programación Orientada a Objetos (POO)

La **POO** es un paradigma de programación basado en el concepto de "objetos", que son instancias de clases que encapsulan datos (atributos) y comportamientos (métodos).

### Cuatro principios fundamentales:

**1. Encapsulamiento:**
- Ocultar los detalles internos de implementación
- Proteger datos mediante modificadores de acceso (public, private, protected)
- Exponer solo interfaces necesarias
- Ejemplo: atributos privados accedidos mediante getters/setters

**2. Abstracción:**
- Mostrar solo la información esencial y ocultar detalles complejos
- Simplificar la complejidad mediante interfaces y clases abstractas
- Permite trabajar con conceptos de alto nivel
- Ejemplo: conducir un auto sin conocer cómo funciona el motor

**3. Herencia:**
- Mecanismo para crear nuevas clases basadas en clases existentes
- Reutilización de código y creación de jerarquías
- Relación "es un" (is-a)
- Ejemplo: Perro hereda de Animal

**4. Polimorfismo:**
- Capacidad de objetos de diferentes clases de responder al mismo mensaje
- Permite tratar objetos de diferentes tipos de manera uniforme
- Implementado mediante sobrecarga y sobrescritura de métodos
- Ejemplo: método `hacer_sonido()` implementado diferente en Perro y Gato

```python
class Animal:
    def hacer_sonido(self):
        pass

class Perro(Animal):
    def hacer_sonido(self):
        return "Guau!"

class Gato(Animal):
    def hacer_sonido(self):
        return "Miau!"

# Polimorfismo
animales = [Perro(), Gato()]
for animal in animales:
    print(animal.hacer_sonido())
```

---

## 5. Algoritmo de Ordenamiento - Bubble Sort

Un **algoritmo de ordenamiento** es un procedimiento para reorganizar elementos de una colección en un orden específico (ascendente o descendente).

### Bubble Sort (Ordenamiento de Burbuja):

**Funcionamiento:**
1. Compara pares de elementos adyacentes
2. Si están en el orden incorrecto, los intercambia
3. Repite el proceso recorriendo la lista múltiples veces
4. En cada pasada, el elemento más grande "burbujea" hacia el final
5. Continúa hasta que no se necesiten más intercambios

**Características:**
- Complejidad temporal: O(n²) en el peor y caso promedio
- Complejidad temporal: O(n) en el mejor caso (lista ya ordenada)
- Estable: mantiene el orden relativo de elementos iguales
- Simple pero ineficiente para listas grandes

**Implementación en Python:**

```python
def bubble_sort(lista):
    n = len(lista)
    for i in range(n):
        # Flag para optimización
        intercambio = False
        # Últimos i elementos ya están ordenados
        for j in range(0, n - i - 1):
            # Comparar elementos adyacentes
            if lista[j] > lista[j + 1]:
                # Intercambiar si están en orden incorrecto
                lista[j], lista[j + 1] = lista[j + 1], lista[j]
                intercambio = True
        # Si no hubo intercambios, la lista está ordenada
        if not intercambio:
            break
    return lista

# Ejemplo
numeros = [64, 34, 25, 12, 22, 11, 90]
print(bubble_sort(numeros))  # [11, 12, 22, 25, 34, 64, 90]
```

---

## 6. Función Python - Suma de Números Pares

```python
def suma_numeros_pares(lista):
    """
    Toma una lista de números y devuelve la suma de todos los números pares.

    Args:
        lista: Lista de números (int o float)

    Returns:
        La suma de todos los números pares en la lista
    """
    suma = 0
    for numero in lista:
        if numero % 2 == 0:  # Verificar si el número es par
            suma += numero
    return suma

# Ejemplos de uso
numeros1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
print(suma_numeros_pares(numeros1))  # Output: 30 (2+4+6+8+10)

numeros2 = [10, 15, 20, 25, 30]
print(suma_numeros_pares(numeros2))  # Output: 60 (10+20+30)

numeros3 = [1, 3, 5, 7]
print(suma_numeros_pares(numeros3))  # Output: 0 (no hay pares)

# Versión alternativa usando comprensión de listas
def suma_numeros_pares_v2(lista):
    return sum(numero for numero in lista if numero % 2 == 0)

print(suma_numeros_pares_v2(numeros1))  # Output: 30

# Versión usando filter
def suma_numeros_pares_v3(lista):
    return sum(filter(lambda x: x % 2 == 0, lista))

print(suma_numeros_pares_v3(numeros1))  # Output: 30
```

---

## 7. Pruebas Unitarias (Unit Tests)

Las **pruebas unitarias** son pruebas automatizadas que verifican el funcionamiento correcto de unidades individuales de código (generalmente funciones o métodos) de forma aislada.

### Características:
- Prueban una sola funcionalidad específica
- Son independientes unas de otras
- Se ejecutan de forma automática
- Proporcionan retroalimentación rápida

### ¿Por qué son importantes?

**1. Detección temprana de errores:**
- Identifican bugs antes de que lleguen a producción
- Reducen costos de corrección

**2. Facilitan el mantenimiento:**
- Permiten refactorizar código con confianza
- Documentan el comportamiento esperado

**3. Mejoran el diseño:**
- Fuerzan a escribir código modular y desacoplado
- Promueven buenas prácticas

**4. Regresión:**
- Aseguran que cambios nuevos no rompan funcionalidad existente
- Actúan como red de seguridad

**5. Confianza:**
- Permiten hacer cambios sin miedo
- Facilitan la integración continua

**Ejemplo con pytest:**

```python
# archivo: calculadora.py
def suma_numeros_pares(lista):
    return sum(numero for numero in lista if numero % 2 == 0)

# archivo: test_calculadora.py
import pytest
from calculadora import suma_numeros_pares

def test_suma_numeros_pares_lista_mixta():
    assert suma_numeros_pares([1, 2, 3, 4, 5, 6]) == 12

def test_suma_numeros_pares_solo_impares():
    assert suma_numeros_pares([1, 3, 5, 7]) == 0

def test_suma_numeros_pares_lista_vacia():
    assert suma_numeros_pares([]) == 0

def test_suma_numeros_pares_solo_pares():
    assert suma_numeros_pares([2, 4, 6, 8]) == 20

def test_suma_numeros_pares_negativos():
    assert suma_numeros_pares([-2, -1, 0, 1, 2]) == 0
```

**Mejores prácticas:**
- Seguir el patrón AAA: Arrange (preparar), Act (actuar), Assert (verificar)
- Un test debe probar una sola cosa
- Los tests deben ser rápidos
- Los tests deben ser determinísticos (mismo input = mismo output)
- Usar nombres descriptivos para los tests
