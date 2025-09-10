/**
 * DTOs para transferencia de datos desde la API externa
 * Representan exactamente la estructura del JSON de REST Countries
 */
export class CountryDto {
  constructor(data) {
    this.name = new NameDto(data.name);
    this.capital = data.capital || [];
  }
}

export class NameDto {
  constructor(nameData) {
    this.common = nameData.common;
    this.official = nameData.official;
    this.nativeName = nameData.nativeName || {};
  }
}

export class NativeNameDto {
  constructor(nativeData) {
    this.official = nativeData.official;
    this.common = nativeData.common;
  }
}
