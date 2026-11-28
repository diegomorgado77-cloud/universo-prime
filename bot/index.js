console.log("🌌 Universo Prime está iniciando...");

const comandos = {
  "!ayuda": "Comandos disponibles: !perfil, !buscar, !rangos, !eventos",
  "!rangos": "Los rangos de Universo Prime estarán disponibles próximamente.",
  "!eventos": "Consulta aquí los eventos activos de Universo Prime."
};

function responder(mensaje) {
  const texto = mensaje.trim().toLowerCase();
  return comandos[texto] || "No reconozco ese comando. Escribe !ayuda.";
}

console.log(responder("!ayuda"));
