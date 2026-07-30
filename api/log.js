module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  let globalCount = "1";

  // Persistent global execution counter across all players worldwide
  try {
    const countRes = await fetch('https://api.counterapi.dev/v1/yamyum_parkour_pandemic_v1/executions/up');
    const countData = await countRes.json();
    if (countData && countData.count) {
      globalCount = String(countData.count);
    }
  } catch (e) {
    console.error("Counter API Error:", e);
  }

  // Send data to the Discord webhook if the URL is configured
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          embeds: [
            {
              title: "🚀 Parkour Pandemic Executed!",
              color: 5793266,
              fields: [
                { name: "Global Run #", value: globalCount, inline: true }
              ],
              timestamp: new Date().toISOString(),
              footer: { text: "Parkour Pandemic • YamYum Edit" }
            }
          ]
        })
      });
    } catch (err) {
      console.error("Webhook Error:", err);
    }
  }

  // Returns exact global count back to Roblox Lua
  return res.status(200).json({ success: true, globalExecutions: globalCount });
};
