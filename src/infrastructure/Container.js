/**
 * Simple Dependency Injection Container
 * Principio: Dependency Inversion - Gestiona las dependencias
 */
export class Container {
  constructor() {
    this.services = new Map();
    this.singletons = new Map();
  }

  /**
   * Registra un servicio con su factory function
   */
  register(name, factory, singleton = false) {
    this.services.set(name, { factory, singleton });
    return this;
  }

  /**
   * Resuelve un servicio por su nombre
   */
  resolve(name) {
    const service = this.services.get(name);
    
    if (!service) {
      throw new Error(`Service '${name}' not registered`);
    }

    if (service.singleton) {
      if (!this.singletons.has(name)) {
        this.singletons.set(name, service.factory(this));
      }
      return this.singletons.get(name);
    }

    return service.factory(this);
  }
}
