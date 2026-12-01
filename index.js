require("dotenv").config();
const {
  Client, GatewayIntentBits, ChannelType, PermissionFlagsBits,
  EmbedBuilder
} = require("discord.js");

const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error("Thieu DISCORD_TOKEN. Hay tao Secret DISCORD_TOKEN tren web host.");
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const layout = [
  {
    name: "👋・CHÀO & TẠM BIỆT",
    channels: [
      { name: "👋・welcome", type: "text", topic: "Chào mừng thành viên mới đến với server!" },
      { name: "🤝・bye-bye", type: "text", topic: "Thông báo thành viên rời server." }
    ]
  },
  {
    name: "📜・NỘI QUY",
    channels: [
      { name: "📜・quy-tac-server", type: "text", topic: "Vui lòng đọc nội quy server." }
    ]
  },
  {
    name: "📢・THÔNG BÁO",
    channels: [
      { name: "📣・thong-bao-update", type: "text", topic: "Thông báo cập nhật server." },
      { name: "🔗・link-game", type: "text", topic: "Chia sẻ liên kết game chính thức." },
      { name: "🎮・thong-bao-game", type: "text", topic: "Tin tức và sự kiện game." }
    ]
  },
  {
    name: "💬・KHU CHAT",
    channels: [
      { name: "💬・chat-chung", type: "text", topic: "Trò chuyện cùng mọi người." },
      { name: "🤝・gop-y", type: "text", topic: "Góp ý để server tốt hơn." },
      { name: "🚨・to-cao", type: "text", topic: "Báo cáo vấn đề cho ban quản trị." },
      { name: "📷・media", type: "text", topic: "Chia sẻ ảnh và video phù hợp." }
    ]
  },
  {
    name: "🎮・MENU GAME",
    channels: [
      { name: "🎮・menu-game", type: "text", topic: "Thông tin và hướng dẫn game." },
      { name: "🎭・xin-role", type: "text", topic: "Chọn vai trò trong server." }
    ]
  },
  {
    name: "🕹️・TRÒ CHƠI",
    channels: [
      { name: "🧩・do-vui", type: "text", topic: "Câu đố và trò chơi vui." },
      { name: "🎣・cau-ca", type: "text", topic: "Khu trò chuyện về câu cá trong game." }
    ]
  },
  {
    name: "🎫・HỖ TRỢ",
    channels: [
      { name: "🎫・ticket-ho-tro", type: "text", topic: "Liên hệ đội ngũ quản trị để được hỗ trợ." }
    ]
  },
  {
    name: "🔊・KÊNH ĐÀM THOẠI",
    channels: [
      { name: "🔊・TREO 1", type: "voice" },
      { name: "🔊・TREO 2", type: "voice" },
      { name: "🔊・TREO 3", type: "voice" },
      { name: "🔊・TREO 4", type: "voice" },
      { name: "⚔️・WAR 1", type: "voice" },
      { name: "⚔️・WAR 2", type: "voice" },
      { name: "⚔️・WAR 3", type: "voice" },
      { name: "⚔️・WAR 4", type: "voice" }
    ]
  }
];

async function findOrCreateCategory(guild, name) {
  let category = guild.channels.cache.find(
    c => c.type === ChannelType.GuildCategory && c.name === name
  );
  if (!category) {
    category = await guild.channels.create({
      name,
      type: ChannelType.GuildCategory
    });
  }
  return category;
}

async function setupServer(guild) {
  const created = [];
  for (const group of layout) {
    const category = await findOrCreateCategory(guild, group.name);
    for (const item of group.channels) {
      const type = item.type === "voice"
        ? ChannelType.GuildVoice
        : ChannelType.GuildText;

      let channel = guild.channels.cache.find(
        c => c.name === item.name && c.parentId === category.id
      );

      if (!channel) {
        channel = await guild.channels.create({
          name: item.name,
          type,
          parent: category.id,
          ...(item.topic ? { topic: item.topic } : {})
        });
        created.push(channel.name);
      }
    }
  }

  const embed = new EmbedBuilder()
    .setColor(0x8b5cf6)
    .setTitle("✅ CAOGIAAN ĐÃ SETUP SERVER!")
    .setDescription(
      "Đã kiểm tra và tạo các danh mục/kênh còn thiếu theo mẫu.\n\n" +
      "👋 Welcome & Bye-bye\n📜 Nội quy\n📢 Thông báo\n💬 Khu chat\n" +
      "🎮 Menu game\n🕹️ Trò chơi\n🎫 Hỗ trợ\n🔊 Kênh đàm thoại"
    )
    .setFooter({ text: `CAOGIAAN • ${created.length} kênh mới được tạo` })
    .setTimestamp();

  return embed;
}

client.once("ready", () => {
  console.log(`CAOGIAAN đã online: ${client.user.tag}`);
});

client.on("messageCreate", async message => {
  if (!message.guild || message.author.bot) return;
  if (message.content.trim().toLowerCase() !== "!setupdiscord") return;

  if (!message.member.permissions.has(PermissionFlagsBits.ManageGuild)) {
    return message.reply("❌ Bạn cần quyền **Quản lý máy chủ** để sử dụng lệnh này.");
  }

  const me = message.guild.members.me;
  if (!me.permissions.has(PermissionFlagsBits.ManageChannels)) {
    return message.reply("❌ Bot cần quyền **Quản lý kênh**. Hãy cấp quyền rồi thử lại.");
  }

  await message.reply("⏳ CAOGIAAN đang tạo cấu trúc server, vui lòng đợi...");
  try {
    const embed = await setupServer(message.guild);
    await message.channel.send({ embeds: [embed] });
  } catch (error) {
    console.error(error);
    await message.channel.send(
      "❌ Setup chưa hoàn tất. Hãy kiểm tra quyền Quản lý kênh và thử lại."
    );
  }
});

client.on("guildMemberAdd", async member => {
  const channel = member.guild.channels.cache.find(
    c => c.name.includes("welcome") && c.isTextBased()
  );
  if (!channel) return;
  const embed = new EmbedBuilder()
    .setColor(0x22c55e)
    .setTitle("👋 CHÀO MỪNG THÀNH VIÊN MỚI!")
    .setDescription(`Xin chào ${member}!\nChào mừng bạn đến với **${member.guild.name}**.\nHãy đọc nội quy và cùng vui chơi nhé!`)
    .setThumbnail(member.user.displayAvatarURL())
    .setTimestamp();
  channel.send({ embeds: [embed] }).catch(console.error);
});

client.on("guildMemberRemove", async member => {
  const channel = member.guild.channels.cache.find(
    c => c.name.includes("bye-bye") && c.isTextBased()
  );
  if (!channel) return;
  const embed = new EmbedBuilder()
    .setColor(0xef4444)
    .setTitle("👋 THÀNH VIÊN ĐÃ RỜI SERVER")
    .setDescription(`**${member.user.username}** đã rời khỏi **${member.guild.name}**.`)
    .setTimestamp();
  channel.send({ embeds: [embed] }).catch(console.error);
});

client.login(token);
