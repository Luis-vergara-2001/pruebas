# Calculadora de Estadísticas Descriptivas
![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)
![Tests](https://img.shields.io/badge/tests-21%20passed-brightgreen.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

Una aplicación web moderna para calcular estadísticas descriptivas con código refactorizado siguiendo las mejores prácticas de ingeniería de software.

## Características
- **Cálculos Estadísticos Completos**: Media, mediana, varianza, desviación estándar, mínimo y máximo
- **Validación Robusta**: Manejo de errores y validación de entrada
- **Interfaz Moderna**: UI responsive con TailwindCSS
- **Visualización de Datos**: Gráfico de barras interactivo
- **100% Testeado**: Suite completa de pruebas unitarias
- **Código Limpio**: Refactorizado siguiendo principios SOLID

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

prueba cero/
├── fuente.js # Código JavaScript refactorizado
├── index.html # Interfaz web frontend
├── test.js # Suite de pruebas unitarias (21 tests)
├── informe_refactorizacion.md # Informe técnico completo
└── README.md # Este archivo

// Crear un conjunto de datos
const datos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// Calcular todas las estadísticas
const estadisticas = CalculadoraEstadisticas.calcularEstadisticas(datos);
console.log(estadisticas);

// Solo calcular la media
const media = CalculadoraEstadisticas.calcularMedia([1, 2, 3, 4, 5]);
console.log(media); // 3