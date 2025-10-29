import React, { useEffect, useState } from 'react';
import {
  Container, TextField, Grid, Card, CardContent, Typography
} from '@mui/material';

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error('Error fetching users:', err));
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container maxWidth="md" style={{ marginTop: '30px' }}>
      <Typography variant="h4" align="center" gutterBottom>
        👥 User Directory
      </Typography>

      <TextField
        fullWidth
        label="Search by name"
        variant="outlined"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: '20px' }}
      />

      <Grid container spacing={3}>
        {filteredUsers.map((user) => (
          <Grid item xs={12} sm={6} md={4} key={user.id}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: 3,
                '&:hover': { boxShadow: 6, transform: 'scale(1.03)' },
                transition: 'all 0.2s ease-in-out',
              }}
            >
              <CardContent>
                <Typography variant="h6" gutterBottom>{user.name}</Typography>
                <Typography variant="body2">📧 {user.email}</Typography>
                <Typography variant="body2">📞 {user.phone}</Typography>
                <Typography variant="body2">🏙️ {user.address.city}</Typography>
                <Typography variant="body2">💼 {user.company.name}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default App;
