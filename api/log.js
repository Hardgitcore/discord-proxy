module.exports = async (req, res) => {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  let globalCount = "1";

  // Increment and fetch the persistent global execution counter
  try {
    const countRes = await fetch('https://api.counterapi.dev/v1/yamyum_parkour_pandemic_v1/executions/up');
    const countData = await countRes.json();
    if (countData && countData.count) {
      globalCount = String(countData.count);
    }
  } catch (e) {
    console.error("Counter API Error:", e);
  }

  // Returns the global count back to your application
  return res.status(200).json({ success: true, globalExecutions: globalCount });
};
