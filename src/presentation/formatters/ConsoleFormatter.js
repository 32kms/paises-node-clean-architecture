/**
 * Formateador para salida en consola
 * Principio: Single Responsibility - Solo se encarga del formato de salida
 */
export class ConsoleFormatter {
  
  /**
   * Imprime nombres de países con título
   */
  static printCountryNames(countries, title) {
    console.log(`\n=== ${title} ===`);
    countries.forEach(country => {
      console.log(country.name.common);
    });
  }

  /**
   * Imprime nombres de países en línea (separados por comas)
   */
  static printCountryNamesInline(countries, title) {
    console.log(`\n=== ${title} ===`);
    const names = countries.map(country => country.name.common);
    console.log(names.join(', '));
  }

  /**
   * Imprime mensaje de error
   */
  static printError(error) {
    console.error(`\n❌ Error: ${error.message}`);
  }

  /**
   * Imprime información de debug
   */
  static printInfo(message) {
    console.log(`\n💡 ${message}`);
  }
}
