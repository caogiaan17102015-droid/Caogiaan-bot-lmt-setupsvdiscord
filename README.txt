CAOGIAAN DISCORD BOT - HUONG DAN

1. Tao bot:
   - Mo https://discord.com/developers/applications
   - New Application -> dat ten CAOGIAAN
   - Tab Bot -> Add Bot -> Reset Token / Copy Token
   - Bat SERVER MEMBERS INTENT va MESSAGE CONTENT INTENT
   - KHONG gui token cho bat ky ai, khong dan token vao chat.

2. Moi bot vao server:
   - OAuth2 -> URL Generator
   - Chon scope: bot
   - Chon permissions: Manage Channels, View Channels, Send Messages,
     Embed Links, Read Message History
   - Mo link tao ra va them bot vao server.

3. Chay tren web host:
   - Tao project Node.js tren dich vu host ho tro Background Worker.
   - Tai len package.json va index.js.
   - Cai dependencies bang lenh: npm install
   - Them Secret/Environment Variable:
       DISCORD_TOKEN = token bot
   - Start command: npm start

4. Trong Discord:
   - Cap cho bot quyen Manage Channels.
   - Bat Developer Portal > Bot > Privileged Gateway Intents:
     Server Members Intent va Message Content Intent.
   - Go !setupdiscord trong server.
   - Bot chi cho thanh vien co quyen Manage Server chay lenh.

LUU Y:
- Bot se bo qua kenh/danh muc da ton tai, tranh tao trung.
- Khong xoa cac kenh cu.
- Chay bot lien tuc can host worker luon hoat dong; mot so host co the tinh phi.
- Khong chia se DISCORD_TOKEN. Neu lo token, hay reset token trong Developer Portal.
