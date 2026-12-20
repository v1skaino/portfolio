import { defineConfig, devices } from '@playwright/test';

// Porta configurável pra várias cópias do projeto testarem ao mesmo tempo sem se misturar.
const porta = Number(process.env.PORTA ?? 4321);

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${porta}`,
    // Navegador em português por padrão, pra raiz não redirecionar pela detecção de idioma.
    locale: 'pt-BR',
  },
  webServer: {
    command: `npx astro preview --port ${porta} --ignore-lock`,
    url: `http://localhost:${porta}`,
    reuseExistingServer: !process.env.CI && !process.env.PORTA,
    timeout: 60_000,
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'celular',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 3,
      },
    },
  ],
});
