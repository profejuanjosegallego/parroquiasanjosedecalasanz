/**
 * Script de inicialización de la base de datos.
 * Crea el administrador inicial y carga los datos reales de la parroquia.
 *
 * Ejecutar con:  npm run seed
 */
import { readFileSync } from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import {
  DEFAULT_SITE_INFO,
  DEFAULT_MASSES,
  DEFAULT_SACRAMENTS,
  DEFAULT_WORKSHOPS,
  DEFAULT_INITIATIVES,
} from "../lib/defaults";
import Admin from "../lib/models/Admin";
import SiteInfo from "../lib/models/SiteInfo";
import Mass from "../lib/models/Mass";
import Sacrament from "../lib/models/Sacrament";
import Workshop from "../lib/models/Workshop";
import Initiative from "../lib/models/Initiative";

/** Carga manual de .env.local (Node no lo hace por defecto). */
function loadEnv() {
  if (process.env.MONGODB_URI) return;
  try {
    const envPath = path.resolve(process.cwd(), ".env.local");
    const content = readFileSync(envPath, "utf8");
    for (const line of content.split("\n")) {
      const m = line.match(/^\s*([\w.]+)\s*=\s*(.*?)\s*$/);
      if (m && !process.env[m[1]]) {
        process.env[m[1]] = m[2];
      }
    }
  } catch {
    // ignorar
  }
}

function slugify(text: string): string {
  const accents: Record<string, string> = {
    á: "a", é: "e", í: "i", ó: "o", ú: "u", ü: "u", ñ: "n",
  };
  return text
    .toLowerCase()
    .replace(/[áéíóúüñ]/g, (c) => accents[c] ?? c)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function main() {
  loadEnv();
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Falta MONGODB_URI en .env.local");

  console.log("Conectando a MongoDB…");
  await mongoose.connect(uri);
  console.log("Conectado a la base de datos:", mongoose.connection.name);

  // 1) Administrador inicial
  const email = (process.env.SEED_ADMIN_EMAIL || "admin@parroquia.org").toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || "Calasanz2026*";
  const name = process.env.SEED_ADMIN_NAME || "Administrador Parroquial";

  const existingAdmin = await Admin.findOne({ email });
  if (existingAdmin) {
    console.log(`• Administrador ya existe: ${email}`);
  } else {
    const passwordHash = await bcrypt.hash(password, 10);
    await Admin.create({ name, email, passwordHash });
    console.log(`✓ Administrador creado: ${email} / ${password}`);
  }

  // 2) Información del sitio
  await SiteInfo.findOneAndUpdate({ key: "main" }, DEFAULT_SITE_INFO, {
    upsert: true,
    setDefaultsOnInsert: true,
  });
  console.log("✓ Información de la parroquia actualizada.");

  // 3) Misas (solo si está vacío)
  if ((await Mass.countDocuments()) === 0) {
    await Mass.insertMany(DEFAULT_MASSES);
    console.log(`✓ ${DEFAULT_MASSES.length} misas cargadas.`);
  } else {
    console.log("• Ya existen misas, no se modifican.");
  }

  // 4) Sacramentos (solo si está vacío)
  if ((await Sacrament.countDocuments()) === 0) {
    await Sacrament.insertMany(
      DEFAULT_SACRAMENTS.map((s) => ({ ...s, slug: s.slug || slugify(s.name) }))
    );
    console.log(`✓ ${DEFAULT_SACRAMENTS.length} sacramentos cargados.`);
  } else {
    console.log("• Ya existen sacramentos, no se modifican.");
  }

  // 5) Talleres (solo si está vacío)
  if ((await Workshop.countDocuments()) === 0) {
    await Workshop.insertMany(DEFAULT_WORKSHOPS);
    console.log(`✓ ${DEFAULT_WORKSHOPS.length} talleres cargados.`);
  } else {
    console.log("• Ya existen talleres, no se modifican.");
  }

  // 6) Iniciativas (solo si está vacío)
  if ((await Initiative.countDocuments()) === 0) {
    await Initiative.insertMany(DEFAULT_INITIATIVES);
    console.log(`✓ ${DEFAULT_INITIATIVES.length} iniciativas cargadas.`);
  } else {
    console.log("• Ya existen iniciativas, no se modifican.");
  }

  await mongoose.disconnect();
  console.log("\n¡Listo! Base de datos inicializada. 🙏");
  process.exit(0);
}

main().catch((err) => {
  console.error("Error en el seed:", err);
  process.exit(1);
});
