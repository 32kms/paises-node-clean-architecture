/**
 * Caso de uso para ordenar países por longitud de nombre
 * Principio: Single Responsibility - Solo ordena países
 */
export class SortCountriesByNameLengthUseCase {
  
  /**
   * Ordena países por longitud de nombre (ascendente)
   * En caso de empate, ordena alfabéticamente
   */
  execute(countries) {
    if (!Array.isArray(countries)) {
      throw new Error('Countries must be an array');
    }

    return [...countries].sort((a, b) => {
      const lengthA = a.name.getLength();
      const lengthB = b.name.getLength();

      // Primero por longitud
      if (lengthA !== lengthB) {
        return lengthA - lengthB;
      }

      // En caso de empate, alfabéticamente (case-insensitive)
      return a.name.common.localeCompare(b.name.common, 'es', { 
        sensitivity: 'base' 
      });
    });
  }
}
