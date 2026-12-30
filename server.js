const express = require('express');
const path = require('path')
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/models', (req, res) => {
    res.json([
        {id: 'intel', name: 'Сборка на intel', modelPath: '/models/intel_pc.glb' },
        {id: 'ryzen', name: 'Сборка на AMD Ryzen', modelPath: '/models/ryzen_pc.glb'}

    ]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log('Сервер запущен http://localhost:${PORT}');
});