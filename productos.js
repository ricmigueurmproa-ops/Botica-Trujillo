window.PRODUCTOS = [
  { codigo: 'MED-001', barras: '775123456001', nombre: 'Paracetamol Forte', activo: 'Paracetamol', conc: '500mg', lote: 'L001', vence: '2026-08-15', stock: 120, tipo: 'OTC' },
  { codigo: 'MED-002', barras: '775123456002', nombre: 'Amoxicilina Plus', activo: 'Amoxicilina', conc: '500mg', lote: 'L010', vence: '2026-06-02', stock: 42, tipo: 'RECETA_SIMPLE' },
  { codigo: 'MED-003', barras: '775123456003', nombre: 'Clonazepam', activo: 'Clonazepam', conc: '2mg', lote: 'E700', vence: '2026-05-20', stock: 12, tipo: 'RECETA_ESPECIAL' },
  { codigo: 'MED-004', barras: '775123456004', nombre: 'Ibuprofeno Max', activo: 'Ibuprofeno', conc: '400mg', lote: 'L020', vence: '2026-11-10', stock: 88, tipo: 'OTC' },
  { codigo: 'MED-005', barras: '775123456005', nombre: 'Metformina', activo: 'Metformina', conc: '850mg', lote: 'L041', vence: '2026-07-05', stock: 30, tipo: 'RECETA_SIMPLE' }
];

window.USUARIOS = [
  { usuario: 'adm_sistema', rol: 'Administrador', permisos: 'Control total, usuarios, parámetros, reportes globales' },
  { usuario: 'qf_ana', rol: 'Químico farmacéutico', permisos: 'Validación receta especial, auditoría técnica' },
  { usuario: 'tec_luis', rol: 'Técnico en farmacia', permisos: 'Dispensación, consulta de inventario y alertas' },
  { usuario: 'caja_mari', rol: 'Cajero', permisos: 'Venta rápida, cierre diario, historial de caja' },
  { usuario: 'almacen_joel', rol: 'Almacén', permisos: 'Ingresos/salidas, mermas, lotes, vencimientos' }
];
