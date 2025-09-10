/**
 * Caso de uso para filtrar países por letras específicas
 * Principio: Single Responsibility - Solo filtra países
 */
export class FilterCountriesByLettersUseCase {
  
  /**
   * Filtra países que contengan alguna de las letras especificadas
   */
  execute(countries, ...letters) {
    if (!Array.isArray(countries)) {
      throw new Error('Countries must be an array');
    }

    if (letters.length === 0) {
      return [...countries];
    }

    return countries.filter(country => 
      country.name.containsLetters(...letters)
    );
  }
}
