require("dotenv").config(); 
const { Sequelize } = require("sequelize");
// Crea proyectodb en el servidory configura las credenciales de tu bd de PostgreSQL
const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST,
  dialect: process.env.DB_DIALECT || 'postgres' ,
  logging: false,
  dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
     } // Evita que llene la consola con logs de consultas SQL básicas
});
// Probar y levantar la conexión
sequelize
  .authenticate()
  .then(() => console.log("DB esta conectada para  PostgreSQL"))
  .catch((err) => console.error("Error al conectar a PostgreSQL:", err));
module.exports = sequelize;
