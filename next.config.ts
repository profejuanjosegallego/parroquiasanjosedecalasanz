import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Mongoose debe tratarse como paquete externo del servidor (no empaquetarlo).
  serverExternalPackages: ["mongoose"],
  // Fijar la raíz del proyecto (hay otros lockfiles en el sistema).
  turbopack: {
    root: path.resolve(),
  },
};

export default nextConfig;
