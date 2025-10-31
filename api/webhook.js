export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { event, data } = req.body;

  if (event !== 'wallet.delegation.created') {
    return res.status(400).json({ error: 'Invalid event type' });
  }

  console.log('Received delegated share:', data);

  // Optional: Add logic to store or forward the encryptedDelegatedShare securely

  res.status(200).json({ status: 'Received delegated share' });
}
