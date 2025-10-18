import React from 'react';

const Tabs = ({ activeTab, onChange }) => {
    return (
        <div className="tabs">
            <button
                className={activeTab === 'achievements' ? 'active' : ''}
                onClick={() => onChange('achievements')}
            >
                Достижения
            </button>
            <button
                className={activeTab === 'courses' ? 'active' : ''}
                onClick={() => onChange('courses')}
            >
                Курсы
            </button>
        </div>
    );
};

export default Tabs;