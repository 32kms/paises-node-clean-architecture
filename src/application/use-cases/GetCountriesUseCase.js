import { Country } from '../../domain/entities/Country.js';
import { CountryName } from '../../domain/value-objects/CountryName.js';
import { NativeName } from '../../domain/value-objects/NativeName.js';

/**
 * Caso de uso para obtener países
 * Principio: Single Responsibility - Solo se encarga de obtener y mapear países
 */
export class GetCountriesUseCase {
  constructor(httpClient) {
    this.httpClient = httpClient;
  }

  /**
   * Ejecuta el caso de uso
   */
  async execute(signal = null) {
    const dtos = await this.httpClient.getSpanishCountries(signal);
    return dtos.map(dto => this.mapToEntity(dto));
  }

  /**
   * Mapea DTO a entidad de dominio
   * Separa las preocupaciones de transporte vs. modelo de dominio
   */
  mapToEntity(dto) {
    // Mapear nombres nativos
    const nativeNames = {};
    if (dto.name.nativeName) {
      for (const [langCode, nativeData] of Object.entries(dto.name.nativeName)) {
        nativeNames[langCode] = new NativeName(
          nativeData.official,
          nativeData.common
        );
      }
    }

    // Crear nombre del país
    const countryName = new CountryName(
      dto.name.common,
      dto.name.official,
      nativeNames
    );

    // Crear entidad país
    return new Country(countryName, dto.capital);
  }
}
