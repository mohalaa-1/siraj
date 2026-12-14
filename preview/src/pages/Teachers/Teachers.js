import React from 'react';
import TeacherCard from '../../components/TeacherCard/TeacherCard.js';
import CourseCard from '../../components/CourseCard/CourseCard.js';
import { Button, Empty, Icon, Rating, SectionHead } from '../../components/common/UI.js';
import { tr, pick, routeId } from '../../scripts/helpers.js';
import { searchMatch } from '../../scripts/utilities.js';
export default class Teachers extends React.Component {
    constructor() {
        super(...arguments);
        this.state = { q: '' };
    }
    render() { const { lang, state } = this.props, t = (a, b) => tr(lang, a, b), results = state.teachers.filter(x => searchMatch(this.state.q, x.name, x.nameEn, x.subject, x.subjectEn)); return React.createElement("main", null,
        React.createElement("div", { className: "page-banner" },
            React.createElement("div", { className: "container" },
                React.createElement("span", { className: "eyebrow" }, t('مجتمع المعلمين', 'Our educators')),
                React.createElement("h1", null, t('تعرف على المعلمين', 'Meet the teachers')),
                React.createElement("p", null, t('خبرات متنوعة وشغف مشترك بالتعليم.', 'Different expertise, one passion for education.')))),
        React.createElement("section", { className: "container section" },
            React.createElement("div", { className: "search-field teacher-search" },
                React.createElement(Icon, { name: "search" }),
                React.createElement("input", { placeholder: t('ابحث بالاسم أو التخصص', 'Search by name or subject'), value: this.state.q, onChange: e => this.setState({ q: e.target.value }) })),
            React.createElement("div", { className: "teacher-grid" }, results.map(teacher => React.createElement(TeacherCard, { key: teacher.id, teacher: teacher, lang: lang }))),
            !results.length && React.createElement(Empty, { lang: lang }))); }
}
export function TeacherProfile({ lang, state }) { const t = (a, b) => tr(lang, a, b), teacher = state.teachers.find(x => x.id === routeId()); if (!teacher)
    return React.createElement("main", { className: "container section" },
        React.createElement(Empty, { lang: lang, action: React.createElement(Button, { to: "/teachers" }, t('المعلمون', 'Teachers')) })); return React.createElement("main", { className: "container section" },
    React.createElement(Button, { to: "/teachers", variant: "outline" }, t('عودة للمعلمين', 'Back to teachers')),
    React.createElement("div", { className: "panel teacher-profile" },
        React.createElement("span", { className: 'avatar huge ' + teacher.tone }, teacher.initials),
        React.createElement("div", null,
            React.createElement("span", { className: "eyebrow" }, t('معلم سراج', 'Siraj educator')),
            React.createElement("h1", null, pick(lang, teacher, 'name')),
            React.createElement("h3", null, pick(lang, teacher, 'subject')),
            React.createElement("p", null, pick(lang, teacher, 'bio')),
            React.createElement("div", { className: "detail-meta" },
                React.createElement(Rating, { value: teacher.rating }),
                React.createElement("span", null,
                    React.createElement(Icon, { name: "clock" }),
                    teacher.experience,
                    " ",
                    t('سنوات خبرة', 'years experience'))))),
    React.createElement(SectionHead, { eyebrow: t('تعلم معنا', 'Learn with us'), title: t('دورات المعلم', 'Teacher courses') }),
    React.createElement("div", { className: "course-grid" }, state.courses.filter(c => c.teacherId === teacher.id).map(c => React.createElement(CourseCard, { key: c.id, course: c, teachers: state.teachers, lang: lang }))),
    !state.courses.some(c => c.teacherId === teacher.id) && React.createElement(Empty, { lang: lang })); }
