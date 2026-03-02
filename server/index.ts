import express from 'express';
import { GoblinEngine } from '../ai_engine/engine';

const app = express();
const engine = new GoblinEngine();
app.use(express.json());

app.post('/chat', (req, res) => {
  const input: string = req.body?.input ?? '';
  const reply = engine.respond(
    input,
    'default',
    { username: 'api-user', preferredTone: 'friendly', xp: 0, level: 1 },
    []
  );
  res.json(reply);
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Goblin server running on ${port}`);
});
