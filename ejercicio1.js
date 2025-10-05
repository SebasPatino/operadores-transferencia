// Definimos las constantes con los costos fijos del viaje
const transporte = 120000;
const alojamiento = 200000;
const alimentacion = 150000;
const cantidad_personas = 4;
const aporte_individual = 130000;

// Definimos las variables
// Calculamos el total de gastos sumando todos los costos
let total_gastos = transporte + alojamiento + alimentacion;
// Calculamos cuánto debe pagar cada persona dividiendo el total entre la cantidad de personas
let gasto_persona = total_gastos / cantidad_personas;
// Calculamos el sobrante que queda a cada persona después de pagar su parte
let sobrante = aporte_individual - gasto_persona;

// Mostramos los resultados en una alerta emergente
alert (
`Total de gastos del viaje: $${total_gastos} 
gasto por persona: $${gasto_persona}
aporte individual: $${aporte_individual}
sobrante por persona: $${sobrante}`
);

// Mostramos los resultados en la consola del navegador
console.log (
`Total de gastos del viaje: $${total_gastos} 
gasto por persona: $${gasto_persona}
aporte individual: $${aporte_individual}
sobrante por persona: $${sobrante}`
);