// Definimos las constantes
const produccion_hora = 250;
const horas_trabajadas = 8;
const capacidad_caja = 12;

// Definimos las variables
let total_piezas = produccion_hora * horas_trabajadas;       // Total de piezas fabricadas
let cajas_llenas = total_piezas / capacidad_caja;            // Cantidad de cajas llenas
let piezas_sobrantes = total_piezas % capacidad_caja;        // Piezas que no alcanzan a llenar una caja


// Mostramos los resultados en una alerta emergente
alert (
`Total de piezas fabricadas: ${total_piezas}
Cajas llenas: ${cajas_llenas}
Piezas sobrantes: ${piezas_sobrantes}`
);

// Mostrar los resultados en consola
console.log (
`Total de piezas fabricadas: ${total_piezas}
Cajas llenas: ${cajas_llenas}
Piezas sobrantes: ${piezas_sobrantes}`
);