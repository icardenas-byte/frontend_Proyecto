class APIClient {
  constructor() {
      this.baseURL = 'http://localhost'; // Base compartida
    
    this.endpoints = {
      auth: ':9001',           
      conductores: ':9002',    
      vehiculos: ':9003',      
      rutas: ':9004',         
      viajes: ':9005'          
    };
  }

  getToken() {
    return localStorage.getItem('token');
  }

  async request(service, endpoint, method = 'GET', body = null) {
    const url = `${this.baseURL}${this.endpoints[service]}${endpoint}`;
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };
    const token = this.getToken();
    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }
    if (body) {
      options.body = JSON.stringify(body);
    }
    try {
      console.log(`📡 ${method} ${url}`); 
      const response = await fetch(url, options);
      const data = await response.json();
      if (response.status === 401) {
        this.handleUnauthorized();
        return null;
      }
      if (!response.ok && !data.success) {
        throw new Error(data.message || 'Error en la solicitud');
      }

      return data;
    } catch (error) {
      console.error('❌ Error API:', error);
      throw error;
    }
  }
  get(service, endpoint) {
    return this.request(service, endpoint, 'GET');
  }
  post(service, endpoint, body) {
    return this.request(service, endpoint, 'POST', body);
  }
  put(service, endpoint, body) {
    return this.request(service, endpoint, 'PUT', body);
  }
  patch(service, endpoint, body) {
    return this.request(service, endpoint, 'PATCH', body);
  }
  handleUnauthorized() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    window.location.href = 'login.html';
  }
}
const api = new APIClient();