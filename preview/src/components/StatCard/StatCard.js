import React from 'react';
import { Icon } from '../common/UI.js';
export default function StatCard({ icon, label, value, tone = 'purple' }) { return React.createElement("div", { className: "stat-card" },
    React.createElement("span", { className: 'stat-icon ' + tone },
        React.createElement(Icon, { name: icon, size: 23 })),
    React.createElement("div", null,
        React.createElement("span", { className: "muted" }, label),
        React.createElement("strong", null, value))); }
