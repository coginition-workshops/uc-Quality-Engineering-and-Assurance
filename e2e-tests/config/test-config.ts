export const TestConfig = {
  dotnet: {
    baseUrl: 'http://localhost:5050',
    name: '.NET MVC Application',
  },
  angular: {
    baseUrl: 'http://localhost:4200',
    name: 'Angular Application',
  },
  credentials: {
    valid: { username: 'admin', password: 'admin123' },
    invalid: { username: 'wronguser', password: 'wrongpass' },
  },
  timeouts: {
    navigation: 30000,
    element: 10000,
    action: 5000,
  },
};

export type AppType = 'dotnet' | 'angular';
