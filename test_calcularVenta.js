const { JSDOM } = require('jsdom');

// montar un DOM mínimo con los elementos que usa calcularVenta
const dom = new JSDOM(`<!doctype html><html><body>
<input id="valor" value="100">
<input id="cantidad" value="2">
<input id="descuento" value="10">
<input id="subtotal">
<input id="iva">
<input id="total">
</body></html>`);

global.window = dom.window;
global.document = dom.window.document;
global.alert = (msg) => console.log('ALERT:', msg);

// cargar el script
require('./JS/script.js');

// Ejecutar la función y mostrar resultados
if (typeof calcularVenta === 'function') {
  calcularVenta();
  console.log('subtotal:', document.getElementById('subtotal').value);
  console.log('iva:', document.getElementById('iva').value);
  console.log('total:', document.getElementById('total').value);
} else {
  console.error('calcularVenta no está definido');
}
