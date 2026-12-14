import React from 'react';
import { Link } from 'react-router-dom';
import { Art, Icon, Rating } from '../common/UI.js';
import { categories } from '../../scripts/constants.js';
import { tr, pick, money } from '../../scripts/helpers.js';
export default function CourseCard({ course: c, teachers, lang }) { const t = (a, b) => tr(lang, a, b), teacher = teachers.find(x => x.id === c.teacherId); return React.createElement("article", { className: "course-card" },
    React.createElement(Link, { to: '/course/' + c.id, className: "course-cover" },
        React.createElement(Art, { course: c })),
    React.createElement("div", { className: "course-content" },
        React.createElement("div", { className: "card-meta" },
            React.createElement("span", { className: "tag" }, categories[c.category]?.[lang === 'ar' ? 0 : 1]),
            React.createElement(Rating, { value: c.rating })),
        React.createElement(Link, { className: "course-title", to: '/course/' + c.id }, pick(lang, c, 'title')),
        React.createElement("p", { className: "card-desc" }, pick(lang, c, 'description')),
        React.createElement("div", { className: "teacher-line" },
            React.createElement("span", { className: 'avatar small ' + (teacher?.tone || 'purple') }, teacher?.initials || 'S'),
            teacher ? pick(lang, teacher, 'name') : t('معلم سراج', 'Siraj educator')),
        React.createElement("div", { className: "course-meta" },
            React.createElement("span", null,
                React.createElement(Icon, { name: "clock", size: 16 }),
                c.duration,
                " ",
                t('ساعة', 'hrs')),
            React.createElement("span", null,
                React.createElement(Icon, { name: "book", size: 16 }),
                c.lessons.length,
                " ",
                t('دروس', 'lessons'))),
        React.createElement("div", { className: "card-bottom" },
            React.createElement("strong", null, money(lang, c.price)),
            React.createElement(Link, { to: '/course/' + c.id, className: "text-link" },
                t('التفاصيل', 'Details'),
                " ",
                React.createElement(Icon, { name: "arrow", size: 17 }))))); }
