app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'sunil' && password === '1234') {
    const token = createToken({ username });
    return res.json({ token });
  }

  res.status(401).json({ message: 'Wrong login' });
});
