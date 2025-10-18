// App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Header from './components/header/header'; // Импортируем компонент Header
import Main from './components/main/main';
import Login from './components/login/login'; // Импортируем компонент Login
import NotFound from './components/not-found/not-found';
import Account from './components/account/account';
import Registration from './components/registration/reg';
import Chat from './components/chat/chat';
import Ide from './components/ide/ide';
import Games from './components/games/games';
import GamesPage from './components/games-page/games';

function App() {
    return (
        <Router>
            <div className="App">
                <Header />
                <Routes>
                    <Route path="*" element={<NotFound />} />
                    <Route path="/" element={<Main />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/registration" element={<Registration />} />
                    <Route path='/account' element={<Account />}/>
                    <Route path='/chats' element={<Chat />}/>
                    <Route path='/ide' element={<Ide />}/>
                    <Route path='/games' element={<GamesPage />}/>
                    <Route path="/games/:gameName" element={<Games />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;