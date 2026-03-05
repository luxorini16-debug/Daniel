# Respuestas a Preguntas de Programación

## 1. ¿Cuál es la diferencia entre un bucle for y un bucle while en programación? ¿Cuándo usarías uno sobre el otro?

### Diferencias principales:

**Bucle FOR:**
- Se utiliza cuando se conoce **de antemano** el número de iteraciones
- Tiene una estructura compacta con inicialización, condición e incremento en una sola línea
- Ideal para recorrer colecciones (arrays, listas, rangos)

```python
# Ejemplo en Python
for i in range(10):
    print(i)
```

**Bucle WHILE:**
- Se utiliza cuando el número de iteraciones **no se conoce** de antemano
- Continúa ejecutándose mientras la condición sea verdadera
- Ideal para esperar eventos o condiciones dinámicas

```python
# Ejemplo en Python
contador = 0
while contador < 10:
    print(contador)
    contador += 1
```

### ¿Cuándo usar cada uno?

- **FOR**: Cuando iteras sobre una secuencia conocida (arrays, rangos numéricos, colecciones)
- **WHILE**: Cuando la condición de parada depende de factores dinámicos (entrada del usuario, estado del programa, eventos externos)

---

## 2. Explica el concepto de recursión. Da un ejemplo de un problema que se pueda resolver recursivamente.

### Concepto de Recursión:

La **recursión** es una técnica de programación donde una función se llama a sí misma para resolver un problema dividiéndolo en subproblemas más pequeños del mismo tipo. Cada llamada recursiva trabaja con una versión más simple del problema hasta alcanzar un **caso base** que detiene la recursión.

### Componentes esenciales:
1. **Caso base**: Condición que termina la recursión
2. **Caso recursivo**: La función se llama a sí misma con parámetros modificados

### Ejemplo: Factorial de un número

El factorial de un número n (n!) es el producto de todos los números enteros positivos desde 1 hasta n.
- 5! = 5 × 4 × 3 × 2 × 1 = 120
- 0! = 1 (caso base)

```python
def factorial(n):
    # Caso base
    if n == 0 or n == 1:
        return 1
    # Caso recursivo
    else:
        return n * factorial(n - 1)

# Ejemplo de uso
print(factorial(5))  # Output: 120
```

**Cómo funciona:**
```
factorial(5) = 5 * factorial(4)
             = 5 * (4 * factorial(3))
             = 5 * (4 * (3 * factorial(2)))
             = 5 * (4 * (3 * (2 * factorial(1))))
             = 5 * (4 * (3 * (2 * 1)))
             = 120
```

### Otros ejemplos comunes:
- Fibonacci
- Recorrido de árboles
- Torres de Hanoi
- Búsqueda binaria

---

## 3. ¿Qué son las estructuras de datos? Nombra y describe brevemente tres estructuras de datos comunes.

### ¿Qué son las estructuras de datos?

Las **estructuras de datos** son formas organizadas de almacenar y gestionar datos en la memoria de una computadora para facilitar el acceso y la modificación eficiente. La elección de la estructura de datos adecuada puede mejorar significativamente el rendimiento de un programa.

### Tres estructuras de datos comunes:

#### 1. **Array (Arreglo/Lista)**
- **Descripción**: Colección ordenada de elementos del mismo tipo, almacenados en posiciones de memoria contiguas
- **Acceso**: O(1) por índice
- **Ventajas**: Acceso rápido por índice, eficiente en memoria
- **Desventajas**: Tamaño fijo (en algunos lenguajes), inserción/eliminación lenta en medio del array

```python
# Ejemplo
numeros = [1, 2, 3, 4, 5]
print(numeros[2])  # Output: 3
```

#### 2. **Pila (Stack)**
- **Descripción**: Estructura LIFO (Last In, First Out - último en entrar, primero en salir)
- **Operaciones principales**: push (agregar), pop (eliminar)
- **Uso común**: Gestión de llamadas de funciones, deshacer/rehacer, navegación de páginas web
- **Ejemplo visual**: Como una pila de platos, solo puedes agregar o quitar del tope

```python
# Ejemplo usando lista de Python
pila = []
pila.append(1)  # push
pila.append(2)
pila.append(3)
elemento = pila.pop()  # pop: devuelve 3
```

#### 3. **Diccionario/Hash Map**
- **Descripción**: Estructura que almacena pares clave-valor, permitiendo búsqueda rápida por clave
- **Acceso**: O(1) promedio por clave
- **Ventajas**: Búsqueda, inserción y eliminación muy rápidas
- **Uso común**: Cachés, índices, conteo de frecuencias

```python
# Ejemplo
estudiante = {
    "nombre": "Ana",
    "edad": 20,
    "carrera": "Ingeniería"
}
print(estudiante["nombre"])  # Output: Ana
```

---

## 4. Describe qué es la programación orientada a objetos (POO). Nombra y explica brevemente cuatro principios fundamentales de la POO.

### ¿Qué es la Programación Orientada a Objetos (POO)?

La **POO** es un paradigma de programación que organiza el código en torno a **objetos** que combinan datos (atributos) y comportamientos (métodos). En lugar de pensar en funciones y datos por separado, la POO modela conceptos del mundo real como objetos que interactúan entre sí.

### Los 4 Principios Fundamentales de la POO:

#### 1. **Encapsulamiento**
- **Definición**: Ocultar los detalles internos de un objeto y exponer solo lo necesario a través de una interfaz pública
- **Propósito**: Proteger los datos de modificaciones no autorizadas y reducir la complejidad
- **Implementación**: Uso de modificadores de acceso (público, privado, protegido)

```python
class CuentaBancaria:
    def __init__(self, saldo_inicial):
        self.__saldo = saldo_inicial  # Atributo privado

    def depositar(self, cantidad):
        if cantidad > 0:
            self.__saldo += cantidad

    def obtener_saldo(self):
        return self.__saldo
```

#### 2. **Abstracción**
- **Definición**: Simplificar la complejidad mostrando solo las características esenciales de un objeto, ocultando los detalles de implementación
- **Propósito**: Reducir la complejidad y permitir el enfoque en aspectos de alto nivel
- **Implementación**: Clases abstractas e interfaces

```python
from abc import ABC, abstractmethod

class Figura(ABC):
    @abstractmethod
    def calcular_area(self):
        pass

class Circulo(Figura):
    def __init__(self, radio):
        self.radio = radio

    def calcular_area(self):
        return 3.14159 * self.radio ** 2
```

#### 3. **Herencia**
- **Definición**: Mecanismo que permite crear nuevas clases basadas en clases existentes, heredando sus atributos y métodos
- **Propósito**: Reutilizar código y establecer relaciones jerárquicas
- **Relación**: "es un tipo de" (un Perro es un tipo de Animal)

```python
class Animal:
    def __init__(self, nombre):
        self.nombre = nombre

    def hacer_sonido(self):
        pass

class Perro(Animal):
    def hacer_sonido(self):
        return "Guau!"

class Gato(Animal):
    def hacer_sonido(self):
        return "Miau!"
```

#### 4. **Polimorfismo**
- **Definición**: Capacidad de objetos de diferentes clases de responder al mismo mensaje (método) de manera específica a su clase
- **Propósito**: Permitir que el mismo código funcione con diferentes tipos de objetos
- **Tipos**: Polimorfismo de sobrecarga y de sobreescritura

```python
def hacer_hablar_animal(animal):
    print(f"{animal.nombre} dice: {animal.hacer_sonido()}")

perro = Perro("Rex")
gato = Gato("Michi")

hacer_hablar_animal(perro)  # Output: Rex dice: Guau!
hacer_hablar_animal(gato)   # Output: Michi dice: Miau!
```

---

## 5. ¿Qué es un algoritmo de ordenamiento? Describe brevemente cómo funciona el algoritmo de ordenamiento "Bubble Sort".

### ¿Qué es un algoritmo de ordenamiento?

Un **algoritmo de ordenamiento** es un procedimiento que reorganiza los elementos de una colección (lista, array) en un orden específico (ascendente o descendente). Es una operación fundamental en computación porque los datos ordenados facilitan búsquedas, análisis y procesamiento eficientes.

### Bubble Sort (Ordenamiento de Burbuja)

#### Descripción:
Bubble Sort es uno de los algoritmos de ordenamiento más simples. Funciona comparando repetidamente pares de elementos adyacentes e intercambiándolos si están en el orden incorrecto. Este proceso se repite hasta que la lista está completamente ordenada.

#### ¿Por qué se llama "Burbuja"?
Los elementos más grandes "burbujean" hacia el final de la lista en cada pasada, como burbujas que suben a la superficie.

#### Cómo funciona:

1. Recorre la lista desde el principio
2. Compara cada par de elementos adyacentes
3. Si están en el orden incorrecto, los intercambia
4. Repite el proceso hasta que no haya más intercambios necesarios

#### Implementación en Python:

```python
def bubble_sort(lista):
    n = len(lista)
    # Recorrer todos los elementos
    for i in range(n):
        # Flag para optimización
        intercambio = False

        # Última i elementos ya están ordenados
        for j in range(0, n - i - 1):
            # Comparar elementos adyacentes
            if lista[j] > lista[j + 1]:
                # Intercambiar si están en el orden incorrecto
                lista[j], lista[j + 1] = lista[j + 1], lista[j]
                intercambio = True

        # Si no hubo intercambios, la lista ya está ordenada
        if not intercambio:
            break

    return lista

# Ejemplo de uso
numeros = [64, 34, 25, 12, 22, 11, 90]
print("Lista original:", numeros)
print("Lista ordenada:", bubble_sort(numeros))
```

#### Ejemplo visual:
```
Lista inicial: [5, 3, 8, 4, 2]

Pasada 1:
[5, 3, 8, 4, 2] → [3, 5, 8, 4, 2] (compara 5 y 3, intercambia)
[3, 5, 8, 4, 2] → [3, 5, 8, 4, 2] (compara 5 y 8, no intercambia)
[3, 5, 8, 4, 2] → [3, 5, 4, 8, 2] (compara 8 y 4, intercambia)
[3, 5, 4, 8, 2] → [3, 5, 4, 2, 8] (compara 8 y 2, intercambia)

Pasada 2:
[3, 5, 4, 2, 8] → [3, 5, 4, 2, 8] (compara 3 y 5, no intercambia)
[3, 5, 4, 2, 8] → [3, 4, 5, 2, 8] (compara 5 y 4, intercambia)
[3, 4, 5, 2, 8] → [3, 4, 2, 5, 8] (compara 5 y 2, intercambia)

Pasada 3:
[3, 4, 2, 5, 8] → [3, 4, 2, 5, 8] (compara 3 y 4, no intercambia)
[3, 4, 2, 5, 8] → [3, 2, 4, 5, 8] (compara 4 y 2, intercambia)

Pasada 4:
[3, 2, 4, 5, 8] → [2, 3, 4, 5, 8] (compara 3 y 2, intercambia)

Lista ordenada: [2, 3, 4, 5, 8]
```

#### Complejidad:
- **Tiempo**: O(n²) en el peor caso
- **Espacio**: O(1) - ordena en el mismo lugar
- **Estabilidad**: Estable (mantiene el orden relativo de elementos iguales)

---

## 6. Escribe una función en Python que tome una lista de números y devuelva la suma de todos los números pares en la lista.

### Solución:

```python
def suma_numeros_pares(lista):
    """
    Calcula la suma de todos los números pares en una lista.

    Args:
        lista: Lista de números (enteros o flotantes)

    Returns:
        La suma de todos los números pares en la lista
    """
    suma = 0
    for numero in lista:
        if numero % 2 == 0:  # Verifica si el número es par
            suma += numero
    return suma

# Ejemplos de uso
numeros1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
print(f"Lista: {numeros1}")
print(f"Suma de números pares: {suma_numeros_pares(numeros1)}")
# Output: 30 (2 + 4 + 6 + 8 + 10)

numeros2 = [15, 22, 7, 18, 3, 12]
print(f"\nLista: {numeros2}")
print(f"Suma de números pares: {suma_numeros_pares(numeros2)}")
# Output: 52 (22 + 18 + 12)

numeros3 = [1, 3, 5, 7, 9]
print(f"\nLista: {numeros3}")
print(f"Suma de números pares: {suma_numeros_pares(numeros3)}")
# Output: 0 (no hay números pares)
```

### Soluciones alternativas:

#### Versión con comprensión de lista:
```python
def suma_numeros_pares_v2(lista):
    return sum(numero for numero in lista if numero % 2 == 0)
```

#### Versión con filter y lambda:
```python
def suma_numeros_pares_v3(lista):
    return sum(filter(lambda x: x % 2 == 0, lista))
```

#### Versión con list comprehension:
```python
def suma_numeros_pares_v4(lista):
    return sum([numero for numero in lista if numero % 2 == 0])
```

### Explicación:
- **% (módulo)**: El operador módulo devuelve el resto de la división
- **numero % 2 == 0**: Si el resto de dividir entre 2 es 0, el número es par
- Todas las versiones son correctas, la elección depende del estilo de código preferido

### Casos de prueba:
```python
# Pruebas
assert suma_numeros_pares([1, 2, 3, 4, 5, 6]) == 12
assert suma_numeros_pares([]) == 0
assert suma_numeros_pares([1, 3, 5]) == 0
assert suma_numeros_pares([2, 4, 6, 8]) == 20
assert suma_numeros_pares([-2, -1, 0, 1, 2]) == 0  # -2 + 0 + 2

print("Todas las pruebas pasaron!")
```

---

## 7. ¿Qué son las pruebas unitarias (unit tests)? ¿Por qué son importantes?

### ¿Qué son las pruebas unitarias?

Las **pruebas unitarias** (unit tests) son pruebas automatizadas que verifican el correcto funcionamiento de unidades individuales de código (generalmente funciones, métodos o clases) de forma aislada. Cada prueba unitaria valida un comportamiento específico y comprueba que el código produce el resultado esperado para diferentes entradas.

### Características principales:

1. **Aislamiento**: Prueban una sola "unidad" de código independientemente
2. **Automatizadas**: Se ejecutan automáticamente sin intervención manual
3. **Repetibles**: Producen los mismos resultados cada vez que se ejecutan
4. **Rápidas**: Deben ejecutarse en milisegundos
5. **Independientes**: No dependen de otras pruebas ni del orden de ejecución

### ¿Por qué son importantes?

#### 1. **Detectan bugs tempranamente**
- Encuentran errores antes de que lleguen a producción
- Reducen el costo de corregir bugs (es más barato arreglar bugs detectados temprano)

#### 2. **Facilitan el refactoring**
- Permiten modificar código con confianza
- Aseguran que los cambios no rompan funcionalidad existente

#### 3. **Documentación viva**
- Las pruebas muestran cómo se debe usar el código
- Sirven como ejemplos de uso

#### 4. **Mejoran el diseño del código**
- Código fácil de probar suele ser mejor diseñado
- Promueven bajo acoplamiento y alta cohesión

#### 5. **Aumentan la confianza**
- Los desarrolladores pueden hacer cambios sin miedo
- Facilitan la colaboración en equipo

#### 6. **Reducen el tiempo de debugging**
- Las pruebas identifican exactamente qué parte del código falló
- Menos tiempo buscando errores manualmente

### Ejemplo de pruebas unitarias en Python con pytest:

```python
# archivo: calculadora.py
def sumar(a, b):
    return a + b

def restar(a, b):
    return a - b

def dividir(a, b):
    if b == 0:
        raise ValueError("No se puede dividir por cero")
    return a / b

# archivo: test_calculadora.py
import pytest
from calculadora import sumar, restar, dividir

def test_sumar_numeros_positivos():
    assert sumar(2, 3) == 5
    assert sumar(10, 20) == 30

def test_sumar_numeros_negativos():
    assert sumar(-5, -3) == -8
    assert sumar(-10, 5) == -5

def test_restar():
    assert restar(10, 5) == 5
    assert restar(0, 5) == -5

def test_dividir():
    assert dividir(10, 2) == 5
    assert dividir(9, 3) == 3

def test_dividir_por_cero():
    with pytest.raises(ValueError, match="No se puede dividir por cero"):
        dividir(10, 0)

def test_sumar_con_cero():
    assert sumar(5, 0) == 5
    assert sumar(0, 0) == 0
```

### Ejemplo con la función de suma de pares:

```python
# archivo: test_suma_pares.py
import pytest
from suma_pares import suma_numeros_pares

def test_suma_lista_mixta():
    """Prueba con números pares e impares"""
    assert suma_numeros_pares([1, 2, 3, 4, 5, 6]) == 12

def test_suma_lista_vacia():
    """Prueba con lista vacía"""
    assert suma_numeros_pares([]) == 0

def test_suma_solo_impares():
    """Prueba con solo números impares"""
    assert suma_numeros_pares([1, 3, 5, 7]) == 0

def test_suma_solo_pares():
    """Prueba con solo números pares"""
    assert suma_numeros_pares([2, 4, 6, 8]) == 20

def test_suma_con_negativos():
    """Prueba con números negativos"""
    assert suma_numeros_pares([-2, -1, 0, 1, 2]) == 0  # -2 + 0 + 2

def test_suma_con_cero():
    """Prueba que incluye cero (que es par)"""
    assert suma_numeros_pares([0, 1, 2]) == 2
```

### Frameworks populares de testing:

- **Python**: pytest, unittest
- **JavaScript**: Jest, Mocha, Jasmine
- **Java**: JUnit, TestNG
- **C#**: NUnit, xUnit
- **Ruby**: RSpec, Minitest

### Buenas prácticas:

1. **Escribir pruebas antes o junto con el código** (TDD - Test Driven Development)
2. **Una prueba, una responsabilidad**: Cada prueba debe verificar una sola cosa
3. **Nombres descriptivos**: El nombre debe indicar qué se está probando
4. **Pruebas independientes**: No deben depender unas de otras
5. **Cubrir casos edge**: Probar límites, valores nulos, listas vacías, etc.
6. **Mantener las pruebas simples**: Si una prueba es compleja, el código probablemente también lo es

---

## Conclusión

Estas preguntas cubren conceptos fundamentales de programación que todo desarrollador debe comprender:

- **Estructuras de control** (for, while)
- **Técnicas de programación** (recursión)
- **Estructuras de datos** (arrays, pilas, diccionarios)
- **Paradigmas** (POO y sus principios)
- **Algoritmos** (ordenamiento)
- **Implementación práctica** (funciones en Python)
- **Calidad de software** (pruebas unitarias)

Dominar estos conceptos es esencial para escribir código eficiente, mantenible y de alta calidad.
