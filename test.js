/**
 * Suite de Pruebas Unitarias para CalculadoraEstadisticas
 * Verifica que el comportamiento externo del programa no se ha modificado
 * después de la refactorización.
 */

// Importar la clase (si se usa en Node.js)
let CalculadoraEstadisticas;
if (typeof require !== 'undefined') {
  try {
    const modulo = require('./fuente.js');
    CalculadoraEstadisticas = modulo.CalculadoraEstadisticas;
  } catch (e) {
    console.log('Ejecutando en navegador, usando clase global');
  }
}

// Framework de pruebas simple
class TestRunner {
  constructor() {
    this.tests = [];
    this.passed = 0;
    this.failed = 0;
  }

  test(nombre, fn) {
    this.tests.push({ nombre, fn });
  }

  assertEqual(actual, esperado, mensaje = '') {
    const epsilon = 0.0001; // Tolerancia para comparaciones de punto flotante
    const esIgual = typeof actual === 'number' && typeof esperado === 'number'
      ? Math.abs(actual - esperado) < epsilon
      : actual === esperado;

    if (!esIgual) {
      throw new Error(`${mensaje}\nEsperado: ${esperado}\nObtenido: ${actual}`);
    }
  }

  assertThrows(fn, mensajeError = '') {
    try {
      fn();
      throw new Error(`Se esperaba que lanzara un error: ${mensajeError}`);
    } catch (e) {
      if (e.message.includes('Se esperaba que lanzara')) {
        throw e;
      }
      // Error esperado
    }
  }

  async run() {
    console.log('\n╭──────────────────────────────────────────────────╮');
    console.log('│  🧪 EJECUTANDO PRUEBAS UNITARIAS           │');
    console.log('╰──────────────────────────────────────────────────╯\n');

    for (const test of this.tests) {
      try {
        await test.fn();
        console.log(`✅ ${test.nombre}`);
        this.passed++;
      } catch (e) {
        console.log(`❌ ${test.nombre}`);
        console.log(`   Error: ${e.message}\n`);
        this.failed++;
      }
    }

    console.log('\n╭──────────────────────────────────────────────────╮');
    console.log(`│  📊 RESULTADOS DE LAS PRUEBAS              │`);
    console.log('├──────────────────────────────────────────────────┤');
    console.log(`│  Total:   ${this.tests.length} pruebas                      │`);
    console.log(`│  ✅ Pasadas: ${this.passed}                             │`);
    console.log(`│  ❌ Fallidas: ${this.failed}                             │`);
    console.log('╰──────────────────────────────────────────────────╯\n');

    if (this.failed === 0) {
      console.log('🎉 ¡Todas las pruebas pasaron exitosamente!\n');
    } else {
      console.log('⚠️  Algunas pruebas fallaron. Revise los errores anteriores.\n');
    }

    return this.failed === 0;
  }
}

// Crear instancia del test runner
const runner = new TestRunner();

// ============================================
// PRUEBAS DE VALIDACIÓN
// ============================================

runner.test('Validación: Rechaza arrays vacíos', () => {
  runner.assertThrows(
    () => CalculadoraEstadisticas.calcularMedia([]),
    'Array vacío'
  );
});

runner.test('Validación: Rechaza valores no numéricos', () => {
  runner.assertThrows(
    () => CalculadoraEstadisticas.calcularMedia([1, 2, 'tres', 4]),
    'Valores no numéricos'
  );
});

runner.test('Validación: Rechaza NaN', () => {
  runner.assertThrows(
    () => CalculadoraEstadisticas.calcularMedia([1, 2, NaN, 4]),
    'NaN'
  );
});

runner.test('Validación: Rechaza no-arrays', () => {
  runner.assertThrows(
    () => CalculadoraEstadisticas.calcularMedia('no es un array'),
    'No es array'
  );
});

// ============================================
// PRUEBAS DE CÁLCULO DE MEDIA
// ============================================

runner.test('Media: Conjunto simple [1-10]', () => {
  const resultado = CalculadoraEstadisticas.calcularMedia([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  runner.assertEqual(resultado, 5.5, 'Media de 1 a 10');
});

runner.test('Media: Un solo elemento', () => {
  const resultado = CalculadoraEstadisticas.calcularMedia([42]);
  runner.assertEqual(resultado, 42, 'Media de un elemento');
});

runner.test('Media: Números negativos', () => {
  const resultado = CalculadoraEstadisticas.calcularMedia([-5, -10, -15]);
  runner.assertEqual(resultado, -10, 'Media de negativos');
});

runner.test('Media: Números decimales', () => {
  const resultado = CalculadoraEstadisticas.calcularMedia([1.5, 2.5, 3.5]);
  runner.assertEqual(resultado, 2.5, 'Media de decimales');
});

// ============================================
// PRUEBAS DE CÁLCULO DE MEDIANA
// ============================================

runner.test('Mediana: Cantidad impar de elementos', () => {
  const resultado = CalculadoraEstadisticas.calcularMediana([1, 2, 3, 4, 5]);
  runner.assertEqual(resultado, 3, 'Mediana impar');
});

runner.test('Mediana: Cantidad par de elementos', () => {
  const resultado = CalculadoraEstadisticas.calcularMediana([1, 2, 3, 4, 5, 6]);
  runner.assertEqual(resultado, 3.5, 'Mediana par');
});

runner.test('Mediana: Array desordenado', () => {
  const resultado = CalculadoraEstadisticas.calcularMediana([5, 1, 3, 2, 4]);
  runner.assertEqual(resultado, 3, 'Mediana desordenada');
});

runner.test('Mediana: Un solo elemento', () => {
  const resultado = CalculadoraEstadisticas.calcularMediana([100]);
  runner.assertEqual(resultado, 100, 'Mediana de un elemento');
});

runner.test('Mediana: Conjunto [1-10]', () => {
  const resultado = CalculadoraEstadisticas.calcularMediana([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  runner.assertEqual(resultado, 5.5, 'Mediana de 1 a 10');
});

// ============================================
// PRUEBAS DE CÁLCULO DE VARIANZA
// ============================================

runner.test('Varianza: Conjunto simple', () => {
  const resultado = CalculadoraEstadisticas.calcularVarianza([2, 4, 6, 8, 10]);
  runner.assertEqual(resultado, 8, 'Varianza');
});

runner.test('Varianza: Todos los valores iguales', () => {
  const resultado = CalculadoraEstadisticas.calcularVarianza([5, 5, 5, 5]);
  runner.assertEqual(resultado, 0, 'Varianza de valores iguales');
});

// ============================================
// PRUEBAS DE CÁLCULO DE DESVIACIÓN ESTÁNDAR
// ============================================

runner.test('Desviación Estándar: Conjunto [1-10]', () => {
  const resultado = CalculadoraEstadisticas.calcularDesviacionEstandar([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  runner.assertEqual(resultado, 2.8722813232690143, 'Desviación estándar de 1 a 10');
});

runner.test('Desviación Estándar: Valores iguales', () => {
  const resultado = CalculadoraEstadisticas.calcularDesviacionEstandar([10, 10, 10]);
  runner.assertEqual(resultado, 0, 'Desviación estándar de valores iguales');
});

// ============================================
// PRUEBAS DE CÁLCULO COMPLETO DE ESTADÍSTICAS
// ============================================

runner.test('Estadísticas Completas: Conjunto [1-10]', () => {
  const stats = CalculadoraEstadisticas.calcularEstadisticas([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  
  runner.assertEqual(stats.media, 5.5, 'Media en estadísticas completas');
  runner.assertEqual(stats.mediana, 5.5, 'Mediana en estadísticas completas');
  runner.assertEqual(stats.desviacionEstandar, 2.8722813232690143, 'Desv. Est. en estadísticas completas');
  runner.assertEqual(stats.cantidad, 10, 'Cantidad en estadísticas completas');
  runner.assertEqual(stats.minimo, 1, 'Mínimo en estadísticas completas');
  runner.assertEqual(stats.maximo, 10, 'Máximo en estadísticas completas');
});

runner.test('Estadísticas Completas: Valores negativos y positivos', () => {
  const stats = CalculadoraEstadisticas.calcularEstadisticas([-10, -5, 0, 5, 10]);
  
  runner.assertEqual(stats.media, 0, 'Media con negativos y positivos');
  runner.assertEqual(stats.mediana, 0, 'Mediana con negativos y positivos');
  runner.assertEqual(stats.minimo, -10, 'Mínimo con negativos');
  runner.assertEqual(stats.maximo, 10, 'Máximo con positivos');
});

// ============================================
// PRUEBAS DE OPTIMIZACIÓN
// ============================================

runner.test('Optimización: Media precalculada en varianza', () => {
  const numeros = [1, 2, 3, 4, 5];
  const media = CalculadoraEstadisticas.calcularMedia(numeros);
  const varianza1 = CalculadoraEstadisticas.calcularVarianza(numeros);
  const varianza2 = CalculadoraEstadisticas.calcularVarianza(numeros, media);
  
  runner.assertEqual(varianza1, varianza2, 'Varianza con media precalculada');
});

// ============================================
// PRUEBAS DE COMPATIBILIDAD CON CÓDIGO ORIGINAL
// ============================================

runner.test('Compatibilidad: Mismo resultado que código original', () => {
  // Estos son los valores esperados del código original
  const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const stats = CalculadoraEstadisticas.calcularEstadisticas(numeros);
  
  // Verificar que los resultados coincidan con el código original
  runner.assertEqual(stats.media, 5.5, 'Compatibilidad: Media');
  runner.assertEqual(stats.mediana, 5.5, 'Compatibilidad: Mediana');
  runner.assertEqual(stats.desviacionEstandar, 2.8722813232690143, 'Compatibilidad: Desv. Est.');
});

// ============================================
// EJECUTAR TODAS LAS PRUEBAS
// ============================================

if (typeof window === 'undefined') {
  // Ejecutar en Node.js
  runner.run().then(exito => {
    process.exit(exito ? 0 : 1);
  });
} else {
  // Ejecutar en navegador
  runner.run();
}

// Exportar para uso externo
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TestRunner, runner };
}
