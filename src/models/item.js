// Modelo en memoria para ejemplo
// Datos de prueba
let items = [
  { id: 1, name: 'Item de prueba 1', description: 'Descripción 1' },
  { id: 2, name: 'Item de prueba 2', description: 'Descripción 2' },
  { id: 3, name: 'Item de prueba 3', description: 'Descripción 3' }
];
let idCounter = 4;

module.exports = {
  getAll: () => items,
  getById: (id) => items.find(item => item.id === id),
  create: (data) => {
    const newItem = { id: idCounter++, ...data };
    items.push(newItem);
    return newItem;
  },
  update: (id, data) => {
    const idx = items.findIndex(item => item.id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...data };
    return items[idx];
  },
  remove: (id) => {
    const idx = items.findIndex(item => item.id === id);
    if (idx === -1) return false;
    items.splice(idx, 1);
    return true;
  }
};
