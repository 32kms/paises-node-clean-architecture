/**
 * Value Object para nombres nativos de países
 */
export class NativeName {
  constructor(official, common) {
    if (!official?.trim()) {
      throw new Error('Official native name cannot be empty');
    }
    
    this._official = official.trim();
    this._common = common?.trim() || this._official;
    
    Object.freeze(this);
  }

  get official() {
    return this._official;
  }

  get common() {
    return this._common;
  }
}
