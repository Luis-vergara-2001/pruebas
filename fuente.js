/**
 * Clase para realizar cálculos estadísticos sobre conjuntos de números.
 * Aplica principios de programación orientada a objetos y manejo de errores.
 */
class CalculadoraEstadisticas {
  /**
   * Valida que el array de números sea válido.
   * @param {number[]} numeros - Array de números a validar.
   * @throws {Error} Si el array está vacío, no es un array, o contiene valores no numéricos.
   */
  static validarNumeros(numeros) {
    if (!Array.isArray(numeros)) {
      throw new Error('El parámetro debe ser un array');
    }
    if (numeros.length === 0) {
      throw new Error('El array no puede estar vacío');
    }
    if (!numeros.every(num => typeof num === 'number' && !isNaN(num))) {
      throw new Error('Todos los elementos deben ser números válidos');
    }
  }

  /**
   * Calcula la media aritmética de un conjunto de números.
   * @param {number[]} numeros - Array de números.
   * @returns {number} La media aritmética.
   */
  static calcularMedia(numeros) {
    this.validarNumeros(numeros);
    return numeros.reduce((acumulador, numero) => acumulador + numero, 0) / numeros.length;
  }

  /**
   * Calcula la mediana de un conjunto de números.
   * @param {number[]} numeros - Array de números.
   * @returns {number} La mediana.
   */
  static calcularMediana(numeros) {
    this.validarNumeros(numeros);
    const numerosOrdenados = [...numeros].sort((a, b) => a - b);
    const n = numerosOrdenados.length;
    const esPar = n % 2 === 0;
    
    return esPar
      ? (numerosOrdenados[n / 2 - 1] + numerosOrdenados[n / 2]) / 2
      : numerosOrdenados[Math.floor(n / 2)];
  }

  /**
   * Calcula la varianza de un conjunto de números.
   * @param {number[]} numeros - Array de números.
   * @param {number} media - Media precalculada (opcional).
   * @returns {number} La varianza.
   */
  static calcularVarianza(numeros, media = null) {
    this.validarNumeros(numeros);
    const mediaCalculada = media ?? this.calcularMedia(numeros);
    const sumaCuadrados = numeros.reduce(
      (acumulador, numero) => acumulador + Math.pow(numero - mediaCalculada, 2),
      0
    );
    return sumaCuadrados / numeros.length;
  }

  /**
   * Calcula la desviación estándar de un conjunto de números.
   * @param {number[]} numeros - Array de números.
   * @param {number} media - Media precalculada (opcional).
   * @returns {number} La desviación estándar.
   */
  static calcularDesviacionEstandar(numeros, media = null) {
    return Math.sqrt(this.calcularVarianza(numeros, media));
  }

  /**
   * Calcula todas las estadísticas de un conjunto de números.
   * @param {number[]} numeros - Array de números.
   * @returns {Object} Objeto con media, mediana, varianza y desviación estándar.
   */
  static calcularEstadisticas(numeros) {
    this.validarNumeros(numeros);
    
    // Optimización: calcular media una sola vez
    const media = this.calcularMedia(numeros);
    const mediana = this.calcularMediana(numeros);
    const varianza = this.calcularVarianza(numeros, media);
    const desviacionEstandar = Math.sqrt(varianza);
    
    return {
      media,
      mediana,
      varianza,
      desviacionEstandar,
      cantidad: numeros.length,
      minimo: Math.min(...numeros),
      maximo: Math.max(...numeros)
    };
  }
}

/**
 * Formatea las estadísticas para mostrarlas en consola o UI.
 * @param {Object} estadisticas - Objeto con las estadísticas calculadas.
 * @returns {string} Texto formateado con las estadísticas.
 */
function formatearEstadisticas(estadisticas) {
  return `


    ${estadisticas.cantidad.toString().padEnd(18)}║
    ${estadisticas.media.toFixed(2).padEnd(18)}║
    ${estadisticas.mediana.toFixed(2).padEnd(18)}║
    ${estadisticas.varianza.toFixed(2).padEnd(18)}║
    ${estadisticas.desviacionEstandar.toFixed(2).padEnd(18)}║
    ${estadisticas.minimo.toString().padEnd(18)}║
    ${estadisticas.maximo.toString().padEnd(18)}║

  `.trim();
}

/**
 * Función principal que ejecuta el cálculo de estadísticas.
 * @param {number[]} numeros - Array de números a analizar.
 */
function ejecutarAnalisisEstadistico(numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
  try {
    const estadisticas = CalculadoraEstadisticas.calcularEstadisticas(numeros);
    console.log(formatearEstadisticas(estadisticas));
    return estadisticas;
  } catch (error) {
    console.error(`Error al calcular estadísticas: ${error.message}`);
    return null;
  }
}

// Exportar para uso en módulos o navegador
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    CalculadoraEstadisticas,
    formatearEstadisticas,
    ejecutarAnalisisEstadistico
  };
}

// Ejecutar si se carga directamente
if (typeof window === 'undefined') {
  ejecutarAnalisisEstadistico();
}
