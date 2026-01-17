const Icons = {

    // Helper function to generate SVG with common attributes
    get(attrs = {}, content = '') {
        const { width, height, viewBox, fill, stroke = 'currentColor', strokeWidth = '2', ...rest } = attrs;
        let svg = '<svg xmlns="http://www.w3.org/2000/svg"';
        if (width) svg += ` width="${width}"`;
        if (height) svg += ` height="${height}"`;
        if (viewBox) svg += ` viewBox="${viewBox}"`;
        if (fill !== undefined) svg += ` fill="${fill}"`;
        if (stroke) svg += ` stroke="${stroke}"`;
        if (strokeWidth) svg += ` stroke-width="${strokeWidth}"`;
        for (let key in rest) {
            svg += ` ${key}="${rest[key]}"`;
        }
        svg += `>${content}</svg>`;
        return svg;
    },

    get alertCircle() {
        return this.get(
            { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'
        );
    },

    get arrow() {
        return this.get(
            { viewBox: '0 0 24 24', fill: 'none' },
            '<path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
        );
    },

    get author() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<circle cx="32" cy="20" r="12" stroke="currentColor" stroke-width="3" fill="none"/>
            <path d="M12 54c0-11 9-20 20-20s20 9 20 20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            <circle cx="32" cy="20" r="5" fill="url(#authGrad)"/>
            <defs>
                <linearGradient id="authGrad" x1="27" y1="15" x2="37" y2="25">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get book() {
        return this.get(
            { width: '32', height: '32', viewBox: '0 0 24 24', fill: 'none' },
            '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'
        );
    },

    get challenge() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<path d="M12 48 L32 16 L52 48 Z" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <path d="M32 28 L32 36" stroke="url(#chalGrad)" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="32" cy="42" r="2.5" fill="url(#chalGrad)"/>
            <defs>
                <linearGradient id="chalGrad" x1="32" y1="28" x2="32" y2="44">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get chatbot() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<rect x="10" y="10" width="44" height="34" rx="6" stroke="currentColor" stroke-width="3" fill="none"/>
            <path d="M24 44 L32 54 L40 44" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="24" cy="26" r="5" fill="url(#chatGrad)"/>
            <circle cx="40" cy="26" r="5" fill="url(#chatGrad)"/>
            <path d="M24 36h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            <defs>
                <linearGradient id="chatGrad" x1="19" y1="21" x2="45" y2="31">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },


    get checkmark() {
        return this.get(
            { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '3' },
            '<polyline points="20 6 9 17 4 12"/>'
        );
    },

    get checkmarkSmall() {
        return this.get(
            { width: '18', height: '18', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '3' },
            '<polyline points="20 6 9 17 4 12"/>'
        );
    },

    get chevronDown() {
        return this.get(
            { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            '<polyline points="6 9 12 15 18 9"></polyline>'
        );
    },

    get chevronDownSmall() {
        return this.get(
            { width: '16', height: '16', viewBox: '0 0 16 16', fill: 'currentColor' },
            '<path d="M4 6l4 4 4-4"/>'
        );
    },

    get close() {
        return this.get(
            { width: '24', height: '24', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '3', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
        );
    },

    get competency() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<circle cx="32" cy="32" r="24" stroke="currentColor" stroke-width="3" fill="none"/>
            <circle cx="32" cy="32" r="14" stroke="currentColor" stroke-width="3" fill="none"/>
            <circle cx="32" cy="32" r="5" fill="url(#compGrad)"/>
            <defs>
                <linearGradient id="compGrad" x1="27" y1="27" x2="37" y2="37">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get copy() {
        return this.get(
            { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>'
        );
    },

    get curriculum() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<rect x="8" y="4" width="48" height="56" rx="4" stroke="currentColor" stroke-width="2.5" fill="none"/>
            <path d="M16 16h32M16 26h32M16 36h24M16 46h16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="48" cy="48" r="12" fill="url(#currGrad)" stroke="currentColor" stroke-width="2"/>
            <path d="M44 48l3 3 6-6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <defs>
                <linearGradient id="currGrad" x1="36" y1="36" x2="60" y2="60">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get download() {
        return this.get(
            { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>'
        );
    },

    get experience() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<circle cx="32" cy="32" r="24" stroke="currentColor" stroke-width="2.5" fill="none"/>
            <path d="M32 14v4M32 46v4M14 32h4M46 32h4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="32" cy="32" r="8" fill="url(#expGrad)"/>
            <path d="M20 20l4 4M40 40l4 4M40 20l4-4M20 44l-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
            <path d="M32 24c-6 0-10 4-10 8s4 8 10 8" stroke="url(#expGrad2)" stroke-width="3" stroke-linecap="round" fill="none"/>
            <defs>
                <linearGradient id="expGrad" x1="24" y1="24" x2="40" y2="40">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
                <linearGradient id="expGrad2" x1="22" y1="24" x2="32" y2="40">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get eye() {
        return this.get(
            { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>'
        );
    },

    get fileText() {
        return this.get(
            { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>'
        );
    },

    get flashcards() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<rect x="10" y="14" width="40" height="32" rx="4" stroke="currentColor" stroke-width="3" fill="none" transform="rotate(-3 30 30)"/>
            <rect x="14" y="18" width="40" height="32" rx="4" stroke="currentColor" stroke-width="3" fill="white"/>
            <text x="34" y="40" font-size="20" font-weight="bold" text-anchor="middle" fill="url(#flashGrad)" font-family="Arial, sans-serif">?</text>
            <defs>
                <linearGradient id="flashGrad" x1="24" y1="24" x2="44" y2="44">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get generate() {
        return this.get(
            { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="7.5 4.21 12 6.81 16.5 4.21"></polyline><polyline points="7.5 19.79 7.5 14.6 3 12"></polyline><polyline points="21 12 16.5 14.6 16.5 19.79"></polyline><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>'
        );
    },

    get glossary() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<rect x="10" y="8" width="44" height="48" rx="4" stroke="currentColor" stroke-width="3" fill="none"/>
            <path d="M18 18h28M18 28h28M18 38h20M18 48h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            <circle cx="46" cy="18" r="6" fill="url(#glossGrad)"/>
            <text x="46" y="22" font-size="10" font-weight="bold" text-anchor="middle" fill="white" font-family="Arial, sans-serif">A</text>
            <defs>
                <linearGradient id="glossGrad" x1="40" y1="12" x2="52" y2="24">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get home() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            '<path d="M32 12 L12 32 H20 V52 H28 V40 H36 V52 H44 V32 H52 Z" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
        );
    },

    get infographic() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<rect x="8" y="8" width="48" height="48" rx="4" stroke="currentColor" stroke-width="3" fill="none"/>
            <rect x="14" y="34" width="10" height="16" rx="2" fill="currentColor" opacity="0.3"/>
            <rect x="27" y="24" width="10" height="26" rx="2" fill="url(#infoGrad)" opacity="0.7"/>
            <rect x="40" y="30" width="10" height="20" rx="2" fill="url(#infoGrad)"/>
            <defs>
                <linearGradient id="infoGrad" x1="14" y1="24" x2="50" y2="50">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get mapPin() {
        return this.get(
            { width: '14', height: '14', viewBox: '0 0 24 24', fill: 'none' },
            '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'
        );
    },

    get messageCircle() {
        return this.get(
            { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>'
        );
    },

    get module() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<rect x="8" y="8" width="22" height="22" rx="4" stroke="currentColor" stroke-width="3" fill="none"/>
            <rect x="34" y="8" width="22" height="22" rx="4" stroke="currentColor" stroke-width="3" fill="url(#modGrad)" fill-opacity="0.3"/>
            <rect x="8" y="34" width="22" height="22" rx="4" stroke="currentColor" stroke-width="3" fill="none"/>
            <rect x="34" y="34" width="22" height="22" rx="4" stroke="currentColor" stroke-width="3" fill="none"/>
            <defs>
                <linearGradient id="modGrad" x1="34" y1="8" x2="56" y2="30">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get podcast() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<rect x="24" y="10" width="16" height="28" rx="8" stroke="currentColor" stroke-width="3" fill="none"/>
            <path d="M16 30c0 9 7 16 16 16s16-7 16-16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            <path d="M32 46v10M24 56h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            <circle cx="32" cy="22" r="5" fill="url(#podGrad)"/>
            <defs>
                <linearGradient id="podGrad" x1="27" y1="17" x2="37" y2="27">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get prompt() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<rect x="12" y="12" width="40" height="40" rx="4" stroke="currentColor" stroke-width="3" fill="none"/>
            <path d="M20 24h24M20 32h16M20 40h12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            <circle cx="44" cy="20" r="6" fill="url(#promptGrad)"/>
            <text x="44" y="24" font-size="10" font-weight="bold" text-anchor="middle" fill="white" font-family="Arial, sans-serif">P</text>
            <defs>
                <linearGradient id="promptGrad" x1="38" y1="14" x2="50" y2="26">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get quizzes() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<rect x="10" y="8" width="44" height="48" rx="4" stroke="currentColor" stroke-width="3" fill="none"/>
            <circle cx="20" cy="22" r="5" stroke="currentColor" stroke-width="3" fill="none"/>
            <path d="M28 22h18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            <circle cx="20" cy="38" r="5" stroke="currentColor" stroke-width="3" fill="url(#quizGrad)"/>
            <path d="M17 38l2 2 4-4" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M28 38h18" stroke="url(#quizGrad)" stroke-width="3" stroke-linecap="round"/>
            <defs>
                <linearGradient id="quizGrad" x1="15" y1="33" x2="25" y2="43">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get theory() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<circle cx="32" cy="26" r="16" stroke="currentColor" stroke-width="3" fill="none"/>
            <path d="M24 40 L24 48 L40 48 L40 40" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M26 48 L26 54 L38 54 L38 48" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="32" cy="26" r="6" fill="url(#theoryGrad)"/>
            <defs>
                <linearGradient id="theoryGrad" x1="26" y1="20" x2="38" y2="32">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get trash() {
        return this.get(
            { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            '<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line>'
        );
    },

    get unit() {
        return this.get(
            { viewBox: '0 0 64 64', fill: 'none' },
            `<rect x="10" y="8" width="44" height="48" rx="4" stroke="currentColor" stroke-width="3" fill="none"/>
            <path d="M18 20h28M18 30h28M18 40h20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            <circle cx="46" cy="46" r="10" fill="url(#unitGrad)"/>
            <path d="M42 46l3 3 6-6" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <defs>
                <linearGradient id="unitGrad" x1="36" y1="36" x2="56" y2="56">
                    <stop offset="0%" stop-color="#0ea5e9"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>`
        );
    },

    get upload() {
        return this.get(
            { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line>'
        );
    },

    get user() {
        return this.get(
            { width: '28', height: '28', viewBox: '0 0 24 24', fill: 'none' },
            '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
        );
    },

};

