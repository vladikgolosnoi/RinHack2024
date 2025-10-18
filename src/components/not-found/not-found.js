import React from 'react'
import './not-found.css'

const NotFound = () => {
    return (
        <div className='not-found'>
            <a>Ошибка, ничего не найдено!</a>
            <div>
                <span className='underline'>
                    <a>Перейти на главную</a>
                </span>
            </div>
        </div>
    );
};

export default NotFound