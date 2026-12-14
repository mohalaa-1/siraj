import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar.js';
import Footer from './components/Footer/Footer.js';
import { Button, Empty } from './components/common/UI.js';
import Home from './pages/Home/Home.js';
import Login from './pages/Login/Login.js';
import Register from './pages/Register/Register.js';
import Courses from './pages/Courses/Courses.js';
import CourseDetails from './pages/CourseDetails/CourseDetails.js';
import Teachers, { TeacherProfile } from './pages/Teachers/Teachers.js';
import StudentDashboard, { Learning } from './pages/StudentDashboard/StudentDashboard.js';
import TeacherDashboard from './pages/TeacherDashboard/TeacherDashboard.js';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard.js';
import { load, save, userOf } from './services/storageService.js';
import { tr, go } from './scripts/helpers.js';
function CourseRoute(props) { const loc = useLocation(); return React.createElement(Courses, { key: loc.search, ...props }); }
class ScrollRoute extends React.Component {
    componentDidMount() { this.last = window.location.hash.split('?')[0]; this.change = () => { const next = window.location.hash.split('?')[0]; if (next !== this.last) {
        window.scrollTo(0, 0);
        this.last = next;
    } }; window.addEventListener('hashchange', this.change); }
    componentWillUnmount() { window.removeEventListener('hashchange', this.change); }
    render() { return null; }
}
export default class App extends React.Component {
    constructor() {
        super(...arguments);
        this.state = { data: load() };
        this.update = data => { save(data); this.setState({ data }); };
        this.logout = () => { this.update({ ...this.state.data, session: null }); go('/'); };
    }
    componentDidMount() { this.sync(); }
    componentDidUpdate() { this.sync(); }
    sync() { document.documentElement.lang = this.state.data.lang; document.documentElement.dir = this.state.data.lang === 'ar' ? 'rtl' : 'ltr'; }
    render() { const state = this.state.data, lang = state.lang, user = userOf(state), props = { lang, state, user, update: this.update, onLogout: this.logout }; const guard = (role, Page) => user?.role === role ? React.createElement(Page, { ...props }) : React.createElement("main", { className: "container section" },
        React.createElement(Empty, { lang: lang, text: tr(lang, 'هذه الصفحة تتطلب حساباً مناسباً', 'This page requires the appropriate account'), action: React.createElement(Button, { to: user ? '/dashboard/' + user.role : '/login' }, tr(lang, user ? 'لوحة التحكم' : 'تسجيل الدخول', user ? 'Your dashboard' : 'Log in')) })); return React.createElement(React.Fragment, null,
        React.createElement(ScrollRoute, null),
        React.createElement(Navbar, { lang: lang, user: user, onLanguage: () => this.update({ ...state, lang: lang === 'ar' ? 'en' : 'ar' }), onLogout: this.logout }),
        React.createElement(Routes, null,
            React.createElement(Route, { path: "/", element: React.createElement(Home, { ...props }) }),
            React.createElement(Route, { path: "/login", element: React.createElement(Login, { ...props }) }),
            React.createElement(Route, { path: "/register", element: React.createElement(Register, { ...props }) }),
            React.createElement(Route, { path: "/courses", element: React.createElement(CourseRoute, { ...props }) }),
            React.createElement(Route, { path: "/course/:id", element: React.createElement(CourseDetails, { ...props }) }),
            React.createElement(Route, { path: "/teachers", element: React.createElement(Teachers, { ...props }) }),
            React.createElement(Route, { path: "/teacher/:id", element: React.createElement(TeacherProfile, { ...props }) }),
            React.createElement(Route, { path: "/dashboard/student", element: guard('student', StudentDashboard) }),
            React.createElement(Route, { path: "/dashboard/teacher", element: guard('teacher', TeacherDashboard) }),
            React.createElement(Route, { path: "/dashboard/admin", element: guard('admin', AdminDashboard) }),
            React.createElement(Route, { path: "/learn/:id", element: React.createElement(Learning, { ...props }) }),
            React.createElement(Route, { path: "*", element: React.createElement("main", { className: "container section" },
                    React.createElement(Empty, { lang: lang, text: tr(lang, 'الصفحة غير موجودة', 'Page not found'), action: React.createElement(Button, { to: "/" }, tr(lang, 'الرئيسية', 'Home')) })) })),
        React.createElement(Footer, { lang: lang })); }
}
