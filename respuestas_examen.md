# Respuestas - Examen de Programación Universitaria

## 1. ¿Cuál es la diferencia entre un bucle for y un bucle while en programación? ¿Cuándo usarías uno sobre el otro?

### Diferencias principales:

**Bucle `for`:**
- Se utiliza cuando se conoce de antemano el número de iteraciones
- Tiene una estructura más compacta: inicialización, condición y actualización en una sola línea
- Ideal para recorrer secuencias (arrays, listas, rangos)

```python
for i in range(5):
    print(i)  # Imprime 0, 1, 2, 3, 4
```

**Bucle `while`:**
- Se utiliza cuando el número de iteraciones es desconocido
- La condición se evalúa antes de cada iteración
- Continúa mientras la condición sea verdadera

```python
contador = 0
while contador < 5:
    print(contador)
    contador += 1
```

### Cuándo usar cada uno:

- **Usar `for`:** Cuando iteras sobre colecciones conocidas, rangos numéricos definidos, o cuando sabes exactamente cuántas veces debe ejecutarse el bucle.

- **Usar `while`:** Cuando la condición de parada depende de eventos durante la ejecución, entrada de usuario, o condiciones que pueden cambiar de manera impredecible.

---

## 2. Explica el concepto de recursión. Da un ejemplo de un problema que se pueda resolver recursivamente.

### Concepto de Recursión:

La **recursión** es una técnica de programación donde una función se llama a sí misma para resolver un problema dividiéndolo en subproblemas más pequeños del mismo tipo. Toda función recursiva debe tener:

1. **Caso base:** Condición que detiene la recursión
2. **Caso recursivo:** La función se llama a sí misma con un problema más pequeño

### Ejemplo: Cálculo del Factorial

El factorial de un número n (n!) es el producto de todos los números enteros positivos desde 1 hasta n.

```python
def factorial(n):
    # Caso base
    if n == 0 or n == 1:
        return 1

    # Caso recursivo
    return n * factorial(n - 1)

# Ejemplo de uso
print(factorial(5))  # Resultado: 120
# 5! = 5 × 4 × 3 × 2 × 1 = 120
```

**Cómo funciona:**
- `factorial(5)` → 5 × `factorial(4)`
- `factorial(4)` → 4 × `factorial(3)`
- `factorial(3)` → 3 × `factorial(2)`
- `factorial(2)` → 2 × `factorial(1)`
- `factorial(1)` → 1 (caso base)
- Resultado: 5 × 4 × 3 × 2 × 1 = 120

---

## 3. ¿Qué son las estructuras de datos? Nombra y describe brevemente tres estructuras de datos comunes.

### Definición:

Las **estructuras de datos** son formas organizadas de almacenar, gestionar y organizar datos en una computadora para permitir un acceso y modificación eficientes.

### Tres estructuras de datos comunes:

#### 1. **Array (Arreglo/Lista)**
- Colección ordenada de elementos del mismo tipo
- Acceso directo por índice en tiempo constante O(1)
- Tamaño fijo (en algunos lenguajes) o dinámico
- Ejemplo: `[1, 2, 3, 4, 5]`

```python
numeros = [10, 20, 30, 40]
print(numeros[0])  # Acceso: 10
```

#### 2. **Stack (Pila)**
- Estructura LIFO (Last In, First Out - Último en entrar, primero en salir)
- Operaciones principales: `push` (agregar) y `pop` (eliminar)
- Usado en: historial de navegación, evaluación de expresiones, llamadas recursivas
- Ejemplo: como una pila de platos

```python
pila = []
pila.append(1)  # push
pila.append(2)  # push
pila.pop()      # pop, devuelve 2
```

#### 3. **Queue (Cola)**
- Estructura FIFO (First In, First Out - Primero en entrar, primero en salir)
- Operaciones: `enqueue` (agregar al final) y `dequeue` (eliminar del frente)
- Usado en: gestión de procesos, sistemas de impresión, manejo de solicitudes
- Ejemplo: como una fila de personas

```python
from collections import deque
cola = deque()
cola.append(1)      # enqueue
cola.append(2)      # enqueue
cola.popleft()      # dequeue, devuelve 1
```

---

## 4. Describe qué es la programación orientada a objetos (POO). Nombra y explica brevemente cuatro principios fundamentales de la POO.

### Definición de POO:

La **Programación Orientada a Objetos** es un paradigma de programación que organiza el código en objetos que contienen datos (atributos) y comportamientos (métodos). Se basa en modelar entidades del mundo real como objetos que interactúan entre sí.

### Cuatro principios fundamentales:

#### 1. **Encapsulamiento**
- Oculta los detalles internos de un objeto y expone solo lo necesario
- Agrupa datos y métodos que operan sobre esos datos en una unidad (clase)
- Protege el estado interno mediante modificadores de acceso (público, privado, protegido)

```python
class CuentaBancaria:
    def __init__(self):
        self.__saldo = 0  # Atributo privado

    def depositar(self, cantidad):
        self.__saldo += cantidad

    def obtener_saldo(self):
        return self.__saldo
```

#### 2. **Abstracción**
- Muestra solo la funcionalidad esencial, ocultando la complejidad
- Permite trabajar con conceptos de alto nivel sin preocuparse por los detalles de implementación
- Se implementa mediante clases abstractas e interfaces

```python
from abc import ABC, abstractmethod

class Vehiculo(ABC):
    @abstractmethod
    def arrancar(self):
        pass

    @abstractmethod
    def detener(self):
        pass
```

#### 3. **Herencia**
- Permite crear nuevas clases basadas en clases existentes
- La clase hija hereda atributos y métodos de la clase padre
- Promueve la reutilización de código y establece relaciones jerárquicas

```python
class Animal:
    def respirar(self):
        print("Respirando...")

class Perro(Animal):  # Perro hereda de Animal
    def ladrar(self):
        print("Guau!")

perro = Perro()
perro.respirar()  # Método heredado
perro.ladrar()    # Método propio
```

#### 4. **Polimorfismo**
- Permite que objetos de diferentes clases sean tratados de manera uniforme
- Un mismo método puede comportarse de manera diferente según el objeto que lo invoque
- Facilita la extensibilidad y flexibilidad del código

```python
class Gato(Animal):
    def hacer_sonido(self):
        return "Miau"

class Perro(Animal):
    def hacer_sonido(self):
        return "Guau"

def imprimir_sonido(animal):
    print(animal.hacer_sonido())

imprimir_sonido(Gato())   # Miau
imprimir_sonido(Perro())  # Guau
```

---

## 5. ¿Qué es un algoritmo de ordenamiento? Describe brevemente cómo funciona el algoritmo de ordenamiento "Bubble Sort".

### Definición:

Un **algoritmo de ordenamiento** es un conjunto de instrucciones que reorganiza los elementos de una lista o array en un orden específico (ascendente o descendente). Es fundamental en ciencias de la computación para optimizar búsquedas y organizar datos.

### Bubble Sort (Ordenamiento de Burbuja):

#### Funcionamiento:

1. **Compara elementos adyacentes** en la lista
2. **Intercambia** los elementos si están en el orden incorrecto
3. **Repite** el proceso recorriendo la lista múltiples veces
4. En cada pasada, el elemento más grande "burbujea" hacia el final
5. El proceso termina cuando no se necesitan más intercambios

#### Características:
- **Complejidad temporal:** O(n²) en el peor caso
- **Estable:** Mantiene el orden relativo de elementos iguales
- **In-place:** No requiere memoria adicional significativa
- **Simple** pero ineficiente para listas grandes

#### Implementación en Python:

```python
def bubble_sort(lista):
    n = len(lista)

    # Recorrer todos los elementos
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

#### Ejemplo visual de una pasada:
```
Inicial: [5, 3, 8, 4, 2]
Paso 1:  [3, 5, 8, 4, 2]  # Compara 5 y 3, intercambia
Paso 2:  [3, 5, 8, 4, 2]  # Compara 5 y 8, no intercambia
Paso 3:  [3, 5, 4, 8, 2]  # Compara 8 y 4, intercambia
Paso 4:  [3, 5, 4, 2, 8]  # Compara 8 y 2, intercambia
```

---

## 6. Escribe una función en Python que tome una lista de números y devuelva la suma de todos los números pares en la lista.

### Solución:

```python
def suma_numeros_pares(lista):
    """
    Calcula la suma de todos los números pares en una lista.

    Args:
        lista: Lista de números enteros

    Returns:
        int: Suma de todos los números pares
    """
    suma = 0
    for numero in lista:
        if numero % 2 == 0:  # Verifica si es par
            suma += numero
    return suma

# Ejemplos de uso
numeros1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
print(suma_numeros_pares(numeros1))  # Resultado: 30 (2+4+6+8+10)

numeros2 = [15, 22, 8, 33, 14, 7]
print(suma_numeros_pares(numeros2))  # Resultado: 44 (22+8+14)

numeros3 = [1, 3, 5, 7, 9]
print(suma_numeros_pares(numeros3))  # Resultado: 0 (no hay pares)
```

### Soluciones alternativas:

#### Usando comprensión de listas:
```python
def suma_numeros_pares(lista):
    return sum([num for num in lista if num % 2 == 0])
```

#### Usando filter y lambda:
```python
def suma_numeros_pares(lista):
    return sum(filter(lambda x: x % 2 == 0, lista))
```

#### Con manejo de lista vacía:
```python
def suma_numeros_pares(lista):
    if not lista:  # Verifica si la lista está vacía
        return 0
    return sum(num for num in lista if num % 2 == 0)
```

---

## 7. ¿Qué son las pruebas unitarias (unit tests)? ¿Por qué son importantes?

### Definición:

Las **pruebas unitarias** son pruebas automáticas que verifican el funcionamiento correcto de unidades individuales de código (funciones, métodos, clases) de forma aislada. Cada prueba se enfoca en validar un comportamiento específico.

### Características:

- **Automatizadas:** Se ejecutan mediante frameworks de testing
- **Aisladas:** Prueban componentes de forma independiente
- **Rápidas:** Deben ejecutarse en milisegundos
- **Repetibles:** Producen el mismo resultado cada vez

### Importancia de las pruebas unitarias:

#### 1. **Detección temprana de errores**
- Identifican bugs antes de que lleguen a producción
- Reducen el costo de corrección (es más barato arreglar errores temprano)

#### 2. **Documentación viva**
- Las pruebas muestran cómo se debe usar el código
- Sirven como ejemplos actualizados de la funcionalidad

#### 3. **Facilitan el refactoring**
- Permiten modificar código con confianza
- Las pruebas verifican que no se rompió funcionalidad existente

#### 4. **Mejoran el diseño del código**
- Código más modular y desacoplado
- Fuerzan a pensar en casos límite y edge cases

#### 5. **Aumentan la confianza**
- Desarrolladores más seguros al hacer cambios
- Reducen el miedo a romper código existente

#### 6. **Reducen costos a largo plazo**
- Menos tiempo en debugging
- Menos regresiones en producción

### Ejemplo con Python (usando unittest):

```python
import unittest

# Función a probar
def suma_numeros_pares(lista):
    return sum(num for num in lista if num % 2 == 0)

# Clase de pruebas
class TestSumaNumerosPares(unittest.TestCase):

    def test_lista_con_pares(self):
        """Prueba con lista que contiene números pares"""
        resultado = suma_numeros_pares([2, 4, 6, 8])
        self.assertEqual(resultado, 20)

    def test_lista_mixta(self):
        """Prueba con lista mixta de pares e impares"""
        resultado = suma_numeros_pares([1, 2, 3, 4, 5])
        self.assertEqual(resultado, 6)

    def test_lista_sin_pares(self):
        """Prueba con lista sin números pares"""
        resultado = suma_numeros_pares([1, 3, 5, 7])
        self.assertEqual(resultado, 0)

    def test_lista_vacia(self):
        """Prueba con lista vacía"""
        resultado = suma_numeros_pares([])
        self.assertEqual(resultado, 0)

    def test_numeros_negativos(self):
        """Prueba con números negativos pares"""
        resultado = suma_numeros_pares([-2, -4, 1, 3])
        self.assertEqual(resultado, -6)

# Ejecutar las pruebas
if __name__ == '__main__':
    unittest.main()
```

### Ejemplo con pytest (framework moderno):

```python
import pytest

def test_suma_numeros_pares_basico():
    assert suma_numeros_pares([2, 4, 6]) == 12

def test_suma_numeros_pares_lista_vacia():
    assert suma_numeros_pares([]) == 0

def test_suma_numeros_pares_sin_pares():
    assert suma_numeros_pares([1, 3, 5]) == 0
```

### Buenas prácticas:

1. **Seguir el patrón AAA:**
   - **Arrange:** Preparar datos y contexto
   - **Act:** Ejecutar la función a probar
   - **Assert:** Verificar el resultado

2. **Una prueba, un concepto:**
   - Cada prueba debe verificar un solo comportamiento

3. **Nombres descriptivos:**
   - `test_suma_con_numeros_positivos()` mejor que `test1()`

4. **Probar casos límite:**
   - Listas vacías, valores nulos, números negativos, etc.

5. **Mantener las pruebas simples:**
   - Las pruebas deben ser fáciles de entender

---

## Conclusión

Estas respuestas cubren conceptos fundamentales de programación que son esenciales para cualquier estudiante de ciencias de la computación. Desde estructuras de control básicas hasta principios de diseño de software y buenas prácticas de testing.
