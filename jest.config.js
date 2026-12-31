// Os testes só falam com esta máquina. Com HTTP_PROXY definido (comum em rede corporativa),
// as chamadas iriam ao proxy, que responde 403 ou não responde.
for (const nome of ['HTTP_PROXY', 'http_proxy', 'HTTPS_PROXY', 'https_proxy', 'ALL_PROXY', 'all_proxy']) {
  delete process.env[nome];
}

module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/*.spec.ts'],
  testTimeout: 30000,
};
