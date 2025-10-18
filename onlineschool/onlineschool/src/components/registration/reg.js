// src/components/registration/reg.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './reg.css';

const Registration = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [middleName, setMiddleName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('+7');
    const [verificationCode, setVerificationCode] = useState('');
    const [isFormSubmitted, setIsFormSubmitted] = useState(false);

    const handleFirstNameChange = (event) => {
        setFirstName(event.target.value);
    };

    const handleLastNameChange = (event) => {
        setLastName(event.target.value);
    };

    const handleMiddleNameChange = (event) => {
        setMiddleName(event.target.value);
    };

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
        setFirstName('');
        setLastName('');
        setMiddleName('');
    };

    return (
        <div className="registration">
            <div className='registration-form'>
                <h2>Регистрация</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="firstName">Имя:</label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={firstName}
                            onChange={handleFirstNameChange}
                            placeholder="Введите имя"
                            required
                            disabled={isFormSubmitted}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="lastName">Фамилия:</label>
                        <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={lastName}
                            onChange={handleLastNameChange}
                            placeholder="Введите фамилию"
                            required
                            disabled={isFormSubmitted}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="middleName">Отчество:</label>
                        <input
                            type="text"
                            id="middleName"
                            name="middleName"
                            value={middleName}
                            onChange={handleMiddleNameChange}
                            placeholder="Введите отчество"
                            required
                            disabled={isFormSubmitted}
                        />
                    </div>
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
                        Уже есть аккаунт?<Link to="/login" className='underline'> Войти</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Registration;