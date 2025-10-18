import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './newmenu.css'



const NewMenu = ({ isVisible, onClose }) => {

    const navigate = useNavigate();

    const redirToMain = () => {
    navigate("/main");
};
    return (
        
        <div className={`new-menu ${isVisible ? 'visible' : ''}`}>
            <ul className="new-menu-list">
                <li><a href="#" onClick={onClose}>Статьи</a></li>
                <li><a href="/ide" onClick={onClose}>Web-IDE</a></li>
                <li><a href="/chats" onClick={onClose}>Мессенджер</a></li>
                <li><a href="#" onClick={onClose}>Игры</a></li>
                <li><a href="#" onClick={onClose}>AI-помощник</a></li>
                <div className='buttons'>
                    <div className='push-to-end1'>
                        <Link to="/login"><button onClick={onClose} className="rounded-button-blue">Войти</button></Link>
                        <Link to="/registration"><button onClick={onClose} className="rounded-button-red">Регистрация</button></Link> 
                    </div>
                </div>
                {/* <li><button onClick={onClose} className='rounded-button'>Закрыть</button></li> */}
            </ul>
        </div>
    );
};

export default NewMenu;