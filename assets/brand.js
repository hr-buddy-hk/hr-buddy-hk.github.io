/**
 * ============================================================================
 * HR Buddy HK — 共用品牌及工具函式庫 (assets/brand.js)
 * ============================================================================
 * 每個工具頁於 <head> 依次載入：
 *   <script src="https://cdn.tailwindcss.com"></script>
 *   <script src="assets/brand.js"></script>
 *
 * 自動提供：
 *   1. Tailwind 品牌配色設定、Google Fonts、Favicon、列印樣式
 *   2. <header data-hrb-header></header>  → 注入統一導覽列（含「← 返回首頁」）
 *   3. <footer data-hrb-footer data-disclaimer="legal|general"></footer> → 注入頁尾及免責聲明
 *   4. window.HRB 工具函式：toast、copyText、store、downloadICS、mailto、格式化等
 *
 * 所有功能 100% 在瀏覽器本地運行，不會傳送任何用戶資料。
 */
(function () {
    'use strict';

    // ==================== 1. BRAND TOKENS ====================
    const BRAND = {
        navy: '#0F2942',
        navyDark: '#091b2e',
        teal: '#0D9488',
        tealDark: '#0f766e',
        tealLight: '#2DD4BF',
        bg: '#F8FAFC',
        siteName: 'HR Buddy HK',
        siteNameZh: 'HR 好拍檔',
        home: 'index.html'
    };

    // 「HR 字母印章」Logo — 如需更改 Logo，請同步修改 index.html 導覽列及 Favicon
    const LOGO_SVG = `
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="HR Buddy HK Logo">
            <rect width="64" height="64" rx="16" fill="${BRAND.navy}"/>
            <text x="32" y="36" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="23" fill="#FFFFFF" letter-spacing="0.5">HR</text>
            <path d="M20 44.5L27.5 49L44 40" stroke="${BRAND.tealLight}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="50" cy="14" r="3.5" fill="${BRAND.tealLight}"/>
        </svg>`;

    const DISCLAIMERS = {
        legal: '免責聲明：本工具之計算結果及清單僅供日常行政參考，並不構成任何法律或專業意見。一切規定均以香港《僱傭條例》、強積金條例、稅務局及勞工處最新公佈之原文及指引為準。',
        general: '免責聲明：本工具之結果僅供日常行政參考，並不構成任何法律或專業意見。'
    };

    // ==================== 2. TAILWIND CONFIG ====================
    window.tailwind = window.tailwind || {};
    window.tailwind.config = {
        theme: {
            extend: {
                fontFamily: {
                    sans: ['Inter', '"Noto Sans TC"', 'sans-serif']
                },
                colors: {
                    navy: { 800: BRAND.navy, 900: BRAND.navyDark },
                    tealBrand: { 600: BRAND.teal, 700: BRAND.tealDark }
                }
            }
        }
    };

    // ==================== 3. HEAD INJECTION (fonts, favicon, print CSS) ====================
    function injectHead() {
        const head = document.head;

        if (!document.querySelector('link[data-hrb-fonts]')) {
            [
                ['preconnect', 'https://fonts.googleapis.com'],
                ['preconnect', 'https://fonts.gstatic.com']
            ].forEach(([rel, href]) => {
                const l = document.createElement('link');
                l.rel = rel;
                l.href = href;
                if (href.includes('gstatic')) l.crossOrigin = '';
                head.appendChild(l);
            });
            const fonts = document.createElement('link');
            fonts.rel = 'stylesheet';
            fonts.dataset.hrbFonts = '1';
            fonts.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+TC:wght@400;500;600;700;800&display=swap';
            head.appendChild(fonts);
        }

        if (!document.querySelector('link[rel="icon"]')) {
            const icon = document.createElement('link');
            icon.rel = 'icon';
            icon.type = 'image/svg+xml';
            icon.href = 'data:image/svg+xml,' + encodeURIComponent(LOGO_SVG.trim());
            head.appendChild(icon);
        }

        const style = document.createElement('style');
        style.textContent = `
            html { scroll-behavior: smooth; }
            body { background-color: ${BRAND.bg}; }
            .hrb-toast-show { transform: translateY(0) !important; opacity: 1 !important; }
            /* 列印 / 儲存 PDF：隱藏導覽列、按鈕及標記 .no-print 的元素 */
            @media print {
                [data-hrb-header], .no-print, button, #hrb-toast { display: none !important; }
                body { background: #fff !important; }
                .print-break-avoid { break-inside: avoid; }
                .shadow-sm, .shadow, .shadow-md, .shadow-lg { box-shadow: none !important; }
                a[href]::after { content: none !important; }
            }
        `;
        head.appendChild(style);
    }

    // ==================== 4. HEADER / FOOTER INJECTION ====================
    function renderHeader(el) {
        el.className = 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40';
        el.innerHTML = `
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
                <div class="flex items-center gap-2 sm:gap-3 min-w-0">
                    <a href="${BRAND.home}"
                       class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-[#0D9488] text-[#0F2942] hover:text-[#0D9488] text-xs sm:text-sm font-semibold transition shrink-0">
                        <span aria-hidden="true">←</span>
                        <span>返回首頁</span>
                    </a>
                    <a href="${BRAND.home}" class="flex items-center gap-2.5 group min-w-0">
                        <span class="w-9 h-9 sm:w-10 sm:h-10 shrink-0 block transition-transform duration-200 group-hover:scale-105">${LOGO_SVG}</span>
                        <span class="hidden sm:flex items-baseline gap-1.5 leading-tight">
                            <span class="text-base sm:text-lg font-extrabold text-[#0F2942] tracking-tight">${BRAND.siteName}</span>
                            <span class="text-slate-300 font-light">｜</span>
                            <span class="text-sm sm:text-base font-bold text-[#0D9488]">${BRAND.siteNameZh}</span>
                        </span>
                    </a>
                </div>
                <div class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-50/90 border border-teal-200/80 text-[#0D9488] text-[11px] sm:text-xs font-semibold shrink-0">
                    <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                    </svg>
                    <span class="hidden sm:inline">100% 純前端本地運算 · 資料不上傳</span>
                    <span class="sm:hidden">資料不上傳</span>
                </div>
            </div>
        `;
    }

    function renderFooter(el) {
        const type = el.dataset.disclaimer === 'legal' ? 'legal' : 'general';
        el.className = 'bg-white border-t border-slate-200 mt-auto';
        el.innerHTML = `
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-3">
                <div class="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 text-xs text-slate-600 leading-relaxed print-break-avoid">
                    <strong class="text-slate-800">${DISCLAIMERS[type].split('：')[0]}：</strong>${DISCLAIMERS[type].split('：').slice(1).join('：')}
                </div>
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs no-print">
                    <span class="font-extrabold text-[#0F2942]">© ${new Date().getFullYear()} ${BRAND.siteName} ｜ ${BRAND.siteNameZh}</span>
                    <span class="font-semibold text-[#0D9488]">私隱保障：純前端運算，所有資料僅保留於瀏覽器本地，絕不上傳。</span>
                </div>
            </div>
        `;
    }

    function renderToastHost() {
        if (document.getElementById('hrb-toast')) return;
        const t = document.createElement('div');
        t.id = 'hrb-toast';
        t.className = 'fixed bottom-5 right-5 z-50 translate-y-16 opacity-0 transition-all duration-300 pointer-events-none';
        t.innerHTML = `
            <div class="bg-[#0F2942] text-white px-4 py-3 rounded-xl shadow-xl border border-white/10 text-sm font-medium flex items-center gap-2.5">
                <span id="hrb-toast-icon" class="w-5 h-5 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center text-xs font-bold">✓</span>
                <span id="hrb-toast-msg"></span>
            </div>`;
        document.body.appendChild(t);
    }

    // ==================== 5. PUBLIC HELPERS (window.HRB) ====================
    let toastTimer = null;

    const HRB = {
        BRAND,
        LOGO_SVG,
        DISCLAIMERS,

        /** 右下角提示訊息。type: 'success' | 'error' */
        toast(msg, type = 'success') {
            renderToastHost();
            const host = document.getElementById('hrb-toast');
            document.getElementById('hrb-toast-msg').textContent = msg;
            const icon = document.getElementById('hrb-toast-icon');
            icon.textContent = type === 'error' ? '!' : '✓';
            icon.className = type === 'error'
                ? 'w-5 h-5 rounded-full bg-rose-500/20 text-rose-300 flex items-center justify-center text-xs font-bold'
                : 'w-5 h-5 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center text-xs font-bold';
            host.classList.add('hrb-toast-show');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => host.classList.remove('hrb-toast-show'), 2400);
        },

        /** 一鍵複製文字（例如計算步驟），成功後顯示提示 */
        async copyText(text, successMsg = '已複製到剪貼簿') {
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(text);
                } else {
                    const ta = document.createElement('textarea');
                    ta.value = text;
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    ta.remove();
                }
                HRB.toast(successMsg);
                return true;
            } catch (err) {
                HRB.toast('複製失敗，請手動選取文字', 'error');
                return false;
            }
        },

        /** 列印 / 儲存為 PDF */
        print() {
            window.print();
        },

        /**
         * localStorage 暫存（自動加上前綴，避免不同工具互相覆蓋）
         * const store = HRB.store('onboarding');  store.get('state', {}); store.set('state', obj); store.clear();
         */
        store(namespace) {
            const prefix = `hrb_${namespace}_`;
            return {
                get(key, fallback = null) {
                    try {
                        const raw = localStorage.getItem(prefix + key);
                        return raw === null ? fallback : JSON.parse(raw);
                    } catch (err) {
                        return fallback;
                    }
                },
                set(key, value) {
                    try {
                        localStorage.setItem(prefix + key, JSON.stringify(value));
                    } catch (err) {}
                },
                remove(key) {
                    try { localStorage.removeItem(prefix + key); } catch (err) {}
                },
                clear() {
                    try {
                        Object.keys(localStorage)
                            .filter(k => k.startsWith(prefix))
                            .forEach(k => localStorage.removeItem(k));
                    } catch (err) {}
                }
            };
        },

        // ---------- 日期工具 ----------
        /** 將 'YYYY-MM-DD' 轉為本地 Date（避免時區偏移） */
        parseDate(str) {
            if (!str) return null;
            const [y, m, d] = String(str).split('-').map(Number);
            if (!y || !m || !d) return null;
            return new Date(y, m - 1, d);
        },
        /** Date → 'YYYY-MM-DD' */
        toISODate(date) {
            const y = date.getFullYear();
            const m = String(date.getMonth() + 1).padStart(2, '0');
            const d = String(date.getDate()).padStart(2, '0');
            return `${y}-${m}-${d}`;
        },
        addDays(date, n) {
            const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
            d.setDate(d.getDate() + n);
            return d;
        },
        /** 加月份（月尾自動調整，例如 1月31日 + 1個月 → 2月28/29日） */
        addMonths(date, n) {
            const d = new Date(date.getFullYear(), date.getMonth() + n, 1);
            const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            d.setDate(Math.min(date.getDate(), lastDay));
            return d;
        },
        /** 兩日之間相差日數（b - a） */
        diffDays(a, b) {
            const ua = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
            const ub = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
            return Math.round((ub - ua) / 86400000);
        },
        isWeekend(date) {
            const day = date.getDay();
            return day === 0 || day === 6;
        },
        /** 例：2026年12月7日（星期一） */
        formatDate(date, withWeekday = true) {
            if (!date) return '';
            const wd = ['日', '一', '二', '三', '四', '五', '六'][date.getDay()];
            return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日${withWeekday ? `（星期${wd}）` : ''}`;
        },
        /** 例：07 Dec 2026 */
        formatDateEn(date) {
            if (!date) return '';
            return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        },

        // ---------- 數字工具 ----------
        /** 例：HK$12,345.68 */
        formatHKD(n, decimals = 2) {
            const num = Number(n) || 0;
            return 'HK$' + num.toLocaleString('en-HK', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
        },
        /** 四捨五入至指定小數位（避免浮點誤差） */
        round(n, decimals = 2) {
            const f = Math.pow(10, decimals);
            return Math.round((Number(n) + Number.EPSILON) * f) / f;
        },

        // ---------- 匯出工具 ----------
        /** 下載任意文字檔 */
        downloadFile(filename, content, mime = 'text/plain;charset=utf-8') {
            const blob = new Blob([content], { type: mime });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        },

        /**
         * 匯出 .ics 行事曆（全日事件，預設提前 7 日及 1 日提醒）
         * HRB.downloadICS([{ title, date: Date, description }], 'deadlines.ics', { alarms: [7, 1] })
         */
        downloadICS(events, filename = 'hr-buddy-deadlines.ics', opts = {}) {
            const alarms = opts.alarms || [7, 1];
            const esc = s => String(s || '')
                .replace(/\\/g, '\\\\')
                .replace(/;/g, '\\;')
                .replace(/,/g, '\\,')
                .replace(/\r?\n/g, '\\n');
            const ymd = d => HRB.toISODate(d).replace(/-/g, '');
            const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
            const lines = [
                'BEGIN:VCALENDAR',
                'VERSION:2.0',
                'PRODID:-//HR Buddy HK//HR Tools//ZH-HK',
                'CALSCALE:GREGORIAN',
                'METHOD:PUBLISH'
            ];
            (Array.isArray(events) ? events : [events]).forEach((ev, i) => {
                const start = ev.date;
                const end = HRB.addDays(start, 1);
                lines.push(
                    'BEGIN:VEVENT',
                    `UID:${ymd(start)}-${i}-${Math.random().toString(36).slice(2, 10)}@hrbuddy.hk`,
                    `DTSTAMP:${stamp}`,
                    `DTSTART;VALUE=DATE:${ymd(start)}`,
                    `DTEND;VALUE=DATE:${ymd(end)}`,
                    `SUMMARY:${esc(ev.title)}`,
                    `DESCRIPTION:${esc(ev.description)}`
                );
                alarms.forEach(daysBefore => {
                    lines.push(
                        'BEGIN:VALARM',
                        'ACTION:DISPLAY',
                        `DESCRIPTION:${esc(`提醒：${ev.title}（${daysBefore} 日後）`)}`,
                        `TRIGGER:-P${daysBefore}D`,
                        'END:VALARM'
                    );
                });
                lines.push('END:VEVENT');
            });
            lines.push('END:VCALENDAR');
            HRB.downloadFile(filename, lines.join('\r\n'), 'text/calendar;charset=utf-8');
            HRB.toast('已下載 .ics 行事曆檔');
        },

        /** 開啟電郵草稿（mailto:），內容只在用戶自己的電郵程式出現 */
        mailto({ to = '', cc = '', subject = '', body = '' } = {}) {
            const params = [];
            if (cc) params.push('cc=' + encodeURIComponent(cc));
            if (subject) params.push('subject=' + encodeURIComponent(subject));
            if (body) params.push('body=' + encodeURIComponent(body));
            window.location.href = `mailto:${encodeURIComponent(to)}${params.length ? '?' + params.join('&') : ''}`;
        },

        /** 防止 XSS：將用戶輸入轉為安全 HTML 文字 */
        escapeHTML(str) {
            return String(str ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }
    };

    window.HRB = HRB;

    // ==================== 6. BOOTSTRAP ====================
    injectHead();
    function mount() {
        document.querySelectorAll('[data-hrb-header]').forEach(renderHeader);
        document.querySelectorAll('[data-hrb-footer]').forEach(renderFooter);
        renderToastHost();
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount);
    } else {
        mount();
    }
})();
