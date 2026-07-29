export default async function handler(req, res) {
  // Only allow POST requests from your script
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Parse player details sent from Roblox
  const { username, userId } = req.body || {};
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    return res.status(500).json({ error: 'Webhook URL missing in environment variables.' });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        embeds: [
          {
            title: "🚀 Parkour Pandemic Executed!",
            color: 5793266, // Blurple color
            fields: [
              {
                name: "Player Name",
                value: String(username || "Unknown"),
                inline: true,
              },
              {
                name: "User ID",
                value: String(userId || "Unknown"),
                inline: true,
              },
            ],
            timestamp: new Date().toISOString(),
            footer: {
              text: "Parkour Pandemic • YamYum Edit",
            },
          },
        ],
      }),
    });

    if (!response.ok) {
      return res.status(500).json({ error: 'Discord webhook rejected request.' });
    }

    return res.status(200).json({ success: true, message: 'Log sent!' });
  } catch (err) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
