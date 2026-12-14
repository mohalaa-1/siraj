import React from 'react';
import { Link } from 'react-router-dom';
import { Brand, Button, Icon } from '../common/UI.js';
import { tr, pick } from '../../scripts/helpers.js';
export default class Navbar extends React.Component {
    constructor() {
        super(...arguments);
        this.state = { open: false };
    }
    render() { const { lang, user, onLanguage, onLogout } = this.props; const t = (a, b) => tr(lang, a, b); const close = () => this.setState({ open: false }); return React.createElement("header", { className: "navbar" },
        React.createElement("div", { className: "container nav-inner" },
            React.createElement(Brand, null),
            React.createElement("button", { className: "icon-btn mobile-toggle", onClick: () => this.setState({ open: !this.state.open }), "aria-label": "Menu", "aria-expanded": this.state.open },
                React.createElement(Icon, { name: this.state.open ? 'x' : 'menu' })),
            React.createElement("nav", { className: 'nav-links ' + (this.state.open ? 'open' : ''), onClick: close },
                React.createElement(Link, { to: "/" }, t('الرئيسية', 'Home')),
                React.createElement(Link, { to: "/courses" }, t('الدورات', 'Courses')),
                React.createElement(Link, { to: "/teachers" }, t('المعلمون', 'Teachers')),
                user && React.createElement(Link, { to: '/dashboard/' + user.role }, t('لوحة التحكم', 'Dashboard'))),
            React.createElement("div", { className: "nav-actions" },
                React.createElement("button", { className: "language-switch", onClick: onLanguage },
                    React.createElement(Icon, { name: "globe", size: 17 }),
                    lang === 'ar' ? 'EN' : 'العربية'),
                user ? React.createElement(React.Fragment, null,
                    React.createElement(Link, { className: "nav-user", to: '/dashboard/' + user.role },
                        React.createElement(Icon, { name: "user", size: 17 }),
                        pick(lang, user, 'name')),
                    React.createElement("button", { className: "icon-btn", onClick: onLogout, "aria-label": t('خروج', 'Logout') },
                        React.createElement(Icon, { name: "logout" }))) : React.createElement(React.Fragment, null,
                    React.createElement(Button, { variant: "ghost", to: "/login" }, t('دخول', 'Log in')),
                    React.createElement(Button, { to: "/register" }, t('ابدأ الآن', 'Get started')))))); }
}
