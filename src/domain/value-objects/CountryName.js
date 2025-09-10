/**
 * Value Object que encapsula la lógica del nombre de un país
 * Principio: Single Responsibility - Solo maneja nombres y su lógica
 */
export class CountryName {
  constructor(common, official, nativeNames = {}) {
    if (!common?.trim()) {
      throw new Error('Common name cannot be empty');
    }
    
    this._common = common.trim();
    this._official = official?.trim() || this._common;
    this._nativeNames = Object.freeze({ ...nativeNames });
    
    // Inmutabilidad: Freeze el objeto
    Object.freeze(this);
  }

  get common() {
    return this._common;
  }

  get official() {
    return this._official;
  }

  get nativeNames() {
    return this._nativeNames;
  }

  /**
   * Calcula la longitud del nombre común
   */
  getLength() {
    return this._common.length;
  }

  /**
   * Verifica si el nombre contiene alguna de las letras especificadas
   */
  containsLetters(...letters) {
    return letters.some(letter => 
      this._common.toLowerCase().includes(letter.toLowerCase())
    );
  }

  toString() {
    return this._common;
  }
}
