// components/login/login.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './login.css';

const Login = () => {
    const [phoneNumber, setPhoneNumber] = useState('+7');
    const [isFormSubmitted, setIsFormSubmitted] = useState(false);
    const [verificationCode, setVerificationCode] = useState('');

    const handlePhoneNumberChange = (event) => {
        const inputValue = event.target.value;
        if ((inputValue.startsWith('+7') || inputValue.startsWith('+8')) && /^\+\d*$/.test(inputValue)) {
            setPhoneNumber(inputValue);
        }
    };

    const handleVerificationCodeChange = (event) => {
        setVerificationCode(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        // Проверка на пустоту номера телефона
        if (phoneNumber.trim() === '+7' || phoneNumber.trim() === '') {
            console.log('Номер телефона не может быть пустым или равен "+7"');
            return;
        }
        // Здесь можно добавить логику для обработки отправки формы
        console.log('Номер телефона:', phoneNumber);
        setIsFormSubmitted(true);
    };

    const handleLogout = () => {
        setIsFormSubmitted(false);
        setPhoneNumber('+7');
        setVerificationCode('');
    };

    return (
        <div className="login">
            <div className='login-form'>
                <h2>Войти</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="phoneNumber">Номер телефона:</label>
                        <input
                            type="text"
                            id="phoneNumber"
                            name="phoneNumber"
                            value={phoneNumber}
                            onChange={handlePhoneNumberChange}
                            placeholder="+7"
                            required
                            disabled={isFormSubmitted}
                        />
                    </div>
                    {isFormSubmitted && (
                        <div className="form-group">
                            <label htmlFor="verificationCode">Код подтверждения:</label>
                            <input
                                type="number"
                                id="verificationCode"
                                name="verificationCode"
                                value={verificationCode}
                                onChange={handleVerificationCodeChange}
                                placeholder="Введите код"
                                required
                                pattern="[0-9]*"
                            />
                        </div>
                    )}
                    <button type="submit" className="rounded-button" onClick={isFormSubmitted ? handleLogout : null}>
                        {isFormSubmitted ? 'Войти' : 'Отправить код'}
                    </button>
                    <div className='bot_button'>
                        <a>Нет аккаунта?</a> <br/> <Link to="/registration" className='underline'>Зарегистрироваться</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;