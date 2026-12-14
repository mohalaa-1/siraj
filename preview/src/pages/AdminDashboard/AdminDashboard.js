import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar.js';
import StatCard from '../../components/StatCard/StatCard.js';
import { Icon, Rating } from '../../components/common/UI.js';
import { tr, pick } from '../../scripts/helpers.js';
import { removeCourse, removeTeacher } from '../../services/storageService.js';
const tabs = [['overview', 'dashboard', 'نظرة عامة', 'Overview'], ['courses', 'courses', 'الدورات', 'Courses'], ['teachers', 'graduate', 'المعلمون', 'Teachers'], ['users', 'users', 'المستخدمون', 'Users']];
export default class AdminDashboard extends React.Component {
    constructor() {
        super(...arguments);
        this.state = { tab: 'overview' };
    }
    render() { const { lang, state, user, update, onLogout } = this.props, t = (a, b) => tr(lang, a, b), tab = this.state.tab; return React.createElement("main", { className: "container dashboard" },
        React.createElement(Sidebar, { lang: lang, user: user, onLogout: onLogout, tab: tab, setTab: tab => this.setState({ tab }), items: tabs }),
        React.createElement("div", { className: "dashboard-main" },
            React.createElement("div", { className: "dashboard-welcome" },
                React.createElement("span", { className: "eyebrow" }, t('مساحة الإدارة', 'Admin workspace')),
                React.createElement("h1", null, t('لوحة إدارة سراج', 'Siraj administration')),
                React.createElement("p", null, t('نظرة على أداء المنصة وبيانات العرض المحلية.', 'Overview of platform activity and local demo data.')),
                React.createElement(Icon, { name: "shield", size: 80 })),
            tab === 'overview' && React.createElement(React.Fragment, null,
                React.createElement("div", { className: "stats-grid admin-stats" },
                    React.createElement(StatCard, { icon: "users", label: t('المستخدمون', 'Users'), value: state.users.length }),
                    React.createElement(StatCard, { icon: "graduate", label: t('الطلاب', 'Students'), value: state.users.filter(u => u.role === 'student').length, tone: "blue" }),
                    React.createElement(StatCard, { icon: "user", label: t('ملفات المعلمين', 'Teacher profiles'), value: state.teachers.length, tone: "mint" }),
                    React.createElement(StatCard, { icon: "book", label: t('الدورات', 'Courses'), value: state.courses.length, tone: "peach" })),
                React.createElement("div", { className: "panel" },
                    React.createElement("h2", null,
                        t('التسجيلات الأخيرة', 'Recent enrollments'),
                        " \u00B7 ",
                        state.enrollments.length),
                    state.enrollments.length ? state.enrollments.slice().reverse().slice(0, 10).map((e, i) => React.createElement("div", { className: "lesson-row", key: i },
                        React.createElement(Icon, { name: "users" }),
                        React.createElement("div", null,
                            React.createElement("strong", null, pick(lang, state.users.find(u => u.id === e.userId) || { name: '—' }, 'name')),
                            React.createElement("small", null, pick(lang, state.courses.find(c => c.id === e.courseId) || { title: '—' }, 'title'))),
                        React.createElement("small", null, new Date(e.date).toLocaleDateString()))) : React.createElement("p", { className: "muted" }, t('لا توجد تسجيلات بعد.', 'No enrollments yet.')))),
            ['overview', 'courses'].includes(tab) && React.createElement("div", { className: "panel" },
                React.createElement("h2", null, t('إدارة الدورات', 'Course management')),
                React.createElement("div", { className: "table-wrap" },
                    React.createElement("table", null,
                        React.createElement("thead", null,
                            React.createElement("tr", null,
                                React.createElement("th", null, t('الدورة', 'Course')),
                                React.createElement("th", null, t('التسجيلات', 'Enrollments')),
                                React.createElement("th", null, t('الإجراءات', 'Actions')))),
                        React.createElement("tbody", null, state.courses.map(c => React.createElement("tr", { key: c.id },
                            React.createElement("td", null,
                                React.createElement(Link, { className: "text-link", to: '/course/' + c.id }, pick(lang, c, 'title'))),
                            React.createElement("td", null, state.enrollments.filter(e => e.courseId === c.id).length),
                            React.createElement("td", null,
                                React.createElement("button", { className: "icon-btn danger", "aria-label": t('حذف', 'Delete') + ' ' + pick(lang, c, 'title'), onClick: () => { if (confirm(t('حذف الدورة؟', 'Delete course?')))
                                        update(removeCourse(state, c.id)); } },
                                    React.createElement(Icon, { name: "trash" }))))))))),
            tab === 'teachers' && React.createElement("div", { className: "panel" },
                React.createElement("h2", null, t('إدارة المعلمين', 'Teacher management')),
                React.createElement("p", { className: "muted" }, t('يمكن حذف ملف المعلم بعد حذف دوراته.', 'Teacher profiles can be removed after their courses are removed.')),
                React.createElement("div", { className: "table-wrap" },
                    React.createElement("table", null,
                        React.createElement("thead", null,
                            React.createElement("tr", null,
                                React.createElement("th", null, t('المعلم', 'Teacher')),
                                React.createElement("th", null, t('التقييم', 'Rating')),
                                React.createElement("th", null, t('الإجراءات', 'Actions')))),
                        React.createElement("tbody", null, state.teachers.map(x => React.createElement("tr", { key: x.id },
                            React.createElement("td", null,
                                React.createElement(Link, { className: "text-link", to: '/teacher/' + x.id }, pick(lang, x, 'name'))),
                            React.createElement("td", null,
                                React.createElement(Rating, { value: x.rating })),
                            React.createElement("td", null,
                                React.createElement("button", { className: "icon-btn danger", disabled: state.courses.some(c => c.teacherId === x.id), "aria-label": t('حذف', 'Delete') + ' ' + pick(lang, x, 'name'), onClick: () => { if (confirm(t('حذف المعلم؟', 'Delete teacher?')))
                                        update(removeTeacher(state, x.id)); } },
                                    React.createElement(Icon, { name: "trash" }))))))))),
            tab === 'users' && React.createElement("div", { className: "panel" },
                React.createElement("h2", null, t('المستخدمون', 'Users')),
                React.createElement("div", { className: "table-wrap" },
                    React.createElement("table", null,
                        React.createElement("thead", null,
                            React.createElement("tr", null,
                                React.createElement("th", null, t('الاسم', 'Name')),
                                React.createElement("th", null, t('البريد', 'Email')),
                                React.createElement("th", null, t('الدور', 'Role')))),
                        React.createElement("tbody", null, state.users.map(u => React.createElement("tr", { key: u.id },
                            React.createElement("td", null, pick(lang, u, 'name')),
                            React.createElement("td", { dir: "ltr" }, u.email),
                            React.createElement("td", null, u.role))))))))); }
}
