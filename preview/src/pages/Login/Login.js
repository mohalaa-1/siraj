import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Icon } from '../../components/common/UI.js';
import { demoAccounts, roleNames } from '../../scripts/constants.js';
import { tr, go } from '../../scripts/helpers.js';
import { login, userOf } from '../../services/storageService.js';
export default class Login extends React.Component {
    constructor() {
        super(...arguments);
        this.state = { email: '', password: '', error: '' };
        this.submit = (email, password) => { const s = login(this.props.state, email, password); if (!s) {
            this.setState({ error: tr(this.props.lang, 'البريد أو كلمة المرور غير صحيحة.', 'Incorrect email or password.') });
            return;
        } this.props.update(s); go('/dashboard/' + userOf(s).role); };
    }
    render() { const { lang } = this.props, t = (a, b) => tr(lang, a, b); return React.createElement("main", { className: "auth-wrap container" },
        React.createElement("div", { className: "auth-art" },
            React.createElement("span", { className: "eyebrow" }, "SIRAJ / \u0633\u0631\u0627\u062C"),
            React.createElement("img", { src: "./images/siraj-logo.png", alt: "Siraj" }),
            React.createElement("h2", null, t('المعرفة تبدأ بخطوة', 'Knowledge starts with a step')),
            React.createElement("p", null, t('عد إلى رحلتك التعليمية اليوم.', 'Return to your learning journey today.'))),
        React.createElement("div", { className: "auth-card" },
            React.createElement("span", { className: "eyebrow" }, t('مرحباً بعودتك', 'Welcome back')),
            React.createElement("h1", null, t('تسجيل الدخول', 'Log in')),
            React.createElement("p", { className: "muted" }, t('ادخل إلى حسابك على سراج.', 'Access your Siraj account.')),
            React.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); this.submit(this.state.email, this.state.password); } },
                React.createElement("label", null,
                    t('البريد الإلكتروني', 'Email'),
                    React.createElement("input", { type: "email", required: true, value: this.state.email, onChange: e => this.setState({ email: e.target.value }), placeholder: "name@example.com", dir: "ltr" })),
                React.createElement("label", null,
                    t('كلمة المرور', 'Password'),
                    React.createElement("input", { type: "password", required: true, value: this.state.password, onChange: e => this.setState({ password: e.target.value }), dir: "ltr" })),
                this.state.error && React.createElement("p", { role: "alert", className: "error" }, this.state.error),
                React.createElement(Button, { type: "submit", className: "block" }, t('تسجيل الدخول', 'Log in'))),
            React.createElement("p", null,
                t('ليس لديك حساب؟', 'No account?'),
                " ",
                React.createElement(Link, { className: "text-link", to: "/register" }, t('أنشئ حساباً', 'Register'))),
            React.createElement("div", { className: "demo-login" },
                React.createElement("strong", null,
                    React.createElement(Icon, { name: "shield", size: 17 }),
                    t('جرب المنصة فوراً', 'Try the demo instantly')),
                React.createElement("p", null, t('اختر دوراً للدخول بحساب تجريبي.', 'Choose a role to sign in with a demo account.')),
                React.createElement("div", { className: "demo-buttons" }, demoAccounts.map(u => React.createElement(Button, { variant: "outline", key: u.role, onClick: () => this.submit(u.email, u.password) }, roleNames[u.role][lang === 'ar' ? 0 : 1]))),
                React.createElement("small", null,
                    t('كلمة مرور العرض لجميع الحسابات:', 'Demo password for all accounts:'),
                    " ",
                    React.createElement("code", null, "Siraj123!"))))); }
}
