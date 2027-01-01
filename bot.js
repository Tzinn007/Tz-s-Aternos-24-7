const mineflayer = require('mineflayer');

const HOST = 'Tzinn1142.aternos.me';
const PORT = 22539; // troque pela porta real do seu server

function createBot() {
  const bot = mineflayer.createBot({
    host: HOST,
    port: PORT,
    username: 'Raboot_356',
    version: false
  });

  let routine = null;

  bot.on('login', () => console.log('[NPC] Conectado ao servidor.'));

  bot.on('spawn', () => {
    console.log('[NPC] Bot apareceu no mapa.');
    // Se o server pedir senha, descomente:
    // setTimeout(() => bot.chat('/login SUA_SENHA'), 4000);

    if (routine) clearInterval(routine);
    routine = setInterval(async () => {
      if (!bot.entity) return;
      try {
        const chestBlock = bot.findBlock({
          matching: bot.registry.blocksByName.chest.id,
          maxDistance: 5
        });

        if (chestBlock) {
          const chest = await bot.openContainer(chestBlock);
          await new Promise(r => setTimeout(r, 2000));
          chest.close();
          console.log('[NPC] Baú aberto e fechado.');
        } else {
          console.log('[NPC] Nenhum baú perto.');
        }

        await new Promise(r => setTimeout(r, 1000));
        bot.setControlState('jump', true);
        setTimeout(() => bot.setControlState('jump', false), 500);
      } catch (err) {
        console.log([NPC] Erro no ciclo: ${err.message});
      }
    }, 45000);
  });

  bot.on('end', (reason) => {
    if (routine) clearInterval(routine);
    console.log([NPC] Desconectado: ${reason}. Tentando de novo em 25s...);
    setTimeout(createBot, 25000);
  });

  bot.on('error', (err) => console.log([NPC] Erro de rede: ${err}));
}

createBot();
