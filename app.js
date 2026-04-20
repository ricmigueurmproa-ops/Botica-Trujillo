(function () {
  const views = document.querySelectorAll('.view');
  const navLinks = document.querySelectorAll('.nav-link');
  const globalSearch = document.getElementById('globalSearch');
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menuToggle');

  const tipoBadgeClass = {
    OTC: 'otc',
    RECETA_SIMPLE: 'simple',
    RECETA_ESPECIAL: 'especial'
  };

  function money(value) {
    return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(value);
  }

  function renderKpis() {
    const total = PRODUCTOS.length;
    const otc = PRODUCTOS.filter((p) => p.tipo === 'OTC').length;
    const simple = PRODUCTOS.filter((p) => p.tipo === 'RECETA_SIMPLE').length;
    const especial = PRODUCTOS.filter((p) => p.tipo === 'RECETA_ESPECIAL').length;
    const porVencer = PRODUCTOS.filter((p) => daysTo(p.vence) <= 90 && daysTo(p.vence) >= 0).length;
    const vencidos = PRODUCTOS.filter((p) => daysTo(p.vence) < 0).length;
    const stockBajo = PRODUCTOS.filter((p) => p.stock <= 40).length;
    const stockCritico = PRODUCTOS.filter((p) => p.stock <= 15).length;

    const data = [
      ['Total productos', total],
      ['OTC', otc],
      ['Receta simple', simple],
      ['Receta especial', especial],
      ['Por vencer', porVencer],
      ['Vencidos', vencidos],
      ['Stock bajo', stockBajo],
      ['Stock crítico', stockCritico],
      ['Ventas del día', money(VENTAS_DIA.total)],
      ['Utilidad del día', money(VENTAS_DIA.utilidad)]
    ];

    const kpiGrid = document.getElementById('kpiGrid');
    kpiGrid.innerHTML = data.map(([name, value]) => `<article class="kpi"><small>${name}</small><strong>${value}</strong></article>`).join('');
  }

  function renderProductos(items) {
    const tbody = document.getElementById('productosTbody');
    tbody.innerHTML = items.map((p) => `
      <tr>
        <td>${p.codigo}</td>
        <td>${p.nombre}</td>
        <td>${p.activo}</td>
        <td>${p.conc}</td>
        <td>${p.lote}</td>
        <td>${p.vence}</td>
        <td>${p.stock}</td>
        <td><span class="badge ${tipoBadgeClass[p.tipo]}">${p.tipo.replace('_', ' ')}</span></td>
      </tr>
    `).join('');
  }

  function renderMovimientos() {
    const tbody = document.getElementById('movimientosTbody');
    tbody.innerHTML = MOVIMIENTOS.map((m) => `
      <tr>
        <td>${m.fecha}</td>
        <td>${m.producto}</td>
        <td>${m.tipo}</td>
        <td>${m.cantidad}</td>
        <td>${m.usuario}</td>
        <td>${m.lote}</td>
      </tr>`).join('');
  }

  function renderAlertas() {
    const alertasGrid = document.getElementById('alertasGrid');
    alertasGrid.innerHTML = ALERTAS.map((a) => `
      <article class="alert-card ${a.severidad}">
        <h3>${a.tipo}</h3>
        <p>${a.detalle}</p>
      </article>`).join('');

    document.getElementById('prioridadList').innerHTML = ALERTAS.slice(0, 3)
      .map((a) => `<li><strong>${a.tipo}:</strong> ${a.detalle}</li>`).join('');
  }

  function renderVentas() {
    const carrito = document.getElementById('carritoList');
    const totalVenta = CARRITO_DEMO.reduce((acc, item) => acc + item.cantidad * item.precio, 0);
    carrito.innerHTML = CARRITO_DEMO.map((i) => `<li>${i.producto} · ${i.cantidad} x ${money(i.precio)}</li>`).join('');
    document.getElementById('totalVenta').textContent = `Total carrito: ${money(totalVenta)}`;
    document.getElementById('resumenVentas').textContent = `Hoy se registraron ${VENTAS_DIA.cantidad} ventas por ${money(VENTAS_DIA.total)} con utilidad estimada de ${money(VENTAS_DIA.utilidad)}.`;

    document.getElementById('topVendidos').innerHTML = TOP_VENDIDOS.map((p) => `<li>${p}</li>`).join('');
    document.getElementById('menorRotacion').innerHTML = MENOR_ROTACION.map((p) => `<li>${p}</li>`).join('');
  }

  function renderUsuarios() {
    const tbody = document.getElementById('usuariosTbody');
    tbody.innerHTML = USUARIOS.map((u) => `
      <tr>
        <td>${u.usuario}</td>
        <td>${u.rol}</td>
        <td>${u.permisos}</td>
      </tr>`).join('');
  }

  function daysTo(dateText) {
    const now = new Date();
    const date = new Date(`${dateText}T00:00:00`);
    return Math.floor((date - now) / 86400000);
  }

  function changeView(name) {
    views.forEach((v) => v.classList.toggle('hidden', v.dataset.view !== name));
    navLinks.forEach((n) => n.classList.toggle('active', n.dataset.view === name));
    sidebar.classList.remove('open');
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => changeView(link.dataset.view));
  });

  globalSearch.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    const filtered = PRODUCTOS.filter((p) =>
      [p.nombre, p.activo, p.codigo, p.barras].join(' ').toLowerCase().includes(q)
    );
    renderProductos(filtered);
  });

  menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));

  renderKpis();
  renderProductos(PRODUCTOS);
  renderMovimientos();
  renderAlertas();
  renderVentas();
  renderUsuarios();
})();
