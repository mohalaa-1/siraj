import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Code2, Languages, Calculator, Palette, Briefcase, Atom, PenLine, GraduationCap, ArrowUpRight, Star, Clock, CheckCircle2, Search, Users, LayoutDashboard, BookMarked, Bell, LogOut, Menu, X, Globe, ChevronDown, ChevronRight, Plus, Trash2, Pencil, PlayCircle, ShieldCheck, Sparkles, Target, Monitor, Mail, ArrowLeft, ArrowRight, Check, UserRound, Layers, Lightbulb, ChartNoAxesColumn, Settings } from 'lucide-react';
import { tr } from '../../scripts/helpers.js';
const icons = { book: BookOpen, code: Code2, language: Languages, math: Calculator, design: Palette, business: Briefcase, physics: Atom, writing: PenLine, graduate: GraduationCap, arrow: ArrowUpRight, star: Star, clock: Clock, done: CheckCircle2, search: Search, users: Users, dashboard: LayoutDashboard, courses: BookMarked, bell: Bell, logout: LogOut, menu: Menu, x: X, globe: Globe, down: ChevronDown, right: ChevronRight, plus: Plus, trash: Trash2, edit: Pencil, play: PlayCircle, shield: ShieldCheck, spark: Sparkles, target: Target, monitor: Monitor, mail: Mail, left: ArrowLeft, next: ArrowRight, check: Check, user: UserRound, layers: Layers, idea: Lightbulb, chart: ChartNoAxesColumn, settings: Settings, tech: Code2, science: Calculator, python: Code2 };
export const Icon = ({ name, size = 20, ...props }) => { const C = icons[name] || BookOpen; return React.createElement(C, { size: size, strokeWidth: 1.8, ...props }); };
export const Brand = () => React.createElement(Link, { to: "/", className: "brand" },
    React.createElement("img", { src: "./images/siraj-logo.png", alt: "Siraj" }),
    React.createElement("span", null,
        "\u0633\u0631\u0627\u062C",
        React.createElement("small", null, "S I R A J")));
export const Button = ({ children, to, variant = 'primary', className = '', ...props }) => to ? React.createElement(Link, { to: to, className: 'btn ' + variant + ' ' + className, ...props }, children) : React.createElement("button", { className: 'btn ' + variant + ' ' + className, ...props }, children);
export const SectionHead = ({ eyebrow, title, subtitle, action }) => React.createElement("div", { className: "section-head" },
    React.createElement("div", null,
        React.createElement("span", { className: "eyebrow" }, eyebrow),
        React.createElement("h2", null, title),
        subtitle && React.createElement("p", null, subtitle)),
    action);
export const Empty = ({ lang, text, action }) => React.createElement("div", { className: "empty" },
    React.createElement(Icon, { name: "book", size: 34 }),
    React.createElement("h3", null, text || tr(lang, 'لا توجد نتائج', 'Nothing here yet')),
    action);
export const Progress = ({ value }) => React.createElement("div", { className: "progress", role: "progressbar", "aria-valuenow": value, "aria-valuemin": "0", "aria-valuemax": "100" },
    React.createElement("span", { style: { width: value + '%' } }));
export const Rating = ({ value }) => React.createElement("span", { className: "rating" },
    React.createElement(Icon, { name: "star", size: 15 }),
    value ? value.toFixed(1) : '—');
export const Art = ({ course, large = false }) => React.createElement("div", { className: 'course-art art-' + course.art + (large ? ' large' : ''), role: "img", "aria-label": course.titleEn || course.title },
    React.createElement("span", { className: "art-orbit orbit-one" }),
    React.createElement("span", { className: "art-orbit orbit-two" }),
    React.createElement("span", { className: "art-grid" }),
    React.createElement("span", { className: "art-icon" },
        React.createElement(Icon, { name: course.art, size: large ? 78 : 45 })),
    React.createElement("span", { className: "art-caption" }, course.art === 'python' ? 'PYTHON' : ({ code: '< / >', language: 'ABC', math: 'x + y', design: 'UI / UX', physics: 'F = ma', writing: 'Aa', business: 'PLAN' })[course.art] || 'SIRAJ'),
    React.createElement("span", { className: "art-spark" }, "\u2726"));
