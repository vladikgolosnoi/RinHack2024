import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/header/header';
import Main from './components/main/main';
import Login from './components/login/login';
import NotFound from './components/not-found/not-found';
import Account from './components/account/account';
import Registration from './components/registration/reg';
import Courses from './components/courses/Courses';
import CourseDetail from "./components/courses/CourseDetail";
import CourseSteps from './components/courses/CoursesSteps'; // Этапы курса
import StepDetail from './components/courses/StepDetail'; // Детали этапа

function App() {
    const userToken = localStorage.getItem('access'); // Получаем токен из localStorage

    return (
        <Router>
            <div className="App">
                <Header />
                <Routes>
                    <Route path="*" element={<NotFound />} />
                    <Route path="/" element={<Main />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/reg" element={<Registration />} />
                    <Route path="/account" element={<Account />} />
                    <Route path="/courses" element={<Courses />} />
                    <Route path="/courses/:id" element={<CourseDetail token={userToken} />} />
                    <Route path="/courses/:courseId/steps" element={<CourseSteps token={userToken} />} />
                    <Route path="/courses/:courseId/steps/:stepId" element={<StepDetail token={userToken} />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
