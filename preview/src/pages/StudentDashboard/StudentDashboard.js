import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar.js';
import StatCard from '../../components/StatCard/StatCard.js';
import { Art, Button, Icon, Progress, Empty } from '../../components/common/UI.js';
import { tr, pick, routeId } from '../../scripts/helpers.js';
import { progress } from '../../scripts/utilities.js';
import { enrollmentsOf, completedOf, complete, userOf } from '../../services/storageService.js';
const tabs = [['overview', 'dashboard', 'نظرة عامة', 'Overview'], ['courses', 'courses', 'دوراتي', 'My courses'], ['notifications', 'bell', 'الإشعارات', 'Notifications'], ['profile', 'user', 'الملف الشخصي', 'Profile']];
export default class StudentDashboard extends React.Component {
    constructor() {
        super(...arguments);
        this.state = { tab: 'overview' };
    }
    render() { const { lang, state, user, onLogout } = this.props, t = (a, b) => tr(lang, a, b), tab = this.state.tab, courses = enrollmentsOf(state, user).map(e => state.courses.find(c => c.id === e.courseId)).filter(Boolean), done = courses.reduce((a, c) => a + completedOf(state, c.id).filter(id => c.lessons.some(l => l.id === id)).length, 0), total = courses.reduce((a, c) => a + c.lessons.length, 0), activities = state.activities.filter(a => a.userId === user.id).slice().reverse(); return React.createElement("main", { className: "container dashboard" },
        React.createElement(Sidebar, { lang: lang, user: user, onLogout: onLogout, tab: tab, setTab: tab => this.setState({ tab }), items: tabs }),
        React.createElement("div", { className: "dashboard-main" },
            React.createElement("div", { className: "dashboard-welcome" },
                React.createElement("span", { className: "eyebrow" }, t('مساحة الطالب', 'Student workspace')),
                React.createElement("h1", null,
                    t('أهلاً،', 'Hello,'),
                    " ",
                    pick(lang, user, 'name'),
                    "!"),
                React.createElement("p", null, t('استمر في التعلم. كل خطوة تصنع فرقاً.', 'Keep learning. Every step makes a difference.')),
                React.createElement(Icon, { name: "graduate", size: 80 })),
            tab === 'overview' && React.createElement("div", { className: "stats-grid" },
                React.createElement(StatCard, { icon: "book", label: t('دوراتي', 'My courses'), value: courses.length }),
                React.createElement(StatCard, { icon: "done", tone: "mint", label: t('الدروس المكتملة', 'Lessons completed'), value: done }),
                React.createElement(StatCard, { icon: "target", tone: "blue", label: t('متوسط التقدم', 'Overall progress'), value: (total ? Math.round(done / total * 100) : 0) + '%' })),
            ['overview', 'courses'].includes(tab) && React.createElement("div", { className: "panel" },
                React.createElement("div", { className: "panel-heading" },
                    React.createElement("h2", null, t('دوراتي التعليمية', 'My learning')),
                    React.createElement(Button, { variant: "outline", to: "/courses" }, t('استكشف المزيد', 'Explore more'))),
                courses.length ? courses.map(c => { const p = progress(c, completedOf(state, c.id)); const next = c.lessons.find(l => !completedOf(state, c.id).includes(l.id)); return React.createElement("div", { className: "enrolled-row", key: c.id },
                    React.createElement(Art, { course: c }),
                    React.createElement("div", { className: "enrolled-info" },
                        React.createElement("h3", null, pick(lang, c, 'title')),
                        React.createElement("p", { className: "muted" }, next ? t('الدرس التالي: ', 'Next: ') + pick(lang, next, 'title') : t('تم إكمال الدورة', 'Course completed')),
                        React.createElement(Progress, { value: p }),
                        React.createElement("small", null,
                            p,
                            "%")),
                    React.createElement(Button, { to: '/learn/' + c.id }, t('متابعة', 'Continue'))); }) : React.createElement(Empty, { lang: lang, text: t('لم تسجل في أي دورة بعد', 'You have not enrolled yet'), action: React.createElement(Button, { to: "/courses" }, t('ابدأ التعلم', 'Start learning')) })),
            ['overview', 'notifications'].includes(tab) && React.createElement("div", { className: "panel" },
                React.createElement("h2", null, t('الإشعارات والنشاط الأخير', 'Notifications & recent activity')),
                activities.length ? activities.slice(0, 8).map((a, i) => React.createElement("div", { className: "lesson-row", key: i },
                    React.createElement("span", { className: "stat-icon purple" },
                        React.createElement(Icon, { name: a.type === 'complete' ? 'done' : 'bell' })),
                    React.createElement("div", null,
                        React.createElement("strong", null, a.type === 'complete' ? t('أكملت درساً', 'Lesson completed') : t('تم التسجيل في دورة', 'Course enrollment')),
                        React.createElement("small", null, pick(lang, state.courses.find(c => c.id === a.courseId) || { title: '—' }, 'title'))),
                    React.createElement("small", null, new Date(a.date).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US')))) : React.createElement("p", { className: "muted" }, t('ستظهر أنشطتك هنا عند بدء التعلم.', 'Your activity will appear here as you learn.'))),
            tab === 'profile' && React.createElement("div", { className: "panel" },
                React.createElement("h2", null, t('الملف الشخصي', 'Profile')),
                React.createElement("p", null, pick(lang, user, 'name')),
                React.createElement("p", { dir: "ltr" }, user.email),
                React.createElement("p", { className: "tag" }, t('طالب', 'Student'))))); }
}
export class Learning extends React.Component {
    constructor() {
        super(...arguments);
        this.state = { selected: null };
    }
    render() { const { lang, state, update } = this.props, t = (a, b) => tr(lang, a, b), c = state.courses.find(x => x.id === routeId()), u = userOf(state); if (!c || u?.role !== 'student' || !enrollmentsOf(state, u).some(e => e.courseId === c.id))
        return React.createElement("main", { className: "container section" },
            React.createElement(Empty, { lang: lang, text: t('سجل في الدورة أولاً', 'Enroll in a course first'), action: React.createElement(Button, { to: "/courses" }, t('الدورات', 'Courses')) })); const done = completedOf(state, c.id), p = progress(c, done), lesson = c.lessons.find(l => l.id === this.state.selected) || c.lessons.find(l => !done.includes(l.id)) || c.lessons[0]; return React.createElement("main", { className: "container section" },
        React.createElement(Link, { className: "text-link", to: "/dashboard/student" }, t('العودة إلى دوراتي', 'Back to my learning')),
        React.createElement("h1", null, pick(lang, c, 'title')),
        React.createElement("div", { className: "learning-grid" },
            React.createElement("aside", { className: "panel" },
                React.createElement("h3", null,
                    t('تقدم الدورة', 'Course progress'),
                    " \u00B7 ",
                    p,
                    "%"),
                React.createElement(Progress, { value: p }),
                c.lessons.map((l, i) => React.createElement("button", { key: l.id, className: 'lesson-select ' + (lesson?.id === l.id ? 'active' : ''), onClick: () => this.setState({ selected: l.id }) },
                    React.createElement(Icon, { name: done.includes(l.id) ? 'done' : 'play' }),
                    React.createElement("span", null,
                        i + 1,
                        ". ",
                        pick(lang, l, 'title'))))),
            React.createElement("div", { className: "panel learning-content" }, lesson ? React.createElement(React.Fragment, null,
                React.createElement("span", { className: "eyebrow" }, t('درس تفاعلي • محتوى تجريبي', 'Interactive lesson • demo content')),
                React.createElement("div", { className: "lesson-visual" },
                    React.createElement(Icon, { name: "book", size: 66 }),
                    React.createElement("span", null, pick(lang, lesson, 'title'))),
                React.createElement("h2", null, pick(lang, lesson, 'title')),
                React.createElement("p", null, pick(lang, lesson, 'body')),
                React.createElement("div", { className: "notice" },
                    React.createElement(Icon, { name: "idea" }),
                    t('طبّق النشاط بنفسك ثم ضع علامة اكتمال.', 'Try the activity yourself, then mark the lesson complete.')),
                React.createElement(Button, { disabled: done.includes(lesson.id), onClick: () => update(complete(state, c.id, lesson.id)) },
                    React.createElement(Icon, { name: "check" }),
                    done.includes(lesson.id) ? t('مكتمل', 'Completed') : t('وضع علامة مكتمل', 'Mark complete')),
                p === 100 && React.createElement("p", { className: "success" }, t('أحسنت! أكملت كل الدروس.', 'Well done! You completed every lesson.'))) : React.createElement(Empty, { lang: lang })))); }
}
