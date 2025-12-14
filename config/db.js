const mongoose = require('mongoose');

//conexion a mongodb
const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/reportacr');
    console.log('Conectado a Mongodb');
  } catch (error) {
    console.error('Error al conectar mongodb ', error);
    process.exit(1);
  }
};

module.exports = connectDB;
