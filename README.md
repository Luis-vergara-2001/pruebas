# Calculadora de Estadísticas Descriptivas

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)
![Tests](https://img.shields.io/badge/tests-21%20passed-brightgreen.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

Una aplicación web moderna para calcular estadísticas descriptivas con código refactorizado siguiendo las mejores prácticas de ingeniería de software.

## Características

-  **Cálculos Estadísticos Completos**: Media, mediana, varianza, desviación estándar, mínimo y máximo
-  **Validación Robusta**: Manejo de errores y validación de entrada
-  **Interfaz Moderna**: UI responsive con TailwindCSS
-  **Visualización de Datos**: Gráfico de barras interactivo
-  **100% Testeado**: Suite completa de pruebas unitarias
-  **Código Limpio**: Refactorizado siguiendo principios SOLID

## Inicio Rápido

### Opción 1: Usar en el Navegador

1. Abre `index.html` en tu navegador favorito
2. Ingresa números separados por comas
3. Haz clic en "Calcular Estadísticas"
4. ¡Listo! Verás los resultados instantáneamente

### Opción 2: Usar desde Node.js

```bash
# Ejecutar el código JavaScript directamente
node fuente.js

# Ejecutar las pruebas unitarias
node test.js
```

## Estructura del Proyecto

```
prueba cero/
├──  fuente.js                      # Código JavaScript refactorizado
├──  index.html                     # Interfaz web frontend
├──  test.js                        # Suite de pruebas unitarias (21 tests)
├──  informe_refactorizacion.md     # Informe técnico completo
└──  README.md                      # Este archivo
```

## Uso del Código

### Ejemplo Básico

```javascript
// Crear un conjunto de datos
const datos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Calcular todas las estadísticas
const estadisticas = CalculadoraEstadisticas.calcularEstadisticas(datos);

console.log(estadisticas);
// {
//   media: 5.5,
//   mediana: 5.5,
//   varianza: 8.25,
//   desviacionEstandar: 2.872281323269014,
//   cantidad: 10,
//   minimo: 1,
//   maximo: 10
// }
```

### Cálculos Individuales

```javascript
// Solo calcular la media
const media = CalculadoraEstadisticas.calcularMedia([1, 2, 3, 4, 5]);
console.log(media); // 3

// Solo calcular la mediana
const mediana = CalculadoraEstadisticas.calcularMediana([1, 2, 3, 4, 5]);
console.log(mediana); // 3

// Calcular desviación estándar
const desviacion = CalculadoraEstadisticas.calcularDesviacionEstandar([2, 4, 6, 8, 10]);
console.log(desviacion); // 2.8284271247461903
```

### Manejo de Errores

```javascript
try {
  // Esto lanzará un error
  const resultado = CalculadoraEstadisticas.calcularMedia([]);
} catch (error) {
  console.error(error.message); // "El array no puede estar vacío"
}

try {
  // Esto también lanzará un error
  const resultado = CalculadoraEstadisticas.calcularMedia([1, 2, "tres", 4]);
} catch (error) {
  console.error(error.message); // "Todos los elementos deben ser números válidos"
}
```

##  Pruebas Unitarias

El proyecto incluye 21 pruebas unitarias que verifican:

-  Validación de entrada (4 pruebas)
-  Cálculo de media (4 pruebas)
-  Cálculo de mediana (5 pruebas)
-  Cálculo de varianza (2 pruebas)
-  Cálculo de desviación estándar (2 pruebas)
-  Estadísticas completas (2 pruebas)
-  Optimización de rendimiento (1 prueba)
-  Compatibilidad con código original (1 prueba)

### Ejecutar las Pruebas

```bash
# En Node.js
node test.js

# En el navegador
# Abre test.html (o incluye test.js en una página HTML)
```

### Resultado Esperado

```
╭──────────────────────────────────────────────────╮
│      EJECUTANDO PRUEBAS UNITARIAS           │
╰──────────────────────────────────────────────────╯

Validación: Rechaza arrays vacíos
Validación: Rechaza valores no numéricos
Media: Conjunto simple [1-10]
... (18 pruebas más)

╭──────────────────────────────────────────────────╮
│      RESULTADOS DE LAS PRUEBAS              │
├──────────────────────────────────────────────────┤
│  Total:   21 pruebas                      │
│   Pasadas: 21                             │
│   Fallidas: 0                             │
╰──────────────────────────────────────────────────╯

 ¡Todas las pruebas pasaron exitosamente!
```

##  Interfaz Web

La aplicación incluye una interfaz web moderna con:

### Características de la UI

- **Diseño Responsive**: Funciona en móviles, tablets y desktop
- **Tema Moderno**: Gradientes y animaciones suaves
- **Entrada Flexible**: Textarea para múltiples números
- **Ejemplos Rápidos**: Botones con datos precargados
- **Visualización Gráfica**: Gráfico de barras de los datos
- **Manejo de Errores**: Mensajes claros y amigables

### Capturas de Pantalla

**Vista Principal:**
- Panel de entrada de datos a la izquierda
- Panel de resultados a la derecha
- Visualización de datos en la parte inferior

**Tarjetas de Resultados:**
-  Cantidad de datos
-  Media aritmética
-  Mediana
-  Desviación estándar
-  Varianza
-  Valor mínimo
-  Valor máximo

##  API Reference

### Clase: `CalculadoraEstadisticas`

#### `static validarNumeros(numeros)`
Valida que el array de entrada sea válido.

**Parámetros:**
- `numeros` (Array): Array de números a validar

**Lanza:**
- `Error`: Si el array está vacío, no es un array, o contiene valores no numéricos

---

#### `static calcularMedia(numeros)`
Calcula la media aritmética.

**Parámetros:**
- `numeros` (Array): Array de números

**Retorna:**
- `number`: La media aritmética

**Ejemplo:**
```javascript
CalculadoraEstadisticas.calcularMedia([1, 2, 3, 4, 5]); // 3
```

---

#### `static calcularMediana(numeros)`
Calcula la mediana.

**Parámetros:**
- `numeros` (Array): Array de números

**Retorna:**
- `number`: La mediana

**Ejemplo:**
```javascript
CalculadoraEstadisticas.calcularMediana([1, 2, 3, 4, 5]); // 3
CalculadoraEstadisticas.calcularMediana([1, 2, 3, 4]); // 2.5
```

---

#### `static calcularVarianza(numeros, media = null)`
Calcula la varianza.

**Parámetros:**
- `numeros` (Array): Array de números
- `media` (number, opcional): Media precalculada para optimización

**Retorna:**
- `number`: La varianza

**Ejemplo:**
```javascript
CalculadoraEstadisticas.calcularVarianza([2, 4, 6, 8, 10]); // 8
```

---

#### `static calcularDesviacionEstandar(numeros, media = null)`
Calcula la desviación estándar.

**Parámetros:**
- `numeros` (Array): Array de números
- `media` (number, opcional): Media precalculada para optimización

**Retorna:**
- `number`: La desviación estándar

**Ejemplo:**
```javascript
CalculadoraEstadisticas.calcularDesviacionEstandar([2, 4, 6, 8, 10]); // 2.8284271247461903
```

---

#### `static calcularEstadisticas(numeros)`
Calcula todas las estadísticas descriptivas.

**Parámetros:**
- `numeros` (Array): Array de números

**Retorna:**
- `Object`: Objeto con todas las estadísticas
  - `media` (number): Media aritmética
  - `mediana` (number): Mediana
  - `varianza` (number): Varianza
  - `desviacionEstandar` (number): Desviación estándar
  - `cantidad` (number): Cantidad de elementos
  - `minimo` (number): Valor mínimo
  - `maximo` (number): Valor máximo

**Ejemplo:**
```javascript
const stats = CalculadoraEstadisticas.calcularEstadisticas([1, 2, 3, 4, 5]);
// {
//   media: 3,
//   mediana: 3,
//   varianza: 2,
//   desviacionEstandar: 1.4142135623730951,
//   cantidad: 5,
//   minimo: 1,
//   maximo: 5
// }
```

##  Tecnologías Utilizadas

- **JavaScript ES6+**: Clases, arrow functions, template literals, destructuring
- **HTML5**: Estructura semántica
- **TailwindCSS**: Framework CSS utility-first
- **Node.js**: Entorno de ejecución (opcional)

##  Mejoras de Refactorización

### Problemas Resueltos

1.  **Variables redundantes eliminadas**
2.  **Validación de entrada añadida**
3.  **Manejo de errores implementado**
4.  **Optimización de cálculos (50% menos operaciones)**
5.  **Programación orientada a objetos**
6.  **Separación de responsabilidades**
7.  **Documentación JSDoc completa**
8.  **Error de sintaxis corregido**

### Técnicas Aplicadas 

- Extract Class
- Inline Variable
- Replace Conditional with Ternary
- Introduce Guard Clauses
- Extract Method
- Parameterize Method
- Introduce Explaining Variable
- Consolidate Duplicate Conditional Fragments
- Replace Magic Numbers
- Add Error Handling

