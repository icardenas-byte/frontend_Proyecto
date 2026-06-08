class App {
  constructor() {
    this.init();
  }
  async init() {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = 'login.html';
      return;
    }
    this.loadModule('dashboard');
  }
  async loadModule(name) {
    const content = document.getElementById('content');
    switch(name) {
      case 'dashboard':
        this.loadDashboard(content);
        break;
      case 'conductores':
        this.loadConductores(content);
        break;
      case 'vehiculos':
        this.loadVehiculos(content);
        break;
      case 'rutas':
        this.loadRutas(content);
        break;
      case 'viajes':
        this.loadViajes(content);
        break;
      default:
        content.innerHTML = '<h1>Módulo no encontrado</h1>';
    }
  }
  loadDashboard(container) {
    const usuario = JSON.parse(localStorage.getItem('usuario'));
    container.innerHTML = `
      <div class="dashboard">
        <h1>Bienvenido, ${usuario.usuario}</h1>
        <p>Sistema de Control de Rutas y Transporte de Carga</p>
        <div class="cards">
          <div class="card">
            <h3>👨‍💼 Conductores</h3>
            <p>Gestiona tus conductores</p>
            <button class="btn" onclick="app.loadModule('conductores')">Ver</button>
          </div>
          <div class="card">
            <h3>🚐 Vehículos</h3>
            <p>Administra tu flota</p>
            <button class="btn" onclick="app.loadModule('vehiculos')">Ver</button>
          </div>      
          <div class="card">
            <h3>🛣️ Rutas</h3>
            <p>Rutas programadas</p>
            <button class="btn" onclick="app.loadModule('rutas')">Ver</button>
          </div>      
          <div class="card">
            <h3>✈️ Viajes</h3>
            <p>Seguimiento de viajes</p>
            <button class="btn" onclick="app.loadModule('viajes')">Ver</button>
          </div>
        </div>
      </div>
    `;
  }
  async loadConductores(container) {
    container.innerHTML = '<p>⏳ Cargando conductores...</p>';
    try {
      const response = await api.get('conductores', '/api/conductores');
      if (response.success) {
        const conductores = response.data;
        let html = `
          <h1>Conductores</h1>
          <button class="btn btn-success" onclick="app.showFormConductor()">
            ➕ Nuevo Conductor
          </button>
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Documento</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
        `;
        conductores.forEach(c => {
          html += `
            <tr>
              <td>${c.nombres} ${c.apellidos}</td>
              <td>${c.documento}</td>
              <td>${c.email}</td>
              <td>${c.telefono}</td>
              <td><span class="badge badge-${c.estado.toLowerCase().replace(' ', '-')}">${c.estado}</span></td>
              <td>
                <button class="btn" onclick="app.editConductor(${c.id})">Editar</button>
              </td>
            </tr>
          `;
        }); 
        html += `
            </tbody>
          </table>
        `;  
        container.innerHTML = html;
      }
    } catch (error) {
      container.innerHTML = `
        <div class="notification notification-error">
          ❌ Error: ${error.message}
        </div>
      `;
    }
  }
  async loadVehiculos(container) {
    container.innerHTML = '<p>⏳ Cargando vehículos...</p>';
    try {
      const response = await api.get('vehiculos', '/api/vehiculos');
      if (response.success) {
        const vehiculos = response.data;
        let html = `
          <h1>Vehículos</h1>
          <button class="btn btn-success" onclick="app.showFormVehiculo()">
            ➕ Nuevo Vehículo
          </button> 
          <table>
            <thead>
              <tr>
                <th>Placa</th>
                <th>Tipo</th>
                <th>Marca</th>
                <th>Capacidad</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
        `; 
        vehiculos.forEach(v => {
          html += `
            <tr>
              <td>${v.placa}</td>
              <td>${v.tipo}</td>
              <td>${v.marca}</td>
              <td>${v.capacidad_carga} kg</td>
              <td><span class="badge badge-${v.estado.toLowerCase().replace(' ', '-')}">${v.estado}</span></td>
              <td>
                <button class="btn" onclick="app.editVehiculo(${v.id})">Editar</button>
              </td>
            </tr>
          `;
        });   
        html += `
            </tbody>
          </table>
        `;   
        container.innerHTML = html;
      }
    } catch (error) {
      container.innerHTML = `
        <div class="notification notification-error">
          ❌ Error: ${error.message}
        </div>
      `;
    }
  }
  async loadViajes(container) {
    container.innerHTML = '<p>⏳ Cargando viajes...</p>';
    try {
      const response = await api.get('viajes', '/api/viajes');
      if (response.success) {
        const viajes = response.data;
        let html = `
          <h1>Viajes</h1>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Programación</th>
                <th>Estado</th>
                <th>Conductor</th>
                <th>Vehículo</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
        `;
        viajes.forEach(v => {
          html += `
            <tr>
              <td>${v.id}</td>
              <td>${v.programacion_id}</td>
              <td><span class="badge badge-${v.estado.toLowerCase().replace(' ', '-')}">${v.estado}</span></td>
              <td>${v.conductor?.nombres || 'N/A'}</td>
              <td>${v.vehiculo?.placa || 'N/A'}</td>
              <td>
                <button class="btn" onclick="app.viewTravel(${v.id})">Ver</button>
              </td>
            </tr>
          `;
        });
        html += `
            </tbody>
          </table>
        `;
        container.innerHTML = html;
      }
    } catch (error) {
      container.innerHTML = `
        <div class="notification notification-error">
          ❌ Error: ${error.message}
        </div>
      `;
    }
  }
  loadRutas(container) {
    container.innerHTML = `
      <h1>Rutas</h1>
      <p>Módulo en construcción...</p>
    `;
  }
  showFormConductor() {
    alert('Formulario de nuevo conductor');
  }
  editConductor(id) {
    alert('Editar conductor ' + id);
  }
  showFormVehiculo() {
    alert('Formulario de nuevo vehículo');
  }
  editVehiculo(id) {
    alert('Editar vehículo ' + id);
  }
  viewTravel(id) {
    alert('Ver viaje ' + id);
  }
}
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
  window.location.href = 'login.html';
}
document.addEventListener('DOMContentLoaded', function() {
  window.app = new App();
});