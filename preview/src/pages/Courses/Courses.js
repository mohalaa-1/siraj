import React from 'react';
import { Icon, Empty } from '../../components/common/UI.js';
import CourseCard from '../../components/CourseCard/CourseCard.js';
import { categories } from '../../scripts/constants.js';
import { tr } from '../../scripts/helpers.js';
import { searchMatch } from '../../scripts/utilities.js';
const params = () => new URLSearchParams(location.hash.split('?')[1] || '');
export default class Courses extends React.Component {
    constructor() {
        super(...arguments);
        this.state = { query: params().get('q') || '', cat: params().get('category') || 'all', sort: 'featured' };
    }
    render() { const { lang, state } = this.props, t = (a, b) => tr(lang, a, b), { query, cat, sort } = this.state; let results = state.courses.filter(c => (cat === 'all' || c.category === cat) && searchMatch(query, c.title, c.titleEn, c.description, c.descriptionEn, ...(categories[c.category] || []), ...state.teachers.filter(x => x.id === c.teacherId).flatMap(x => [x.name, x.nameEn]))); if (sort === 'price')
        results.sort((a, b) => a.price - b.price); if (sort === 'rating')
        results.sort((a, b) => b.rating - a.rating); return React.createElement("main", null,
        React.createElement("div", { className: "page-banner" },
            React.createElement("div", { className: "container" },
                React.createElement("span", { className: "eyebrow" }, t('مكتبة المعرفة', 'The learning library')),
                React.createElement("h1", null, t('استكشف الدورات', 'Explore courses')),
                React.createElement("p", null, t('اكتشف مهارات جديدة واختر ما يناسب طموحاتك.', 'Discover new skills and find your next learning goal.')))),
        React.createElement("section", { className: "container section marketplace" },
            React.createElement("div", { className: "filter-bar" },
                React.createElement("div", { className: "search-field" },
                    React.createElement(Icon, { name: "search" }),
                    React.createElement("input", { "aria-label": t('بحث الدورات', 'Search courses'), placeholder: t('ابحث عن دورة...', 'Search courses...'), value: query, onChange: e => this.setState({ query: e.target.value }) })),
                React.createElement("select", { "aria-label": t('ترتيب', 'Sort'), value: sort, onChange: e => this.setState({ sort: e.target.value }) },
                    React.createElement("option", { value: "featured" }, t('مختارة', 'Featured')),
                    React.createElement("option", { value: "price" }, t('السعر: الأقل أولاً', 'Price: low to high')),
                    React.createElement("option", { value: "rating" }, t('الأعلى تقييماً', 'Top rated')))),
            React.createElement("div", { className: "filter-chips" }, [['all', ['الكل', 'All']], ...Object.entries(categories)].map(([id, n]) => React.createElement("button", { key: id, className: cat === id ? 'active' : '', onClick: () => this.setState({ cat: id }) }, n[lang === 'ar' ? 0 : 1]))),
            React.createElement("p", { className: "muted" },
                results.length,
                " ",
                t('دورة متاحة', 'courses found')),
            results.length ? React.createElement("div", { className: "course-grid" }, results.map(c => React.createElement(CourseCard, { key: c.id, course: c, teachers: state.teachers, lang: lang }))) : React.createElement(Empty, { lang: lang, text: t('لا توجد دورات تطابق البحث', 'No matching courses'), action: React.createElement("button", { className: "btn outline", onClick: () => this.setState({ query: '', cat: 'all' }) }, t('إعادة ضبط', 'Reset filters')) }))); }
}
