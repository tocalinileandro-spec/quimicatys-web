import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sitio 100% estático para subir a Hostinger (carpeta out/).
  output: "export",
  // Apache sirve cada página como carpeta/index.html.
  trailingSlash: true,
  poweredByHeader: false,
  // Permite que el editor local (puerto 4000) muestre la vista previa de desarrollo.
  allowedDevOrigins: ["localhost", "127.0.0.1"],
  images: {
    // Sin servidor de Next no hay optimización al vuelo: las fotos ya se guardan optimizadas.
    unoptimized: true,
  },
};

export default nextConfig;
