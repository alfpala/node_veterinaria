// operaciones.js
const fs = require("fs");

const registrar = (nombre, edad, animal, color, enfermedad) => {
  const citas = JSON.parse(fs.readFileSync("citas.json", "utf8"));

  const nuevaCita = {
    nombre,
    edad,
    animal,
    color,
    enfermedad,
    fecha: new Date().toISOString()
  };

  citas.push(nuevaCita);

  fs.writeFileSync("citas.json", JSON.stringify(citas, null, 2));

  console.log("Cita registrada exitosamente.");
};

const leer = () => {
  const citas = JSON.parse(fs.readFileSync("citas.json", "utf8"));
  console.log("📋 Citas registradas:");
  console.log(citas);
};

module.exports = { registrar, leer };
