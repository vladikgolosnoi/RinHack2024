import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './header.css';
import NewMenu from './NewMenu'; // Импортируем новый компонент меню

const Header = () => {
    const [isBurgerActive, setBurgerActive] = useState(false);
    const [isNewMenuVisible, setNewMenuVisible] = useState(false);

    const toggleBurger = () => {
        setBurgerActive(!isBurgerActive);
        setNewMenuVisible(!isNewMenuVisible);
    };

    const navigate = useNavigate();

    const redirToReg = () => {
        navigate('/reg');
        toggleBurger();
    };
    
    const redirToLog = () => {
        navigate('/login');
        toggleBurger();
    };

    const redirToMain = () => {
        navigate('/');
    };

    return (
        <body>
            <NewMenu isVisible={isNewMenuVisible} onClose={toggleBurger} />
            <title>Мое Супер Приложение</title>
            <header className="header">
                <div 
                    className={`burger ${isBurgerActive ? 'active' : ''}`}
                    onClick={toggleBurger}
                >
                    <span></span>
                </div>        
                <div onClick={redirToMain} className="logo"><span className='blue_let'>К</span>од<span className='orange_let'>К</span>рафт</div>
                <nav className={`nav ${isNewMenuVisible ? 'hidden' : ''}`}>
                    <ul className="nav-list">
                        <li><a href="#">Статьи</a></li>
                        <li><a href="/ide">Web-IDE</a></li>
                        <li><a href="/chats">Мессенджер</a></li>
                        <li><a href="/games">Игры</a></li>
                        <div className='hideble'>
                            <button onClick={redirToLog} className='rounded-button'>Вход</button>
                            <button onClick={redirToReg} className='rounded-button-red'>Регистрация</button>
                        </div>
                    </ul>
                </nav>
                <div className='push-to-end'>
                    <Link to="/registration"><a>Регистрация</a></Link>
                    <Link to="/login"><button className="rounded-button">Войти</button></Link>
                </div>
                
            </header>
            <button className="floating-button">?</button>
            {/* <div className='floatt'></div> */}
        </body>
    );
};

export default Header;