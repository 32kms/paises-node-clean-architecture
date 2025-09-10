/**
 * Servicio de aplicación que orquesta los casos de uso
 * Principio: Facade Pattern - Simplifica la interfaz para el cliente
 */
export class CountryService {
  constructor(getCountriesUseCase, sortByLengthUseCase, filterByLettersUseCase) {
    this.getCountriesUseCase = getCountriesUseCase;
    this.sortByLengthUseCase = sortByLengthUseCase;
    this.filterByLettersUseCase = filterByLettersUseCase;
  }

  /**
   * Obtiene todos los países hispanohablantes
   */
  async getAllCountries(signal = null) {
    return await this.getCountriesUseCase.execute(signal);
  }

  /**
   * Ordena países por longitud de nombre
   */
  sortByNameLength(countries) {
    return this.sortByLengthUseCase.execute(countries);
  }

  /**
   * Filtra países por letras
   */
  filterByLetters(countries, ...letters) {
    return this.filterByLettersUseCase.execute(countries, ...letters);
  }
}
