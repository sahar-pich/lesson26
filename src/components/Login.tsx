import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate('/dashboard');
    }

    return (
        <>
            <h1>Login</h1>
            <button onClick={handleLogin} style={{ "marginRight": '1rem' }}>Login</button>
            <button onClick={() => navigate('/')}>Back</button>
        </>
    )
}

export default Login;