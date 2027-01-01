const mineflayer = require('mineflayer');

function createBot() {
  const bot = mineflayer.createBot({
    host: 'Tzinn1142.aternos.me',
    port: 22539,
    username: 'EH_UH_SHEREKIS',
    auth: 'offline',
    version: '26.1'
  });

  bot.on('spawn', () => console.log('[BOT] Entrou no mapa.'));

  const afk = setInterval(() => {
    if (!bot.entity) return;
    bot.setControlState('jump', true);
    setTimeout(() => bot.setControlState('jump', false), 500);
  }, 45000);

  bot.on('kicked', (reason) => console.log('[BOT] Kick:', reason));
  bot.on('error', (err) => console.log('[BOT] Erro:', err.message));
  bot.on('end', (reason) => {
    clearInterval(afk);
    console.log('[BOT] Caiu: ' + reason + '. Voltando em 25s...');
    setTimeout(createBot, 25000);
  });
}

createBot();
