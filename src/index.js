import { Container } from './infrastructure/Container.js';
import { RestCountriesClient } from './infrastructure/http-clients/RestCountriesClient.js';
import { GetCountriesUseCase } from './application/use-cases/GetCountriesUseCase.js';
import { SortCountriesByNameLengthUseCase } from './application/use-cases/SortCountriesByNameLengthUseCase.js';
import { FilterCountriesByLettersUseCase } from './application/use-cases/FilterCountriesByLettersUseCase.js';
import { CountryService } from './application/services/CountryService.js';
import { ConsoleFormatter } from './presentation/formatters/ConsoleFormatter.js';

/**
 * Configuración del contenedor de dependencias
 * Principio: Dependency Inversion - Las dependencias fluyen hacia el dominio
 */
function configureContainer() {
  const container = new Container();

  // Infrastructure
  container.register('httpClient', () => new RestCountriesClient(), true);

  // Application Use Cases
  container.register('getCountriesUseCase', (c) => 
    new GetCountriesUseCase(c.resolve('httpClient'))
  );
  
  container.register('sortByLengthUseCase', () => 
    new SortCountriesByNameLengthUseCase()
  );
  
  container.register('filterByLettersUseCase', () => 
    new FilterCountriesByLettersUseCase()
  );

  // Application Service (Orchestrator)
  container.register('countryService', (c) =>
    new CountryService(
      c.resolve('getCountriesUseCase'),
      c.resolve('sortByLengthUseCase'),
      c.resolve('filterByLettersUseCase')
    )
  );

  return container;
}

/**
 * Función principal de la aplicación
 */
async function main() {
  // Configurar timeout global
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);

  try {
    ConsoleFormatter.printInfo('Iniciando aplicación Countries...');
    
    // Configurar dependencias
    const container = configureContainer();
    const countryService = container.resolve('countryService');

    // 1) Extraer datos - Punto 1 de la prueba técnica
    ConsoleFormatter.printInfo('Obteniendo países hispanohablantes...');
    const countries = await countryService.getAllCountries(controller.signal);
    ConsoleFormatter.printCountryNames(countries, 'Países hispanohablantes');

    // 2) Ordenar por longitud - Punto 2 de la prueba técnica  
    const sortedCountries = countryService.sortByNameLength(countries);
    ConsoleFormatter.printCountryNamesInline(
      sortedCountries, 
      'Países ordenados por longitud de nombre (ascendente)'
    );

    // 3) Filtrar por letras 'e' o 'u' - Punto 3 de la prueba técnica
    const filteredCountries = countryService.filterByLetters(countries, 'e', 'u');
    ConsoleFormatter.printCountryNamesInline(
      filteredCountries, 
      'Países que contienen las letras \'e\' o \'u\''
    );

    ConsoleFormatter.printInfo(`Procesamiento completado exitosamente. Total países: ${countries.length}`);

  } catch (error) {
    ConsoleFormatter.printError(error);
    process.exit(1);
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Manejo global de errores no capturados
 */
process.on('unhandledRejection', (reason, promise) => {
  ConsoleFormatter.printError(new Error(`Unhandled Rejection: ${reason}`));
  process.exit(1);
});

process.on('uncaughtException', (error) => {
  ConsoleFormatter.printError(error);
  process.exit(1);
});

// Ejecutar aplicación
main().catch(error => {
  ConsoleFormatter.printError(error);
  process.exit(1);
});
