const {configured, validDate, blockedDates, updateDates, adminAuthorized} = require('../lib/availability');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!['GET', 'POST'].includes(req.method)) return res.status(405).json({error: 'Method not allowed.'});
  if (!process.env.ADMIN_AVAILABILITY_TOKEN) return res.status(503).json({error: 'Availability administration is unavailable.'});
  if (!adminAuthorized(req.headers['x-admin-password'])) return res.status(401).json({error: 'Invalid access key.'});

  try {
    if (req.method === 'GET') {
      return res.status(200).json({ok: true, storageConfigured: configured(), blockedDates: await blockedDates()});
    }
    const {action, dates} = req.body || {};
    if (!['block', 'unblock'].includes(action) || !Array.isArray(dates) ||
        dates.length < 1 || dates.length > 366 || !dates.every(date => typeof date === 'string' && validDate(date))) {
      return res.status(400).json({error: 'Choose a valid date or date range.'});
    }
    return res.status(200).json({ok: true, blockedDates: await updateDates(action, dates)});
  } catch (error) {
    console.error('Availability API failed:', error.name);
    return res.status(500).json({error: 'Availability could not be updated.'});
  }
};
