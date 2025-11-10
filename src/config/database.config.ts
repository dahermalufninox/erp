export default () => ({
  database: {
    host: process.env.DB_HOST || '(local)\\SQLEXPRESS',
    port: parseInt(process.env.DB_PORT, 10) || 1433,
    username: process.env.DB_USERNAME || 'erp_user',
    password: process.env.DB_PASSWORD || 'ERP@2025!Secure',
    database: process.env.DB_DATABASE || 'erp_practica',
  },
});
