import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/formulario", destination: "/formulario.html" }];
  },
};

export default nextConfig;
