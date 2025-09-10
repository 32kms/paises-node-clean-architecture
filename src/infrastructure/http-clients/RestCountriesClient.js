import { CountryDto } from '../../application/dtos/CountryDto.js';

/**
 * Cliente HTTP para la API de REST Countries
 * Principio: Single Responsibility - Solo maneja comunicación HTTP
 */
export class RestCountriesClient {
  constructor() {
    this.baseUrl = 'https://restcountries.com/';
    this.timeout = 30000;
  }

  /**
   * Obtiene países que hablan español
   */
  async getSpanishCountries(signal = null) {
    const endpoint = 'v3.1/lang/spanish?fields=name,capital';
    const url = new URL(endpoint, this.baseUrl);

    try {
      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          'User-Agent': 'CountriesApp-NodeJS/1.0',
          'Accept': 'application/json',
        },
        signal: signal
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      
      if (!Array.isArray(data)) {
        throw new Error('Expected array response from API');
      }

      return data.map(item => new CountryDto(item));
      
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error('Request timeout: API call was cancelled');
      }
      throw new Error(`Failed to fetch countries: ${error.message}`);
    }
  }
}
