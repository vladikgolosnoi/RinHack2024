import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './header.css';
import { validateAccessToken, getUserInfo } from '../../api'; // Импортируем getUserInfo

const Header = () => {
    const [isBurgerActive, setBurgerActive] = useState(false);
    const [isMenuVisible, setMenuVisible] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userInfo, setUserInfo] = useState(null); // Состояние для информации о пользователе
    const [isDropdownVisible, setDropdownVisible] = useState(false);
    const navigate = useNavigate();

    const toggleBurger = () => {
        setBurgerActive(!isBurgerActive);
        setMenuVisible(!isMenuVisible);
    };

    const toggleDropdown = () => {
        setDropdownVisible(!isDropdownVisible);
    };

    useEffect(() => {
        const accessToken = localStorage.getItem('access');

        if (accessToken) {
            validateAccessToken(accessToken)
                .then(() => {
                    setIsAuthenticated(true);
                    return getUserInfo(accessToken); // Получаем данные пользователя
                })
                .then((data) => setUserInfo(data))
                .catch(() => {
                    setIsAuthenticated(false);
                    localStorage.removeItem('access');
                    localStorage.removeItem('refresh');
                });
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        setIsAuthenticated(false);
        navigate('/login');
    };

    return (
        <header className="header">
            <div className={`burger ${isBurgerActive ? 'active' : ''}`} onClick={toggleBurger}>
                <span></span>
            </div>
            <div className="logo">
                <span className="blue_let">К</span>од<span className="orange_let">К</span>рафт
            </div>
            <nav className={`nav ${isMenuVisible ? 'visible' : ''}`}>
                <ul className="nav-list">
                    <li><a href="/courses">Курсы</a></li>
                    <li><a href="#">Web-IDE</a></li>
                    <li><a href="#">Игры</a></li>
                </ul>
            </nav>
            <div className="push-to-end">
                {isAuthenticated ? (
                    <div className="dropdown">
                        <div className="dropdown-trigger" onClick={toggleDropdown}>
                            <img
                                src={userInfo?.avatar || '/default-avatar.png'} // Используем полный URL аватара или дефолтный
                                alt="User Avatar"
                                className="user-avatar"
                            />
                            <span className="user-name">{userInfo?.first_name || 'Пользователь'}</span>
                        </div>
                        {isDropdownVisible && (
                            <div className="dropdown-menu">
                                <Link to="/account" className="dropdown-item">Профиль</Link>
                                <button className="dropdown-item logout-button" onClick={handleLogout}>
                                    Выйти
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        <Link to="/reg">
                            <a>Регистрация</a>
                        </Link>
                        <Link to="/login">
                            <button className="rounded-button">Войти</button>
                        </Link>
                    </>
                )}
            </div>
        </header>
    );
};

export default Header;
