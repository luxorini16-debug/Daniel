# Respuestas a Preguntas de Programación

---

## 1. ¿Cuál es la diferencia entre un bucle `for` y un bucle `while`? ¿Cuándo usarías uno sobre el otro?

### Bucle `for`
- Se utiliza cuando **se conoce de antemano** el número de iteraciones.
- Itera sobre una secuencia (lista, rango, cadena, etc.).
- La variable de control se actualiza automáticamente.

```python
# Ejemplo: imprimir números del 0 al 4
for i in range(5):
    print(i)
```

### Bucle `while`
- Se utiliza cuando **no se conoce** el número exacto de iteraciones.
- Se ejecuta mientras una condición sea verdadera.
- La variable de control debe actualizarse manualmente dentro del bucle.

```python
# Ejemplo: pedir entrada hasta que el usuario escriba "salir"
entrada = ""
while entrada != "salir":
    entrada = input("Escribe algo (o 'salir' para terminar): ")
```

### ¿Cuándo usar cada uno?

| Situación | Bucle recomendado |
|---|---|
| Recorrer una lista o rango conocido | `for` |
| Leer datos hasta cumplir una condición | `while` |
| Iterar un número fijo de veces | `for` |
| Esperar un evento o entrada del usuario | `while` |
| Recorrer elementos de un diccionario | `for` |

**Regla general:** Usa `for` cuando sabes cuántas veces iterar. Usa `while` cuando dependes de una condición dinámica.

---

## 2. Explica el concepto de recursión. Da un ejemplo de un problema que se pueda resolver recursivamente.

### ¿Qué es la recursión?

La **recursión** es una técnica en la que una función **se llama a sí misma** para resolver un problema dividiéndolo en subproblemas más pequeños del mismo tipo. Toda función recursiva necesita:

1. **Caso base:** La condición que detiene la recursión (evita bucles infinitos).
2. **Caso recursivo:** La llamada a sí misma con un problema reducido.

### Ejemplo: Factorial de un número

El factorial de `n` (escrito `n!`) se define como:
- `0! = 1` (caso base)
- `n! = n × (n-1)!` (caso recursivo)

```python
def factorial(n):
    # Caso base
    if n == 0:
        return 1
    # Caso recursivo
    return n * factorial(n - 1)

print(factorial(5))  # Salida: 120
# 5! = 5 × 4 × 3 × 2 × 1 = 120
```

### Flujo de ejecución de `factorial(5)`:
```
factorial(5)
  → 5 * factorial(4)
    → 4 * factorial(3)
      → 3 * factorial(2)
        → 2 * factorial(1)
          → 1 * factorial(0)
            → 1  (caso base)
          → 1 * 1 = 1
        → 2 * 1 = 2
      → 3 * 2 = 6
    → 4 * 6 = 24
  → 5 * 24 = 120
```

### Otros problemas clásicos resueltos con recursión:
- Serie de Fibonacci
- Torres de Hanói
- Búsqueda binaria
- Recorrido de árboles

---

## 3. ¿Qué son las estructuras de datos? Nombra y describe brevemente tres estructuras de datos comunes.

### Definición

Las **estructuras de datos** son formas organizadas de almacenar, gestionar y acceder a datos de manera eficiente. La elección de la estructura adecuada impacta directamente en el rendimiento y la claridad del programa.

### Tres estructuras de datos comunes

### 1. Lista (Array / List)
- Colección **ordenada** de elementos accesibles por índice.
- Permite elementos duplicados.
- Tamaño dinámico (en Python) o fijo (en lenguajes como C).

```python
frutas = ["manzana", "banana", "cereza"]
print(frutas[0])  # "manzana"
frutas.append("durazno")
```

**Uso típico:** Almacenar colecciones ordenadas de elementos, iterar sobre datos secuenciales.

### 2. Diccionario (Hash Map / Dictionary)
- Almacena datos en pares **clave-valor**.
- Acceso extremadamente rápido por clave (O(1) en promedio).
- Las claves deben ser únicas.

```python
estudiante = {
    "nombre": "Ana",
    "edad": 22,
    "carrera": "Ingeniería"
}
print(estudiante["nombre"])  # "Ana"
```

**Uso típico:** Búsquedas rápidas, almacenar configuraciones, mapear relaciones.

### 3. Pila (Stack)
- Estructura **LIFO** (Last In, First Out): el último elemento en entrar es el primero en salir.
- Operaciones principales: `push` (agregar) y `pop` (remover).

```python
pila = []
pila.append("A")  # push
pila.append("B")  # push
pila.append("C")  # push
print(pila.pop())  # "C" (el último en entrar)
print(pila.pop())  # "B"
```

**Uso típico:** Deshacer/rehacer en editores, evaluación de expresiones, navegación del historial del navegador.

---

## 4. Describe qué es la POO. Nombra y explica brevemente cuatro principios fundamentales.

### ¿Qué es la Programación Orientada a Objetos (POO)?

La **POO** es un paradigma de programación que organiza el código en torno a **objetos**, que son instancias de **clases**. Una clase define las propiedades (atributos) y comportamientos (métodos) que tendrán sus objetos. Permite modelar entidades del mundo real en código.

### Los 4 principios fundamentales

### 1. Encapsulamiento
Ocultar los detalles internos de un objeto y exponer solo lo necesario a través de una interfaz pública. Protege los datos de accesos no autorizados.

```python
class CuentaBancaria:
    def __init__(self, saldo_inicial):
        self.__saldo = saldo_inicial  # atributo privado

    def depositar(self, monto):
        if monto > 0:
            self.__saldo += monto

    def obtener_saldo(self):
        return self.__saldo
```

### 2. Herencia
Permite crear nuevas clases basadas en clases existentes, reutilizando código. La clase hija hereda atributos y métodos de la clase padre.

```python
class Animal:
    def hablar(self):
        pass

class Perro(Animal):
    def hablar(self):
        return "¡Guau!"

class Gato(Animal):
    def hablar(self):
        return "¡Miau!"
```

### 3. Polimorfismo
Permite que objetos de diferentes clases respondan al mismo mensaje (método) de formas distintas. "Muchas formas" para una misma interfaz.

```python
animales = [Perro(), Gato()]
for animal in animales:
    print(animal.hablar())
# "¡Guau!"
# "¡Miau!"
```

### 4. Abstracción
Simplificar la complejidad mostrando solo las características esenciales de un objeto y ocultando los detalles de implementación.

```python
from abc import ABC, abstractmethod

class Vehiculo(ABC):
    @abstractmethod
    def arrancar(self):
        pass

class Auto(Vehiculo):
    def arrancar(self):
        return "El auto enciende el motor de combustión"

class AutoElectrico(Vehiculo):
    def arrancar(self):
        return "El auto eléctrico activa el motor silenciosamente"
```

---

## 5. ¿Qué es un algoritmo de ordenamiento? Describe cómo funciona Bubble Sort.

### ¿Qué es un algoritmo de ordenamiento?

Un **algoritmo de ordenamiento** es un procedimiento paso a paso que reorganiza los elementos de una colección (lista, array) en un orden específico (ascendente o descendente). Son fundamentales en ciencias de la computación porque muchos otros algoritmos requieren datos ordenados para funcionar eficientemente.

### Bubble Sort (Ordenamiento Burbuja)

**Idea central:** Compara pares de elementos adyacentes y los intercambia si están en el orden incorrecto. Los elementos más grandes "burbujean" hacia el final de la lista en cada pasada.

### Funcionamiento paso a paso:

1. Recorre la lista comparando cada par de elementos adyacentes.
2. Si el elemento de la izquierda es mayor que el de la derecha, los intercambia.
3. Al terminar una pasada, el elemento más grande queda al final.
4. Repite el proceso para los elementos restantes (excluyendo los ya ordenados).
5. Termina cuando no se realizan intercambios en una pasada completa.

### Ejemplo visual con `[5, 3, 8, 1, 2]`:

```
Pasada 1:
  [5, 3, 8, 1, 2] → compara 5,3 → intercambia → [3, 5, 8, 1, 2]
  [3, 5, 8, 1, 2] → compara 5,8 → ok          → [3, 5, 8, 1, 2]
  [3, 5, 8, 1, 2] → compara 8,1 → intercambia → [3, 5, 1, 8, 2]
  [3, 5, 1, 8, 2] → compara 8,2 → intercambia → [3, 5, 1, 2, 8] ✓ (8 en su lugar)

Pasada 2:
  [3, 5, 1, 2, 8] → compara 3,5 → ok          → [3, 5, 1, 2, 8]
  [3, 5, 1, 2, 8] → compara 5,1 → intercambia → [3, 1, 5, 2, 8]
  [3, 1, 5, 2, 8] → compara 5,2 → intercambia → [3, 1, 2, 5, 8] ✓ (5 en su lugar)

Pasada 3:
  [3, 1, 2, 5, 8] → compara 3,1 → intercambia → [1, 3, 2, 5, 8]
  [1, 3, 2, 5, 8] → compara 3,2 → intercambia → [1, 2, 3, 5, 8] ✓ (3 en su lugar)

Pasada 4:
  [1, 2, 3, 5, 8] → sin intercambios → ¡Lista ordenada!
```

### Implementación en Python:

```python
def bubble_sort(lista):
    n = len(lista)
    for i in range(n):
        intercambio = False
        for j in range(0, n - i - 1):
            if lista[j] > lista[j + 1]:
                lista[j], lista[j + 1] = lista[j + 1], lista[j]
                intercambio = True
        if not intercambio:
            break  # Optimización: si no hubo intercambios, ya está ordenada
    return lista

print(bubble_sort([5, 3, 8, 1, 2]))  # [1, 2, 3, 5, 8]
```

### Complejidad:
| Caso | Complejidad |
|---|---|
| Mejor caso (ya ordenada) | O(n) |
| Caso promedio | O(n²) |
| Peor caso (orden inverso) | O(n²) |

> **Nota:** Bubble Sort es simple de entender pero ineficiente para listas grandes. En la práctica se prefieren algoritmos como Quick Sort, Merge Sort o Timsort.

---

## 6. Función en Python: suma de números pares de una lista

```python
def suma_pares(numeros):
    """
    Toma una lista de números y devuelve la suma de todos los números pares.

    Args:
        numeros: Lista de números enteros o flotantes.

    Returns:
        La suma de todos los números pares en la lista.
    """
    return sum(n for n in numeros if n % 2 == 0)
```

### Ejemplos de uso:

```python
print(suma_pares([1, 2, 3, 4, 5, 6]))      # 12  (2 + 4 + 6)
print(suma_pares([10, 15, 20, 25, 30]))     # 60  (10 + 20 + 30)
print(suma_pares([1, 3, 5, 7]))             # 0   (no hay pares)
print(suma_pares([]))                        # 0   (lista vacía)
print(suma_pares([-2, -4, 3, 6]))           # 0   (-2 + -4 + 6 = 0)
```

### Versión alternativa (sin usar `sum` ni generador):

```python
def suma_pares_v2(numeros):
    total = 0
    for n in numeros:
        if n % 2 == 0:
            total += n
    return total
```

---

## 7. ¿Qué son las pruebas unitarias (unit tests)? ¿Por qué son importantes?

### Definición

Las **pruebas unitarias** son pruebas automatizadas que verifican el comportamiento correcto de una **unidad individual** de código (generalmente una función o método) de forma aislada. Cada prueba valida que, dada una entrada específica, la unidad produce la salida esperada.

### Ejemplo con `pytest`:

```python
# archivo: test_suma_pares.py
from suma_pares import suma_pares

def test_suma_pares_con_mezcla():
    assert suma_pares([1, 2, 3, 4, 5, 6]) == 12

def test_suma_pares_sin_pares():
    assert suma_pares([1, 3, 5, 7]) == 0

def test_suma_pares_lista_vacia():
    assert suma_pares([]) == 0

def test_suma_pares_negativos():
    assert suma_pares([-2, -4, 3, 6]) == 0

def test_suma_pares_todos_pares():
    assert suma_pares([2, 4, 6, 8]) == 20
```

### ¿Por qué son importantes?

| Beneficio | Descripción |
|---|---|
| **Detección temprana de errores** | Encuentran bugs antes de que lleguen a producción, cuando son más baratos de corregir. |
| **Confianza al refactorizar** | Permiten modificar código existente con la seguridad de que no se rompe funcionalidad previa. |
| **Documentación viva** | Las pruebas sirven como ejemplos ejecutables de cómo debe comportarse el código. |
| **Diseño mejorado** | Escribir pruebas fuerza a crear código modular, con responsabilidades claras y bajo acoplamiento. |
| **Regresión** | Previenen que cambios nuevos reintroduzcan errores ya corregidos. |
| **Integración continua** | Son la base de pipelines CI/CD, permitiendo despliegues automatizados y seguros. |
| **Ahorro de tiempo** | Aunque requieren inversión inicial, ahorran horas de depuración manual a largo plazo. |

### Buenas prácticas:
- Cada prueba debe ser **independiente** de las demás.
- Deben ser **rápidas** de ejecutar.
- Seguir el patrón **AAA**: Arrange (preparar), Act (ejecutar), Assert (verificar).
- Probar tanto casos normales como **casos límite** (listas vacías, valores negativos, etc.).
- Mantener las pruebas **actualizadas** junto con el código.
