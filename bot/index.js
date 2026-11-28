import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

console.log("🌌 Universo Prime está iniciando...");

async function buscarPerfil(nombre) {
  const { data, error } = await supabase
    .from("participantes")
    .select("nombre, personaje, universo, rango, afiliacion, estado")
    .ilike("nombre", nombre)
    .maybeSingle();

  if (error) {
    console.error("Error al buscar:", error.message);
    return "No pude consultar la base de datos.";
  }

  if (!data) {
    return "No encontré ese participante.";
  }

  return `🌌 ${data.nombre}
Personaje: ${data.personaje}
Universo: ${data.universo}
Rango: ${data.rango}
Afiliación: ${data.afiliacion}
Estado: ${data.estado}`;
}

async function responder(mensaje) {
  const partes = mensaje.trim().split(" ");
  const comando = partes[0].toLowerCase();
  const argumento = partes.slice(1).join(" ");

  if (comando === "!ayuda") {
    return "Comandos: !ayuda, !perfil nombre, !rangos";
  }

  if (comando === "!perfil") {
    if (!argumento) return "Escribe un nombre. Ejemplo: !perfil Universo Prime";
    return await buscarPerfil(argumento);
  }

  if (comando === "!rangos") {
    return "Los rangos de Universo Prime estarán disponibles próximamente.";
  }

  return "No reconozco ese comando. Escribe !ayuda.";
}

console.log(await responder("!ayuda"));
