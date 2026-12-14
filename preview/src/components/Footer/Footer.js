import React from 'react';
import { Link } from 'react-router-dom';
import { Brand, Icon } from '../common/UI.js';
import { tr } from '../../scripts/helpers.js';
export default function Footer({ lang }) { const t = (a, b) => tr(lang, a, b); return React.createElement("footer", { className: "footer" },
    React.createElement("div", { className: "container footer-grid" },
        React.createElement("div", null,
            React.createElement(Brand, null),
            React.createElement("p", null, t('نضيء طريقك نحو المعرفة. منصة تعليمية تجمع بين التعلم المرن والمعلمين المتميزين.', 'Lighting your path to knowledge. Flexible learning with inspiring educators.'))),
        React.createElement("div", null,
            React.createElement("h4", null, t('استكشف', 'Explore')),
            React.createElement(Link, { to: "/courses" }, t('كل الدورات', 'All courses')),
            React.createElement(Link, { to: "/teachers" }, t('المعلمون', 'Teachers')),
            React.createElement(Link, { to: "/" }, t('الرئيسية', 'Home'))),
        React.createElement("div", null,
            React.createElement("h4", null, t('حسابك', 'Your account')),
            React.createElement(Link, { to: "/login" }, t('تسجيل الدخول', 'Log in')),
            React.createElement(Link, { to: "/register" }, t('إنشاء حساب', 'Create account')),
            React.createElement(Link, { to: "/dashboard/student" }, t('لوحة الطالب', 'Student dashboard'))),
        React.createElement("div", null,
            React.createElement("h4", null, t('عن سراج', 'About Siraj')),
            React.createElement("p", null, t('نسخة تجريبية تعليمية • جميع البيانات للعرض فقط', 'Educational MVP • all data is for demonstration')),
            React.createElement("span", { className: "footer-note" },
                React.createElement(Icon, { name: "shield", size: 17 }),
                t('تجربة محلية آمنة للعرض فقط', 'Local demo only')))),
    React.createElement("div", { className: "container footer-bottom" },
        "\u00A9 2026 Siraj \u2014 \u0633\u0631\u0627\u062C ",
        React.createElement("span", null, t('صُمم من أجل مستقبل أفضل للتعلم', 'Designed for a brighter learning future')))); }
