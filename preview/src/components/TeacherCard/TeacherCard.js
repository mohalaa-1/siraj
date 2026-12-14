import React from 'react';
import { Link } from 'react-router-dom';
import { Rating, Icon } from '../common/UI.js';
import { pick, tr } from '../../scripts/helpers.js';
export default function TeacherCard({ teacher: t, lang }) { return React.createElement("article", { className: "teacher-card" },
    React.createElement("span", { className: 'avatar large ' + t.tone }, t.initials),
    React.createElement("h3", null, pick(lang, t, 'name')),
    React.createElement("span", { className: "muted" }, pick(lang, t, 'subject')),
    React.createElement("div", { className: "teacher-stats" },
        React.createElement(Rating, { value: t.rating }),
        React.createElement("span", null,
            React.createElement(Icon, { name: "clock", size: 16 }),
            t.experience,
            " ",
            tr(lang, 'سنوات خبرة', 'yrs experience'))),
    React.createElement(Link, { className: "btn outline block", to: '/teacher/' + t.id }, tr(lang, 'عرض الملف', 'View profile'))); }
