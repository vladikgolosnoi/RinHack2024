import React from 'react';

const TabContent = ({ activeTab }) => {
    return (
        <div className="tab-content">
            {activeTab === 'achievements' && (
                <div className="info-item">
                    <h2>Достижения</h2>
                    <p>МО</p>
                </div>
            )}
            {activeTab === 'courses' && (
                <div className="info-item">
                    <h2>Курсы</h2>
                    <div className="course-item">
                        <h3>Пайтон для начинающих</h3>
                        <p>Краткий экскурс в язык, его основы</p>
                        <a href="#">Подробнее</a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TabContent;