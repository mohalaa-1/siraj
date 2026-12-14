import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/common/UI.js';
import { tr, go } from '../../scripts/helpers.js';
import { register, userOf } from '../../services/storageService.js';
export default class Register extends React.Component {
    constructor() {
        super(...arguments);
        this.state = { name: '', email: '', role: 'student', error: '' };
    }
    render() { const { lang, state, update } = this.props, t = (a, b) => tr(lang, a, b); return React.createElement("main", { className: "auth-wrap container" },
        React.createElement("div", { className: "auth-art" },
            React.createElement("span", { className: "eyebrow" }, "SIRAJ / \u0633\u0631\u0627\u062C"),
            React.createElement("img", { src: "./images/siraj-logo.png", alt: "Siraj" }),
            React.createElement("h2", null, t('ابدأ فصلاً جديداً', 'Start a new chapter')),
            React.createElement("p", null, t('انضم إلى مجتمع سراج.', 'Join the Siraj community.'))),
        React.createElement("div", { className: "auth-card" },
            React.createElement("span", { className: "eyebrow" }, t('خطوتك الأولى', 'Your first step')),
            React.createElement("h1", null, t('إنشاء حساب', 'Create account')),
            React.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); const s = register(state, this.state); if (!s) {
                    this.setState({ error: t('البريد مستخدم بالفعل', 'Email already registered') });
                    return;
                } update(s); go('/dashboard/' + userOf(s).role); } },
                React.createElement("label", null,
                    t('الاسم الكامل', 'Full name'),
                    React.createElement("input", { required: true, minLength: "2", value: this.state.name, onChange: e => this.setState({ name: e.target.value }) })),
                React.createElement("label", null,
                    t('البريد الإلكتروني', 'Email'),
                    React.createElement("input", { type: "email", required: true, dir: "ltr", value: this.state.email, onChange: e => this.setState({ email: e.target.value }) })),
                React.createElement("label", null,
                    t('نوع الحساب', 'Account type'),
                    React.createElement("select", { value: this.state.role, onChange: e => this.setState({ role: e.target.value }) },
                        React.createElement("option", { value: "student" }, t('طالب', 'Student')),
                        React.createElement("option", { value: "teacher" }, t('معلم', 'Teacher')))),
                React.createElement("div", { className: "notice" },
                    t('حساب تجريبي محلي. كلمة المرور المشتركة:', 'Local demo account. Shared demo password:'),
                    " ",
                    React.createElement("code", null, "Siraj123!")),
                this.state.error && React.createElement("p", { className: "error", role: "alert" }, this.state.error),
                React.createElement(Button, { className: "block", type: "submit" }, t('إنشاء حساب', 'Create account'))),
            React.createElement("p", null,
                t('لديك حساب؟', 'Already have an account?'),
                " ",
                React.createElement(Link, { className: "text-link", to: "/login" }, t('سجل الدخول', 'Log in'))))); }
}
