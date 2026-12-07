
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";

import "./index.css";
import router from "./app/router/router";
import { AuthProvider } from "./features/auth/context/AuthProvider";

const initParticles = async (engine: Engine): Promise<void> => {
  await loadSlim(engine);
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ParticlesProvider init={initParticles}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ParticlesProvider>
  </StrictMode>
);
