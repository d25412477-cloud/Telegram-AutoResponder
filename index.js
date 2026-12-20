require("dotenv").config();

const TelegramBot = require("node-telegram-bot-api");

const token = process.env.BOT_TOKEN;
const replyText = process.env.REPLY_TEXT || "Привет! Сейчас не могу ответить, напишу позже.";

if (!token) {
  console.error("Не указан BOT_TOKEN в настройках.");
  process.exit(1);
}

const bot = new TelegramBot(token);

bot.on("business_message", async (msg) => {
  if (process.env.AUTO_REPLY !== "true") return;
  if (!msg.business_connection_id) return;

  try {
    await bot.sendMessage(msg.chat.id, replyText, {
      business_connection_id: msg.business_connection_id
    });
    console.log("Автоответ отправлен");
  } catch (err) {
    console.error("Ошибка отправки:", err.message);
  }
});

bot.on("polling_error", (err) => console.error(err.message));

bot.startPolling({
  allowed_updates: ["business_message"]
});

console.log("Автоответчик запущен!");
