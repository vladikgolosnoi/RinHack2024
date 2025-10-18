import React from 'react';
import './chat.css';

const Chat = () => {
    return (
        <div className='main_section'>
            <div className='main_box'>
                <div className='column'>   
                    <div className='chat_list'>
                        <div className='chat highest selected'>
                            <h2 className='chat_title'>No Name Chat</h2>
                            {/* <a className='last_message'></a> */}
                        </div>
                        <div className='chat'>
                            <h2 className='chat_title'>Python Chat</h2>
                            {/* <a className='last_message'></a> */}
                        </div>
                        <div className='chat'>
                            <h2 className='chat_title'>Мобильщики</h2>
                            {/* <a className='last_message'></a> */}
                        </div>
                        <div className='chat'>
                            <h2 className='chat_title'>C#-чат</h2>
                            {/* <a className='last_message'></a> */}
                        </div>
                    </div>
                </div>
                <div className='chat_content'>
                    
                </div>
            </div>
        </div>
    );
};

export default Chat;