import React from 'react';
import './account.css';
import userImage from '../../img/user.png';

const Account = () => {
    return (
        <div className='main_section'>
            <div className='profile'>
                <div className='user_info'>
                    <img src={userImage} alt="User" className="user-image"/>
                    <a>Рашидов Дамир Хаганович</a>
                    <a2>Обучающийся</a2>
                    <br/>
                    <br/>
                    <div className='text_info'><a2>UUID: 123000</a2></div>
                    <div className='text_info'><a2>Пароль для родителей: 5621238</a2></div>
                    <div className='text_info'><a2>Преподаватель: Наливайко Е.П.</a2></div>
                </div>
                <div className='br_point'>
                    <br/>
                    <br/>
                </div>
                <div className='comp_bar'>
                    <div className='comp_header'>
                        <a>Достижения</a>
                        <a>Курсы</a>
                    </div>
                    <div className='comp_content'>
                        
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Account;