import { CountryName } from '../value-objects/CountryName.js';

/**
 * Entidad que representa un país
 * Encapsula las reglas de negocio relacionadas con países
 */
export class Country {
  constructor(name, capitals = []) {
    if (!(name instanceof CountryName)) {
      throw new Error('Name must be a CountryName instance');
    }
    
    this._name = name;
    this._capitals = Object.freeze([...capitals]);
    
    Object.freeze(this);
  }

  get name() {
    return this._name;
  }

  get capitals() {
    return this._capitals;
  }

  get primaryCapital() {
    return this._capitals[0] || 'Unknown';
  }

  hasCapitals() {
    return this._capitals.length > 0;
  }

  toString() {
    return this._name.common;
  }
}
