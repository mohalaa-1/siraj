import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../common/UI.js';
import { tr, pick } from '../../scripts/helpers.js';
export default function Sidebar({ lang, user, onLogout, tab, setTab, items }) { return React.createElement("aside", { className: "sidebar" },
    React.createElement("div", { className: "side-profile" },
        React.createElement("span", { className: "avatar purple" }, user.nameEn?.slice(0, 2).toUpperCase() || 'S'),
        React.createElement("div", null,
            React.createElement("strong", null, pick(lang, user, 'name')),
            React.createElement("small", null, tr(lang, ({ student: 'طالب', teacher: 'معلم', admin: 'مدير' })[user.role], user.role)))),
    React.createElement("div", { className: "side-nav" },
        items.map(([id, icon, a, b]) => React.createElement("button", { key: id, className: tab === id ? 'active' : '', onClick: () => setTab(id) },
            React.createElement(Icon, { name: icon }),
            tr(lang, a, b))),
        React.createElement(Link, { to: "/courses" },
            React.createElement(Icon, { name: "book" }),
            tr(lang, 'استكشف الدورات', 'Explore courses')),
        React.createElement("button", { onClick: onLogout },
            React.createElement(Icon, { name: "logout" }),
            tr(lang, 'تسجيل الخروج', 'Log out'))),
    React.createElement("div", { className: "side-note" },
        React.createElement(Icon, { name: "spark" }),
        tr(lang, 'رحلتك تبدأ هنا', 'Your journey starts here'))); }
