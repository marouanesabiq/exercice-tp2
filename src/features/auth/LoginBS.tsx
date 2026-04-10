import { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from './authSlice';
import type { RootState } from '../../store';
import api from '../../api/axios';

export default function LoginBS() {
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state: RootState) => state.auth);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        dispatch(loginStart());
        try {
            const { data: users } = await api.get(`/users?email=${email}`);
            if (users.length === 0 || users[0].password !== password) {
                dispatch(loginFailure('Email ou mot de passe incorrect'));
                return;
            }
            const { password: _, ...user } = users[0];
            
            // Génération d'un faux token JWT
            const fakeToken = btoa(JSON.stringify({
                userId: user.id,
                email: user.email,
                role: 'admin',
                exp: Date.now() + 3600000 // expire dans 1h
            }));

            dispatch(loginSuccess({ user, token: fakeToken }));
        } catch {
            dispatch(loginFailure('Erreur serveur'));
        }
    }

    return (
        <Container className="d-flex justify-content-center align-items-center" style={{ height: '100vh', backgroundColor: '#f0f0f0' }}>
            <Card style={{ maxWidth: 400, width: '100%' }}>
                <Card.Body className="d-flex flex-column gap-3 p-4">
                    <Card.Title className="text-center fw-bold fs-3" style={{ color: '#1B8C3E' }}>TaskFlow</Card.Title>
                    <p className="text-center text-muted m-0">Connectez-vous pour continuer</p>
                    {error && <Alert variant="danger">{error}</Alert>}
                    
                    <Form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                        <Form.Group>
                            <Form.Control type="email" placeholder="Email" value={email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} required />
                        </Form.Group>
                        <Form.Group>
                            <Form.Control type="password" placeholder="Mot de passe" value={password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} required />
                        </Form.Group>
                        <Button type="submit" className="w-100 border-0" disabled={loading} style={{ backgroundColor: '#1B8C3E' }}>
                            {loading ? 'Connexion...' : 'Se connecter'}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
}
