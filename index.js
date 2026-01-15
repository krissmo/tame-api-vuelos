const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Vuelos diarios TAME (datos simulados)
const vuelos = [
  { id: 1, destino: "Quito", vuelo: "TA101", hora: "08:00", disponible: true },
  { id: 2, destino: "Guayaquil", vuelo: "TA202", hora: "11:30", disponible: false },
  { id: 3, destino: "Cuenca", vuelo: "TA303", hora: "15:45", disponible: true },
  { id: 4, destino: "Quito", vuelo: "TA404", hora: "18:00", disponible: true }
];

// Ruta raíz
app.get('/', (req, res) => {
  res.send('API TAME - Disponibilidad de vuelos del día');
});

// Todos los vuelos del día
app.get('/api/vuelos', (req, res) => {
  res.json(vuelos);
});

// Vuelos por destino
app.get('/api/vuelos/destino/:nombre', (req, res) => {
  const destino = req.params.nombre.toLowerCase();
  const resultado = vuelos.filter(v =>
    v.destino.toLowerCase() === destino
  );

  if (resultado.length === 0) {
    return res.status(404).json({
      mensaje: 'No hay vuelos disponibles para ese destino hoy'
    });
  }

  res.json(resultado);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor TAME activo en puerto ${PORT}`);
});
