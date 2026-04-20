window.MOVIMIENTOS = [
  { fecha: '2026-04-18 08:30', producto: 'Paracetamol Forte', tipo: 'INGRESO', cantidad: 100, usuario: 'almacen_joel', lote: 'L001' },
  { fecha: '2026-04-18 10:00', producto: 'Clonazepam', tipo: 'SALIDA', cantidad: 2, usuario: 'qf_ana', lote: 'E700' },
  { fecha: '2026-04-18 12:45', producto: 'Metformina', tipo: 'AJUSTE-', cantidad: 3, usuario: 'almacen_joel', lote: 'L041' },
  { fecha: '2026-04-19 09:00', producto: 'Amoxicilina Plus', tipo: 'DEVOLUCIÓN', cantidad: 1, usuario: 'tec_luis', lote: 'L010' },
  { fecha: '2026-04-19 10:20', producto: 'Ibuprofeno Max', tipo: 'MERMA', cantidad: 2, usuario: 'almacen_joel', lote: 'L020' }
];

window.ALERTAS = [
  { tipo: 'Stock crítico', severidad: 'alta', detalle: 'Clonazepam (12 und) por debajo del crítico.' },
  { tipo: 'Por vencer en 60 días', severidad: 'media', detalle: 'Amoxicilina Plus, lote L010.' },
  { tipo: 'Por vencer en 30 días', severidad: 'alta', detalle: 'Clonazepam, lote E700.' },
  { tipo: 'Sin rotación', severidad: 'baja', detalle: 'Metformina sin salida en 45 días.' }
];
