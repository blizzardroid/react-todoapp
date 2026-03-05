import { useDispatch, useSelector} from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {registerUser} from './authSlice';
import { useState } from 'react';



export function  Register() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const error = useSelector(state => state.auth.error);

    const handleRegister = async (e) => {
        e.preventDefault();
        const resultAction = await dispatch(registerUser({name,  email, password }));
        if (registerUser.fulfilled.match(resultAction)) {
            navigate('/');
        }
    };

    return (
        <div>
            <h2>Register Page</h2>
            <form onSubmit={handleRegister}>
                <input
                    className="form-control mb-2"
                    type="name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Name"
                    required
                />
                <input
                    className="form-control mb-2"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                />
                <input
                    className="form-control mb-2"
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                />
                <button className="btn btn-primary" type="submit">Register</button>
                {error && (
                    <div className="alert alert-danger mt-2" role="alert">
                        {error}
                    </div>
                )}
            </form>
        </div>
    );


}