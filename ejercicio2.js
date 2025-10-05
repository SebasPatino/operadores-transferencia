// Constante que representa el tiempo registrado en segundos
const segundos = 7200;

// Variables para almacenar las conversiones
let minutos = segundos / 60;     // 1 minuto = 60 segundos
let horas = minutos / 60;        // 1 hora = 60 minutos
let dias = horas / 24;           // 1 dia = 24 horas

// Mostramos los resultados en una alerta emergente
alert (
`Tiempo registrado: ${segundos}s
Equivalente en minutos: ${minutos}min
Equivalente en horas: ${horas}h
Equivalente en dias: ${dias} dias`
);

// Mostrar los resultados en consola
console.log (
`Tiempo registrado: ${segundos}s
Equivalente en minutos: ${minutos}min
Equivalente en horas: ${horas}h
Equivalente en dias: ${dias} dias`
);