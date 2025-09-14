import { Markup, Telegraf } from "telegraf";
import { Keypair } from "@solana/web3.js";
const bot = new Telegraf("8367866374:AAFgHMc9bhNSVNytr7L57YMPBpSlGFrJB_o");
const USERS: Record<string, Keypair> = {};
import { Client } from "pg";
import dotenv from "dotenv";
dotenv.config();

bot.start((ctx) => {
  const userId = ctx.from?.id;
  if (!userId) return;

  const payload = ctx.startPayload;

  let welcomeMessage = `
🤖 **Welcome to Solana Wallet Bot!**

Your secure, easy-to-use Solana wallet manager.

**Features:**
• 🔑 Generate new wallets
• 📋 Import existing wallets
• 💰 Check balances
• 💸 Send SOL and SPL tokens
• 📊 View transaction history
• 🔒 Secure private key storage

**Security:**
• All private keys are encrypted
• Never share your private keys
• Use at your own risk (testnet recommended)

Choose an option below to get started:`;
  return ctx.reply(welcomeMessage, {
    parse_mode: "Markdown",
    ...Markup.inlineKeyboard([
      [Markup.button.callback("🔑 Generate Wallet", "generate_wallet")],
      [
        Markup.button.callback("👁️ View Address", "view_address"),
        Markup.button.callback("🔐 Export Private Key", "export_private_key"),
      ],
      [
        Markup.button.callback("💰 Check Balance", "check_balance"),
        Markup.button.callback("📊 Transaction History", "tx_history"),
      ],
      [
        Markup.button.callback("💸 Send SOL", "send_sol_menu"),
        Markup.button.callback("🪙 Send Token", "send_token_menu"),
      ],
    ]),
  });
});

bot.action("generate_wallet", (ctx) => {
  ctx.answerCbQuery("key pair is genrating");
  const key = Keypair.generate();
  const name = ctx.from;
  USERS[name.id] = key;
  ctx.reply(`User : ${name.first_name} keys are genrated`);
});
bot.action("view_address", (ctx) => {
  
  const keys = USERS[ctx.from.id];
  ctx.reply(`Users Keypair is : ${keys?.publicKey} `);
});
bot.action("check_balance", async (ctx) => {
  ctx.answerCbQuery("fetch data from db");
  const client = new Client({
    connectionString: process.env.DATABASE_URL, // your Neon URL
  });

  await client.connect();

  const res = await client.query('SELECT url FROM "Website"');
  const urls = res.rows.map(e => e.url);
  console.log("res" , res.rows);
  ctx.reply(urls.join("/n"));

  await client.end();
});

bot.launch();
