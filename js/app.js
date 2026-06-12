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
      case 'programaciones':
        this.loadProgramaciones(content);
        break;
      default:
        content.innerHTML = '<h1>Módulo no encontrado</h1>';
    }
  }
  async loadDashboard(container) {
    const usuario = JSON.parse(localStorage.getItem('usuario'));
    console.log("Usuario:", usuario);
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
          <div class="card">
            <h3>📅 Programaciones</h3>
            <p>Programación logística</p>
            <button class="btn" onclick="app.loadModule('programaciones')">Ver</button>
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
          <button class="btn btn-success" onclick="app.showFormConductor()"> ➕ Nuevo Conductor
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
              <td>${c.correo}</td>
              <td>${c.telefono}</td>
              <td><span class="badge badge-${c.estado.toLowerCase().replace(' ', '-')}">${c.estado}</span></td>
              <td>
                <button class="btn" onclick="app.editConductor(${c.id})">Editar</button>
                <button class="btn btn-warning" onclick="app.cambiarEstadoConductor(${c.id})">Estado</button>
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
          <button class="btn btn-success" onclick="app.showFormVehiculo()">➕ Nuevo Vehículo</button> 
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
              <td>${v.tipo_vehiculo}</td>
              <td>${v.marca}</td>
              <td>${v.capacidad_carga} kg</td>
              <td><span class="badge badge-${v.estado.toLowerCase().replace(' ', '-')}">${v.estado}</span></td>
              <td>
                <button class="btn" onclick="app.editVehiculo(${v.id})">Editar</button>
                <button class="btn btn-warning" onclick="app.cambiarEstadoVehiculo(${v.id})">Estado</button>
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
                <th>Fecha</th>
                <th>Hora</th>
                <th>Novedad</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
        `;
        viajes.forEach(v => {
          html += `
            <tr>
              <td>${v.id}</td>
              <td>${v.programacion_viaje_id}</td>
              <td><span class="badge badge-${v.estado.toLowerCase().replace(' ', '-')}">${v.estado}</span></td>
              <td>${v.fecha}</td>
              <td>${v.hora}</td>
              <td>${v.novedad}</td>
              <td>
                <button class="btn" onclick="app.viewTravel(${v.id})">Ver</button>
                <button class="btn-success" onclick="app.iniciarViaje(${v.programacion_viaje_id})">Iniciar</button>
                <button class="btn-warning" onclick="app.actualizarEstado(${v.id})">Actualizar</button>
                <button class="btn-info" onclick="app.registrarNovedad(${v.id})">Novedad</button>
                <button class="btn-danger" onclick="app.finalizarViaje(${v.id})">Finalizar</button>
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

   async finalizarViaje(id) {
        console.log("ID viaje:", id);
        try {
            const respuesta = await api.patch(
                'viajes',
                `/api/viajes/${id}/finalizar`
            );
            alert('Viaje finalizado');
            this.loadViajes(
                document.getElementById('content')
            );
        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    }

  async loadRutas(container) {
  container.innerHTML =
    '<p>⏳ Cargando rutas...</p>';

  try{
    const response = await api.get('rutas','/api/rutas');
    const rutas = response.data;
    let html = `
      <h1>Rutas</h1>
      <table>
      <thead>
      <tr>
      <th>Origen</th>
      <th>Destino</th>
      <th>Distancia</th>
      <th>Tiempo Estimado</th>
      <th>Observaciones</th>
      </tr>
      </thead>
      <tbody>
      <button class="btn btn-success" onclick="app.showFormRuta()"> ➕ Nueva Ruta</button>
      `;

rutas.forEach(r=>{
    html += `
      <tr>
      <td>${r.ciudad_origen}</td>
      <td>${r.ciudad_destino}</td>
      <td>${r.distancia}</td>
      <td>${r.tiempo_estimado}</td>
      <td>${r.observaciones || '-'}</td>
      <td>  
      <button class="btn" onclick="app.editRuta(${r.id})">Editar</button>
      </td>
      </tr>
     
`;
});
    html += `
      </tbody>
      </table>
`;
container.innerHTML = html;
}catch(error){
container.innerHTML =
`❌ ${error.message}`;
}
}

  async loadProgramaciones(container){
    container.innerHTML =
    '<p>⏳ Cargando programaciones...</p>';
    try{
      const response = await api.get(
      'rutas',
      '/api/programaciones'
);
      if(response.success){
          const programaciones = response.data;
          let html = `
          <h1>Programaciones</h1>
          <button class="btn btn-success" onclick="app.showFormProgramacion()">➕ Nueva Programación</button>
          <table>
          <thead>
          <tr> 
          <th>ID</th>
          <th>Conductor</th>
          <th>Vehículo</th>
          <th>Ruta</th>
          <th>Fecha Salida</th>
          <th>Hora Salida</th>
          <th>Estado</th>
          </tr>
          </thead>
          <tbody>
        `;
      programaciones.forEach(p=>{
      html += `
      <tr>
      <td>${p.id}</td>
      <td>${p.conductor_id}</td>
      <td>${p.vehiculo_id}</td>
      <td>${p.ruta_id}</td>
      <td>${p.fecha_salida}</td>
      <td>${p.hora_salida}</td>
      <td>${p.estado}</td>
      </tr>
`;
});
    html += `
    </tbody>
    </table>
  `;
    container.innerHTML = html;
}
  }catch(error){
    container.innerHTML = `❌ ${error.message}`;
  }
}

  showFormConductor() {
    const content = document.getElementById('content');
    content.innerHTML = `
      <h1>Nuevo Conductor</h1>
      <form id="formConductor">
      <input type="text" id="nombres" placeholder="Nombres" required>
      <input type="text" id="apellidos" placeholder="Apellidos" required>
      <input type="text" id="documento" placeholder="Documento" required>
      <input type="text" id="telefono" placeholder="Teléfono" required>
      <input type="email" id="correo" placeholder="Correo" required>
      <input type="text" id="licencia" placeholder="Número licencia" required>
      <input type="text" id="categoria" placeholder="Categoría licencia" required>
      <input type="date" id="vencimiento" required>
      <button type="submit">
      Guardar
</button>
</form>
`;
document.getElementById('formConductor')
.addEventListener('submit', async(e)=>{
e.preventDefault();
await api.post(
'conductores',
'/api/conductores',
{
    nombres: document.getElementById('nombres').value,
    apellidos: document.getElementById('apellidos').value,
    documento: document.getElementById('documento').value,
    telefono: document.getElementById('telefono').value,
    correo: document.getElementById('correo').value,
    numero_licencia: document.getElementById('licencia').value,
    categoria_licencia: document.getElementById('categoria').value,
    fecha_vencimiento_licencia: document.getElementById('vencimiento').value
});

this.loadConductores(content);

});
}

  showFormVehiculo() {
    const content = document.getElementById('content');
    content.innerHTML = `
      <h1>Nuevo Vehículo</h1>
      <form id="formVehiculo">
      <input id="placa" placeholder="Placa">
      <input id="tipo" placeholder="Tipo vehículo">
      <input id="capacidad" type="number">
      <input id="modelo">
      <input id="marca">
      <select id="estado">
      <option>disponible</option>
      <option>en_ruta</option>
      <option>mantenimiento</option>
      <option>inactivo</option>
        </select>
      <button>Guardar</button>
</form>
`;
document.getElementById('formVehiculo')
.addEventListener('submit', async(e)=>{ e.preventDefault();
try {
        const respuesta = await api.post(
            'vehiculos',
            '/api/vehiculos',
            {
                placa: document.getElementById('placa').value,
                tipo_vehiculo: document.getElementById('tipo').value,
                capacidad_carga: document.getElementById('capacidad').value,
                modelo: document.getElementById('modelo').value,
                marca: document.getElementById('marca').value,
                estado: document.getElementById('estado').value
            }
        );
        console.log(respuesta);
        alert('Vehículo creado correctamente');
        this.loadVehiculos(content);
    } catch(error) {
        console.error(error);
        alert(error.message);

    }

});
}

showFormRuta() {
  const content = document.getElementById('content');
  content.innerHTML = `
    <h1>Nueva Ruta</h1>
    <form id="formRuta">
    <input
    type="text"
    id="origen"
    placeholder="Ciudad origen"
    required>
    <input
    type="text"
    id="destino"
    placeholder="Ciudad destino"
    required>
    <input
    type="number"
    id="distancia"
    placeholder="Distancia (km)"
    required>
    <input
    type="text"
    id="tiempo"
    placeholder="Tiempo estimado"
    required>
    <textarea
    id="observaciones"
    placeholder="Observaciones"></textarea>
    <button type="submit">Guardar</button>
    </form>
`;
    document
    .getElementById('formRuta')
    .addEventListener('submit', async(e)=>{
    e.preventDefault();
    try{
      await api.post(
      'rutas',
      '/api/rutas',
    {
      ciudad_origen: origen.value,
      ciudad_destino: destino.value,
      distancia: distancia.value,
      tiempo_estimado: tiempo.value,
      observaciones: observaciones.value
    }
);
      alert('Ruta creada correctamente');
      this.loadRutas(content);
  }catch(error){
    alert(error.message);
}
  });
    }

  async showFormProgramacion() {
    const content = document.getElementById('content');
    try{
      const conductores = await api.get(
      'conductores',
      '/api/conductores'
);
      const vehiculos = await api.get(
      'vehiculos',
      '/api/vehiculos'
);
      const rutas = await api.get(
      'rutas',
      '/api/rutas'
);
    content.innerHTML = `
    <h1>Nueva Programación</h1>
    <form id="formProgramacion">
    <label>Conductor</label>
    <select id="conductor" required>
    ${conductores.data.map(c => `
    <option value="${c.id}">
    ${c.nombres} ${c.apellidos}
    </option>
    `).join('')}
    </select>
    <label>Vehículo</label>
    <select id="vehiculo" required>
    ${vehiculos.data.map(v => `
    <option value="${v.id}">
    ${v.placa}
    </option>
    `).join('')}
    </select>
    <label>Ruta</label>
    <select id="ruta" required>
    ${rutas.data.map(r => `
    <option value="${r.id}">
    ${r.ciudad_origen} → ${r.ciudad_destino}
    </option>
    `).join('')}
    </select>
    <input
    type="date"
    id="fechaSalida"
    required>
    <input
    type="time"
    id="horaSalida"
    required>
    <input
    type="date"
    id="fechaLlegada"
    required>
    <textarea
    id="observaciones"
    placeholder="Observaciones">
    </textarea>
    <button type="submit">Guardar</button>
    </form>
`;
  document
  .getElementById('formProgramacion')
  .addEventListener('submit', async(e)=>{
  e.preventDefault();
    try{
      await api.post(
      'rutas',
      '/api/programaciones',
  {
    conductor_id: conductor.value,
    vehiculo_id: vehiculo.value,
    ruta_id: ruta.value,
    fecha_salida: fechaSalida.value,
    hora_salida: horaSalida.value,
    fecha_estimada_llegada: fechaLlegada.value,
    observaciones: observaciones.value
}
);
    alert('Programación creada correctamente');
    this.loadProgramaciones(content);
  }catch(error){
    alert(error.message);
}
});
    }catch(error){
content.innerHTML = `❌ ${error.message}`;
  }
}

async editConductor(id) {
    const content = document.getElementById('content');
    try {
        const response = await api.get(
            'conductores',
            `/api/conductores/${id}`
        );
        const conductor = response.data;
        content.innerHTML = `
            <h1>Editar Conductor</h1>
            <form id="formEditarConductor">
                <input
                    type="text"
                    id="nombres"
                    value="${conductor.nombres || ''}"
                    required>
                <input
                    type="text"
                    id="apellidos"
                    value="${conductor.apellidos || ''}"
                    required>
                <input
                    type="text"
                    id="documento"
                    value="${conductor.documento || ''}"
                    required>
                <input
                    type="text"
                    id="telefono"
                    value="${conductor.telefono || ''}"
                    required>
                <input
                    type="email"
                    id="correo"
                    value="${conductor.correo || ''}"
                    required>
                <input
                    type="text"
                    id="licencia"
                    value="${conductor.numero_licencia || ''}"
                    required>
                <input
                    type="text"
                    id="categoria"
                    value="${conductor.categoria_licencia || ''}"
                    required>
                <input
                    type="date"
                    id="vencimiento"
                    value="${conductor.fecha_vencimiento_licencia || ''}"
                    required>
                <select id="estado">
                    <option value="disponible"
                        ${conductor.estado === 'disponible' ? 'selected' : ''}>
                        Disponible
                    </option>
                    <option value="en_ruta"
                        ${conductor.estado === 'en_ruta' ? 'selected' : ''}>
                        En Ruta
                    </option>
                    <option value="inactivo"
                        ${conductor.estado === 'inactivo' ? 'selected' : ''}>
                        Inactivo
                    </option>
                </select>
                <button type="submit">
                    Actualizar
                </button>
            </form>
        `;
        document
            .getElementById('formEditarConductor')
            .addEventListener('submit', async (e) => {
                e.preventDefault();
                try {
                    const datos = {
                        nombres: document.getElementById('nombres').value,
                        apellidos: document.getElementById('apellidos').value,
                        documento: document.getElementById('documento').value,
                        telefono: document.getElementById('telefono').value,
                        correo: document.getElementById('correo').value,
                        numero_licencia: document.getElementById('licencia').value,
                        categoria_licencia: document.getElementById('categoria').value,
                        fecha_vencimiento_licencia: document.getElementById('vencimiento').value,
                        estado: document.getElementById('estado').value
                    };
                    console.log('Datos enviados:', datos);
                    const resultado = await api.put(
                        'conductores',
                        `/api/conductores/${id}`,
                        datos
                    );
                    console.log('Respuesta:', resultado);
                    alert('Conductor actualizado correctamente');
                    this.loadConductores(content);
                } catch (error) {
                    console.error(error);
                    alert(
                        error.message ||
                        'Error al actualizar conductor'
                    );
                }
            });
    } catch (error) {
        console.error(error);
        alert(
            error.message ||
            'Error al cargar conductor'
        );
    }
}

  async editVehiculo(id){
    const content = document.getElementById('content');
    try{
      const response =
      await api.get(
      'vehiculos',
      `/api/vehiculos/${id}`
    );
      const vehiculo = response.data;
      content.innerHTML = `
      <h1>Editar Vehículo</h1>
      <form id="formEditarVehiculo">
      <input
      id="placa"
      value="${vehiculo.placa}"
      required>
      <input
      id="tipo"
      value="${vehiculo.tipo_vehiculo}"
      required>
      <input
      id="capacidad"
      type="number"
      value="${vehiculo.capacidad_carga}"
      required>
      <input
      id="modelo"
      value="${vehiculo.modelo}"
      required>
      <input
      id="marca"
      value="${vehiculo.marca}"
      required>
      <select id="estado">
      <option value="disponible"
      ${vehiculo.estado==='disponible'?'selected':''}>
      Disponible
      </option>
      <option value="en_ruta"
    ${vehiculo.estado==='en_ruta'?'selected':''}>
    En Ruta
    </option> 
    <option value="mantenimiento"
    ${vehiculo.estado==='mantenimiento'?'selected':''}>
    Mantenimiento
    </option>
    <option value="inactivo"
    ${vehiculo.estado==='inactivo'?'selected':''}>
    Inactivo
    </option>
    </select>
    <button type="submit">Actualizar</button>
    </form>
    `;
  document
  .getElementById('formEditarVehiculo')
  .addEventListener('submit', async(e)=>{
  e.preventDefault();
  await api.put(
  'vehiculos',
  `/api/vehiculos/${id}`,
  {
    placa:placa.value,
    tipo_vehiculo:tipo.value,
    capacidad_carga:capacidad.value,
    modelo:modelo.value,
    marca:marca.value,
    estado:estado.value
  }
);
    alert('Vehículo actualizado');
    this.loadVehiculos(content);
});
    }catch(error){  
      alert(error.message);
    }
}

async cambiarEstadoConductor(id) {
    const estado = prompt(
        "Ingrese el nuevo estado:\n\nDisponible\nEn ruta\nInactivo"
    );
    if (!estado) return;
    try {
        await api.patch(
            'conductores',
            `/api/conductores/${id}/estado`,
            {
                estado: estado
            }
        );
        alert('Estado actualizado correctamente');
        this.loadConductores(
            document.getElementById('content')
        );
    } catch (error) {
        console.error(error);
        alert(
            error.message ||
            'Error al cambiar estado'
        );
    }
}

async cambiarEstadoVehiculo(id){    
    const estado = prompt(
'Nuevo estado:\n\ndisponible\nen_ruta\nmantenimiento\ninactivo'
);
    if(!estado) return;
    try{
      await api.patch(
      'vehiculos',
      `/api/vehiculos/${id}/estado`,
    { 
      estado
    }
  );
      alert('Estado actualizado');
      this.loadVehiculos(
      document.getElementById('content')
  );
      }catch(error){
        alert(error.message);
      }
}

async editRuta(id){
  const response =
  await api.get(
  'rutas',
  `/api/rutas/${id}`
  );
  const ruta = response.data;
  const content =
  document.getElementById('content');
  content.innerHTML = `
  <h1>Editar Ruta</h1>
  <form id="formEditarRuta">
  <input
  id="origen"
  value="${ruta.ciudad_origen}"
  required>
  <input
  id="destino"
  value="${ruta.ciudad_destino}"
  required>
  <input
  id="distancia"
  type="number"
  value="${ruta.distancia}"
  required>
  <input
  id="tiempo"
  value="${ruta.tiempo_estimado}"
  required>
  <textarea id="observaciones">
  ${ruta.observaciones || ''}
  </textarea>
  <button>Actualizar</button>
  </form>
  `;
  document
  .getElementById('formEditarRuta')
  .addEventListener('submit', async(e)=>{
  e.preventDefault();
  await api.put(
  'rutas',
  `/api/rutas/${id}`,
  {
    ciudad_origen: origen.value,
    ciudad_destino: destino.value,
    distancia: distancia.value,
    tiempo_estimado: tiempo.value,  
    observaciones: observaciones.value
  }
);
  alert('Ruta actualizada');
  this.loadRutas(content);
  });
}

  async viewTravel(id) {
    const content = document.getElementById('content');
    try {
        const response = await api.get(
            'viajes',
            `/api/viajes/${id}/seguimiento`
        );
        const viaje = response.data.viaje;
        const programacion = response.data.programacion;
        content.innerHTML = `
            <h1>Seguimiento del Viaje</h1>
            <table>
                <tr>
                    <th>ID Viaje</th>
                    <td>${viaje.id}</td>
                </tr>
                <tr>
                    <th>ID Programación</th>
                    <td>${programacion?.id ?? '-'}</td>
                </tr>
                <tr>
                    <th>Estado</th>
                    <td>${viaje.estado}</td>
                </tr>
                <tr>
                    <th>Fecha</th>
                    <td>${viaje.fecha ?? '-'}</td>
                </tr>
                <tr>
                    <th>Hora</th>
                    <td>${viaje.hora ?? '-'}</td>
                </tr>
                <tr>
                    <th>Novedad</th>
                    <td>${viaje.novedad ?? '-'}</td>
                </tr>
            </table>
            <br>
            <button class="btn"
                onclick="app.loadModule('viajes')">
                Volver
            </button>
        `;
    } catch (error) {
        alert(error.message);
    }
}

async actualizarEstado(id) {
    const estado = prompt(
        'Nuevo estado:\n\nprogramado\nen_transito\nretrasado\nfinalizado\ncancelado'
    );
    if (!estado) return;
    try {
        await api.patch(
            'viajes',
            `/api/viajes/${id}/estado`,
            {
                estado: estado.trim().toLowerCase()
            }
        );
        alert('Estado actualizado');
        this.loadViajes(
            document.getElementById('content')
        );
    } catch(error) {
        console.error(error);
        alert(error.message);
    }
}
  async iniciarViaje(programacionId) {
    try {
        await api.post(
            'viajes',
            '/api/viajes/iniciar',
            {
                programacion_viaje_id: programacionId
            }
        );
        alert('Viaje iniciado');
        this.loadViajes(
            document.getElementById('content')
        );
    } catch (error) {
        alert(error.message);
    }
}

  async registrarNovedad(id) {
    const novedad = prompt('Ingrese la novedad');
    if (!novedad) return;
    try {
        await api.post(
            'viajes',
            `/api/viajes/${id}/novedades`,
            {
                novedad: novedad
            }
        );
        alert('Novedad registrada');
        this.loadViajes(
            document.getElementById('content')
        );
    } catch (error) {
        alert(error.message);
    }
}
}
  
  async function logout() {
    const confirmar =confirm('¿Desea cerrar sesión?');
    if(!confirmar) return;
    try{
      await api.post(
      'auth',
      '/api/logout'
    );
    }catch(error){
      console.log(error);
    }
  localStorage.clear();
  window.location.href = 'login.html';
}
document.addEventListener('DOMContentLoaded', function() {
    window.app = new App();
});
