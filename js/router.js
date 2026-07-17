// FPSLab — Hash-based SPA Router

export class Router {
  constructor() {
    this.routes = [];
    this.currentRoute = null;
    this.onNavigate = null;
  }

  addRoute(path, handler) {
    this.routes.push({ path, handler });
    return this;
  }

  start() {
    window.addEventListener('hashchange', () => this._resolve());
    window.addEventListener('load', () => this._resolve());
    this._resolve();
  }

  navigate(path) {
    window.location.hash = path;
  }

  _resolve() {
    const hash = window.location.hash.slice(1) || '/';
    
    for (const route of this.routes) {
      const params = this._match(route.path, hash);
      if (params !== null) {
        this.currentRoute = hash;
        if (this.onNavigate) this.onNavigate(hash);
        route.handler(params);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
    }
    
    // 404 fallback
    this.navigate('/');
  }

  _match(pattern, hash) {
    const patternParts = pattern.split('/').filter(Boolean);
    const hashParts = hash.split('/').filter(Boolean);
    
    if (patternParts.length !== hashParts.length) return null;
    
    const params = {};
    for (let i = 0; i < patternParts.length; i++) {
      if (patternParts[i].startsWith(':')) {
        params[patternParts[i].slice(1)] = decodeURIComponent(hashParts[i]);
      } else if (patternParts[i] !== hashParts[i]) {
        return null;
      }
    }
    return params;
  }
}
