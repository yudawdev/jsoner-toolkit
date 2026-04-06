// JSONer Chrome Extension - Content Script
// Injects side panel into web pages

(function() {
    'use strict';

    // Prevent multiple injections
    if (window.jsonerInjected) return;
    window.jsonerInjected = true;

    // ===== Translations =====
    const translations = {
        en: {
            navFormat: 'Format',
            navMinify: 'Minify',
            navEscape: 'Escape',
            navValidate: 'Validate',
            navHistory: 'History',
            navSettings: 'Settings',
            openWebVersion: 'Open Web',
            formatTitle: 'Format JSON',
            minifyTitle: 'Minify JSON',
            escapeTitle: 'Escape JSON',
            validateTitle: 'Validate JSON',
            historyTitle: 'History',
            settingsTitle: 'Settings',
            inputLabel: 'INPUT',
            outputLabel: 'OUTPUT',
            formatBtn: 'Format',
            escapeBtn: 'Escape',
            minifyBtn: 'Minify',
            copyBtn: 'Copy',
            downloadBtn: 'Download',
            clearBtn: 'Clear',
            loadSample: 'Load Sample',
            emptyState: 'Paste JSON to format',
            copySuccess: 'Copied!',
            downloadSuccess: 'Downloaded!',
            formatSuccess: 'Formatted!',
            minifySuccess: 'Minified!',
            escapeSuccess: 'Escaped!',
            clearSuccess: 'Cleared!',
            loadSampleSuccess: 'Sample loaded!',
            items: 'items',
            item: 'item',
            errorPrefix: 'Error: ',
            pleaseInputJSON: 'Please input JSON',
            noOutputToCopy: 'No output',
            failedToCopy: 'Copy failed',
            history: 'History',
            clearHistory: 'Clear All',
            noHistory: 'No history',
            historyCleared: 'Cleared',
            historyLoaded: 'Loaded',
            validatePlaceholder: 'Start typing to validate',
            validateValid: 'Valid JSON',
            validateInvalid: 'Invalid JSON',
            settingTheme: 'Theme',
            settingThemeDesc: 'Light or dark mode',
            settingLanguage: 'Language',
            settingLanguageDesc: 'Interface language',
            settingIndent: 'Indentation',
            settingIndentDesc: 'Spaces for format',
            themeLight: 'Light',
            themeDark: 'Dark',
            aboutTitle: 'About',
            aboutDesc: 'Archived JSON toolkit for developers.',
            githubRepo: 'GitHub Repo',
            websiteLink: 'Website'
        },
        zh: {
            navFormat: '格式化',
            navMinify: '压缩',
            navEscape: '转义',
            navValidate: '验证',
            navHistory: '历史',
            navSettings: '设置',
            openWebVersion: '打开网页',
            formatTitle: '格式化 JSON',
            minifyTitle: '压缩 JSON',
            escapeTitle: '转义 JSON',
            validateTitle: '验证 JSON',
            historyTitle: '历史记录',
            settingsTitle: '设置',
            inputLabel: '输入',
            outputLabel: '输出',
            formatBtn: '格式化',
            escapeBtn: '转义',
            minifyBtn: '压缩',
            copyBtn: '复制',
            downloadBtn: '下载',
            clearBtn: '清空',
            loadSample: '加载示例',
            emptyState: '粘贴 JSON 进行格式化',
            copySuccess: '已复制!',
            downloadSuccess: '已下载!',
            formatSuccess: '格式化成功!',
            minifySuccess: '压缩成功!',
            escapeSuccess: '转义成功!',
            clearSuccess: '已清空!',
            loadSampleSuccess: '示例已加载!',
            items: '项',
            item: '项',
            errorPrefix: '错误: ',
            pleaseInputJSON: '请输入 JSON',
            noOutputToCopy: '无输出',
            failedToCopy: '复制失败',
            history: '历史记录',
            clearHistory: '清空',
            noHistory: '暂无记录',
            historyCleared: '已清空',
            historyLoaded: '已加载',
            validatePlaceholder: '输入以验证',
            validateValid: 'JSON 有效',
            validateInvalid: 'JSON 无效',
            settingTheme: '主题',
            settingThemeDesc: '亮色或暗色',
            settingLanguage: '语言',
            settingLanguageDesc: '界面语言',
            settingIndent: '缩进',
            settingIndentDesc: '格式化空格数',
            themeLight: '亮色',
            themeDark: '暗色',
            aboutTitle: '关于',
            aboutDesc: '已归档的开发者 JSON 工具。',
            githubRepo: 'GitHub 仓库',
            websiteLink: '网站'
        }
    };

    const pageTitles = {
        format: 'formatTitle',
        minify: 'minifyTitle',
        escape: 'escapeTitle',
        validate: 'validateTitle',
        history: 'historyTitle',
        settings: 'settingsTitle'
    };

    // ===== State =====
    let currentLang = 'en';
    let currentJSONData = null;
    let indentSize = 2;
    let isPanelOpen = false;
    let panelElement = null;

    const STORAGE_PREFIX = 'jsoner-';
    const HISTORY_KEY = 'jsoner-history';
    const INPUT_KEY = 'jsoner-input';
    const MAX_HISTORY = 10;

    // Helper function to get element within panel (avoids conflicts with host page)
    function getEl(id) {
        // Use panelElement if available (most reliable)
        if (panelElement) {
            return panelElement.querySelector(`#${id}`);
        }
        // Fallback to querying wrapper
        const wrapper = document.getElementById('jsoner-wrapper');
        if (wrapper) {
            return wrapper.querySelector(`#${id}`);
        }
        return document.getElementById(id);
    }

    // ===== Storage Helpers =====
    function saveToStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Storage save error:', e);
        }
    }

    function getFromStorage(key, defaultValue = null) {
        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : defaultValue;
        } catch (e) {
            return defaultValue;
        }
    }

    // ===== Utility Functions =====
    function formatBytes(bytes) {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
    }

    function validateJSON(text) {
        try {
            JSON.parse(text);
            return { valid: true };
        } catch (e) {
            return { valid: false, error: e.message };
        }
    }

    function escapeHtml(text) {
        const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
        return String(text).replace(/[&<>"']/g, m => map[m]);
    }

    // ===== Create Panel HTML =====
    function createPanelHTML() {
        return `
<div class="jsoner-panel" id="jsoner-panel">
    <div class="jsoner-container">
        <!-- Sidebar -->
        <aside class="jsoner-sidebar">
            <div class="jsoner-sidebar-header">
                <a href="https://jsoner.dev" target="_blank" class="jsoner-logo" title="Visit jsoner.dev">
                    <svg viewBox="0 0 100 100" class="jsoner-logo-icon">
                        <path class="brace-left" fill="#1E40AF" d="M35,10 C30,10 28,12 28,17 L28,35 C28,39 26,41 22,41 L22,45 C26,45 28,47 28,51 L28,69 C28,74 30,76 35,76 L38,76 L38,72 L35,72 C33,72 32,71 32,69 L32,51 C32,45 30,42 25,40 C30,38 32,35 32,29 L32,17 C32,15 33,14 35,14 L38,14 L38,10 Z"/>
                        <path class="brace-right" fill="#3B82F6" d="M65,10 C70,10 72,12 72,17 L72,35 C72,39 74,41 78,41 L78,45 C74,45 72,47 72,51 L72,69 C72,74 70,76 65,76 L62,76 L62,72 L65,72 C67,72 68,71 68,69 L68,51 C68,45 70,42 75,40 C70,38 68,35 68,29 L68,17 C68,15 67,14 65,14 L62,14 L62,10 Z"/>
                    </svg>
                    <span class="jsoner-logo-text">JSONer</span>
                </a>
            </div>

            <nav class="jsoner-nav">
                <button type="button" class="jsoner-nav-item active" data-page="format">
                    <span class="jsoner-icon">{ }</span>
                    <span class="jsoner-nav-label" data-i18n="navFormat">Format</span>
                </button>
                <button type="button" class="jsoner-nav-item" data-page="minify">
                    <span class="jsoner-icon">⊟</span>
                    <span class="jsoner-nav-label" data-i18n="navMinify">Minify</span>
                </button>
                <button type="button" class="jsoner-nav-item" data-page="escape">
                    <span class="jsoner-icon">⌘</span>
                    <span class="jsoner-nav-label" data-i18n="navEscape">Escape</span>
                </button>
                <button type="button" class="jsoner-nav-item" data-page="validate">
                    <span class="jsoner-icon">✓</span>
                    <span class="jsoner-nav-label" data-i18n="navValidate">Validate</span>
                </button>
                <div class="jsoner-nav-divider"></div>
                <button type="button" class="jsoner-nav-item" data-page="history">
                    <span class="jsoner-icon">↺</span>
                    <span class="jsoner-nav-label" data-i18n="navHistory">History</span>
                </button>
                <button type="button" class="jsoner-nav-item" data-page="settings">
                    <span class="jsoner-icon">⚙</span>
                    <span class="jsoner-nav-label" data-i18n="navSettings">Settings</span>
                </button>
            </nav>
        </aside>

        <!-- Main Content -->
        <main class="jsoner-main">
            <!-- Header -->
            <header class="jsoner-header">
                <h1 class="jsoner-page-title" id="jsoner-page-title" data-i18n="formatTitle">Format JSON</h1>
                <div class="jsoner-header-actions">
                    <a href="https://github.com/yudawdev/jsoner-toolkit" target="_blank" class="jsoner-header-link" title="Open GitHub Repository">
                        <span>↗</span>
                    </a>
                    <button class="jsoner-icon-btn" id="jsoner-lang-toggle" title="Switch Language">
                        <span class="jsoner-lang-text">EN</span>
                    </button>
                    <button class="jsoner-icon-btn" id="jsoner-theme-toggle" title="Toggle Theme">
                        <span class="jsoner-theme-icon">☀</span>
                    </button>
                    <button class="jsoner-icon-btn jsoner-close-btn" id="jsoner-close-btn" title="Close">
                        <span>✕</span>
                    </button>
                </div>
            </header>

            <!-- Format Page -->
            <div class="jsoner-page active" id="jsoner-page-format">
                <div class="jsoner-simple-editor">
                    <div class="jsoner-editor-panel jsoner-input-panel">
                        <div class="jsoner-panel-header">
                            <div class="jsoner-panel-title">
                                <span class="jsoner-status-dot" id="jsoner-input-status"></span>
                                <span data-i18n="inputLabel">INPUT</span>
                            </div>
                            <div class="jsoner-panel-actions">
                                <button class="jsoner-action-btn jsoner-clear-input-btn" id="jsoner-clear-btn" title="Clear">
                                    <span>🗑</span>
                                </button>
                                <span class="jsoner-size-badge" id="jsoner-input-size">0 B</span>
                            </div>
                        </div>
                        <div class="jsoner-editor-wrapper">
                            <textarea id="jsoner-input-textarea" placeholder="Paste your JSON here..." spellcheck="false"></textarea>
                        </div>
                        <div class="jsoner-error-bar jsoner-hidden" id="jsoner-error-message">
                            <span class="jsoner-error-icon">⚠</span>
                            <span id="jsoner-error-text"></span>
                        </div>
                    </div>

                    <div class="jsoner-action-buttons jsoner-single">
                        <button class="jsoner-btn jsoner-btn-primary" id="jsoner-do-format-btn">
                            <span>{ }</span>
                            <span data-i18n="formatBtn">Format</span>
                        </button>
                    </div>

                    <div class="jsoner-editor-panel jsoner-output-panel">
                        <div class="jsoner-panel-header">
                            <div class="jsoner-panel-title">
                                <span class="jsoner-status-dot" id="jsoner-output-status"></span>
                                <span data-i18n="outputLabel">OUTPUT</span>
                            </div>
                            <div class="jsoner-panel-actions">
                                <button class="jsoner-action-btn" id="jsoner-copy-btn" title="Copy">
                                    <span>📋</span>
                                </button>
                                <button class="jsoner-action-btn" id="jsoner-download-btn" title="Download">
                                    <span>⬇</span>
                                </button>
                            </div>
                        </div>
                        <div class="jsoner-output-wrapper">
                            <div class="jsoner-json-viewer" id="jsoner-json-output"></div>
                            <div class="jsoner-empty-state" id="jsoner-empty-state">
                                <span class="jsoner-empty-icon">{ }</span>
                                <span data-i18n="emptyState">Paste JSON to format</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Minify Page -->
            <div class="jsoner-page" id="jsoner-page-minify">
                <div class="jsoner-simple-editor">
                    <div class="jsoner-editor-panel">
                        <div class="jsoner-panel-header">
                            <div class="jsoner-panel-title">
                                <span class="jsoner-status-dot" id="jsoner-minify-input-status"></span>
                                <span data-i18n="inputLabel">INPUT JSON</span>
                            </div>
                        </div>
                        <div class="jsoner-editor-wrapper">
                            <textarea id="jsoner-minify-input" placeholder="Paste your JSON here..." spellcheck="false"></textarea>
                        </div>
                    </div>
                    <div class="jsoner-action-buttons jsoner-single">
                        <button class="jsoner-btn jsoner-btn-primary" id="jsoner-do-minify-btn">
                            <span>⊟</span>
                            <span data-i18n="minifyBtn">Minify</span>
                        </button>
                    </div>
                    <div class="jsoner-editor-panel">
                        <div class="jsoner-panel-header">
                            <div class="jsoner-panel-title">
                                <span class="jsoner-status-dot" id="jsoner-minify-output-status"></span>
                                <span data-i18n="outputLabel">OUTPUT</span>
                            </div>
                            <div class="jsoner-panel-actions">
                                <button class="jsoner-action-btn" id="jsoner-minify-copy-btn" title="Copy">
                                    <span>📋</span>
                                </button>
                            </div>
                        </div>
                        <div class="jsoner-editor-wrapper">
                            <textarea id="jsoner-minify-output" readonly placeholder="Minified JSON..."></textarea>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Escape Page -->
            <div class="jsoner-page" id="jsoner-page-escape">
                <div class="jsoner-simple-editor">
                    <div class="jsoner-editor-panel">
                        <div class="jsoner-panel-header">
                            <div class="jsoner-panel-title">
                                <span class="jsoner-status-dot" id="jsoner-escape-input-status"></span>
                                <span data-i18n="inputLabel">INPUT JSON</span>
                            </div>
                        </div>
                        <div class="jsoner-editor-wrapper">
                            <textarea id="jsoner-escape-input" placeholder="Paste your JSON here..." spellcheck="false"></textarea>
                        </div>
                    </div>
                    <div class="jsoner-action-buttons jsoner-single">
                        <button class="jsoner-btn jsoner-btn-primary" id="jsoner-do-escape-btn">
                            <span>⌘</span>
                            <span data-i18n="escapeBtn">Escape</span>
                        </button>
                    </div>
                    <div class="jsoner-editor-panel">
                        <div class="jsoner-panel-header">
                            <div class="jsoner-panel-title">
                                <span class="jsoner-status-dot" id="jsoner-escape-output-status"></span>
                                <span data-i18n="outputLabel">OUTPUT</span>
                            </div>
                            <div class="jsoner-panel-actions">
                                <button class="jsoner-action-btn" id="jsoner-escape-copy-btn" title="Copy">
                                    <span>📋</span>
                                </button>
                            </div>
                        </div>
                        <div class="jsoner-editor-wrapper">
                            <textarea id="jsoner-escape-output" readonly placeholder="Escaped string..."></textarea>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Validate Page -->
            <div class="jsoner-page" id="jsoner-page-validate">
                <div class="jsoner-validate-container">
                    <div class="jsoner-editor-panel jsoner-full-height">
                        <div class="jsoner-panel-header">
                            <div class="jsoner-panel-title">
                                <span class="jsoner-status-dot" id="jsoner-validate-status"></span>
                                <span data-i18n="inputLabel">INPUT JSON</span>
                            </div>
                        </div>
                        <div class="jsoner-editor-wrapper">
                            <textarea id="jsoner-validate-input" placeholder="Paste JSON to validate..." spellcheck="false"></textarea>
                        </div>
                    </div>
                    <div class="jsoner-validate-result" id="jsoner-validate-result">
                        <div class="jsoner-result-placeholder">
                            <span>?</span>
                            <span data-i18n="validatePlaceholder">Start typing to validate</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- History Page -->
            <div class="jsoner-page" id="jsoner-page-history">
                <div class="jsoner-history-container">
                    <div class="jsoner-history-header">
                        <span data-i18n="historyTitle">Recent JSON</span>
                        <button class="jsoner-text-btn jsoner-danger" id="jsoner-clear-history-btn">
                            <span data-i18n="clearHistory">Clear All</span>
                        </button>
                    </div>
                    <div class="jsoner-history-list" id="jsoner-history-list">
                        <div class="jsoner-empty-history">
                            <span>↺</span>
                            <span data-i18n="noHistory">No history</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Settings Page -->
            <div class="jsoner-page" id="jsoner-page-settings">
                <div class="jsoner-settings-container">
                    <div class="jsoner-setting-group">
                        <div class="jsoner-setting-item">
                            <div class="jsoner-setting-info">
                                <span class="jsoner-setting-label" data-i18n="settingTheme">Theme</span>
                                <span class="jsoner-setting-desc" data-i18n="settingThemeDesc">Light or dark mode</span>
                            </div>
                            <div class="jsoner-setting-control">
                                <select id="jsoner-theme-select">
                                    <option value="light" data-i18n="themeLight">Light</option>
                                    <option value="dark" data-i18n="themeDark">Dark</option>
                                </select>
                            </div>
                        </div>
                        <div class="jsoner-setting-item">
                            <div class="jsoner-setting-info">
                                <span class="jsoner-setting-label" data-i18n="settingLanguage">Language</span>
                                <span class="jsoner-setting-desc" data-i18n="settingLanguageDesc">Interface language</span>
                            </div>
                            <div class="jsoner-setting-control">
                                <select id="jsoner-language-select">
                                    <option value="en">English</option>
                                    <option value="zh">中文</option>
                                </select>
                            </div>
                        </div>
                        <div class="jsoner-setting-item">
                            <div class="jsoner-setting-info">
                                <span class="jsoner-setting-label" data-i18n="settingIndent">Indentation</span>
                                <span class="jsoner-setting-desc" data-i18n="settingIndentDesc">Spaces for format</span>
                            </div>
                            <div class="jsoner-setting-control">
                                <select id="jsoner-indent-select">
                                    <option value="2">2 spaces</option>
                                    <option value="4">4 spaces</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="jsoner-setting-group">
                        <div class="jsoner-setting-header" data-i18n="aboutTitle">About</div>
                        <div class="jsoner-about-info">
                            <p><strong>JSONer</strong> v1.0.0</p>
                            <p data-i18n="aboutDesc">JSON toolkit for developers.</p>
                            <a href="https://github.com/yudawdev/jsoner-toolkit" target="_blank" class="jsoner-about-link" data-i18n="githubRepo">GitHub Repo</a>
                            <a href="https://jsoner.dev" target="_blank" class="jsoner-about-link" data-i18n="websiteLink">Website</a>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <!-- Toast Container -->
    <div class="jsoner-toast-container" id="jsoner-toast-container"></div>
</div>
        `;
    }

    // ===== Create and Inject Panel =====
    function createPanel() {
        if (panelElement) return;

        panelElement = document.createElement('div');
        panelElement.id = 'jsoner-wrapper';
        panelElement.innerHTML = createPanelHTML();
        document.body.appendChild(panelElement);

        // Initialize after DOM is ready
        setTimeout(() => {
            initializePanel();
            restoreState();
        }, 0);
    }

    // ===== Show/Hide Panel =====
    function showPanel() {
        if (!panelElement) createPanel();
        panelElement.classList.add('jsoner-open');
        isPanelOpen = true;
    }

    function hidePanel() {
        if (panelElement) {
            panelElement.classList.remove('jsoner-open');
        }
        isPanelOpen = false;
    }

    function togglePanel() {
        if (isPanelOpen) {
            hidePanel();
        } else {
            showPanel();
        }
    }

    // ===== Toast =====
    function showToast(message, type = 'success') {
        const container = getEl('jsoner-toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `jsoner-toast jsoner-toast-${type}`;
        toast.innerHTML = `<span>${type === 'success' ? '✓' : '✗'}</span><span>${message}</span>`;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100px)';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    // ===== History Management =====
    function getHistory() {
        return getFromStorage(HISTORY_KEY, []);
    }

    function saveToHistory(content) {
        if (!content || !content.trim()) return;
        const validation = validateJSON(content);
        if (!validation.valid) return;

        let history = getHistory();
        const exists = history.some(item => item.content === content);
        if (exists) return;

        history.unshift({
            id: Date.now(),
            content: content,
            preview: content.substring(0, 50) + (content.length > 50 ? '...' : ''),
            timestamp: new Date().toISOString()
        });

        if (history.length > MAX_HISTORY) {
            history = history.slice(0, MAX_HISTORY);
        }

        saveToStorage(HISTORY_KEY, history);
    }

    function formatTime(isoString) {
        const date = new Date(isoString);
        const now = new Date();
        const diff = now - date;

        if (diff < 60000) return currentLang === 'en' ? 'Just now' : '刚刚';
        if (diff < 3600000) {
            const minutes = Math.floor(diff / 60000);
            return currentLang === 'en' ? `${minutes}m ago` : `${minutes}分钟前`;
        }
        if (diff < 86400000) {
            const hours = Math.floor(diff / 3600000);
            return currentLang === 'en' ? `${hours}h ago` : `${hours}小时前`;
        }
        const days = Math.floor(diff / 86400000);
        return currentLang === 'en' ? `${days}d ago` : `${days}天前`;
    }

    function renderHistoryPage() {
        const historyList = getEl('jsoner-history-list');
        if (!historyList) return;

        const history = getHistory();

        if (history.length === 0) {
            historyList.innerHTML = `
                <div class="jsoner-empty-history">
                    <span>↺</span>
                    <span data-i18n="noHistory">${translations[currentLang].noHistory}</span>
                </div>
            `;
            return;
        }

        historyList.innerHTML = history.map(item => `
            <div class="jsoner-history-item" data-id="${item.id}">
                <div class="jsoner-history-item-header">
                    <span class="jsoner-history-time">${formatTime(item.timestamp)}</span>
                    <button class="jsoner-history-delete" data-id="${item.id}">✕</button>
                </div>
                <div class="jsoner-history-preview">${escapeHtml(item.preview)}</div>
            </div>
        `).join('');

        // Bind events
        historyList.querySelectorAll('.jsoner-history-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (e.target.closest('.jsoner-history-delete')) return;
                const id = parseInt(item.dataset.id);
                const historyItem = history.find(h => h.id === id);
                if (historyItem) {
                    const textarea = getEl('jsoner-input-textarea');
                    textarea.value = historyItem.content;
                    saveInputContent();
                    updateInputSize();
                    // Validate and update status
                    const validation = validateJSON(historyItem.content);
                    const status = getEl('jsoner-input-status');
                    if (status) {
                        if (validation.valid) {
                            status.classList.add('success');
                            status.classList.remove('error');
                            hideError();
                        } else {
                            status.classList.add('error');
                            status.classList.remove('success');
                        }
                    }
                    switchToPage('format');
                    showToast(translations[currentLang].historyLoaded);
                }
            });
        });

        historyList.querySelectorAll('.jsoner-history-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                let history = getHistory();
                history = history.filter(item => item.id !== id);
                saveToStorage(HISTORY_KEY, history);
                renderHistoryPage();
            });
        });
    }

    // ===== JSON Tree Renderer =====
    function renderJSONTree(data, parentElement, isRoot = true) {
        if (isRoot) parentElement.innerHTML = '';

        const type = Array.isArray(data) ? 'array' : typeof data;

        if (type === 'object' && data !== null) {
            renderObject(data, parentElement, isRoot);
        } else if (type === 'array') {
            renderArray(data, parentElement, isRoot);
        } else {
            renderPrimitive(data, parentElement);
        }
    }

    function renderObject(obj, parentElement, isRoot = false) {
        const keys = Object.keys(obj);
        const count = keys.length;

        const wrapper = document.createElement('div');
        wrapper.className = 'jsoner-json-object';

        const openLine = document.createElement('div');
        openLine.className = 'jsoner-json-line';

        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'jsoner-json-children';

        const countSpan = document.createElement('span');
        countSpan.className = 'jsoner-json-count';
        countSpan.style.display = 'none';
        countSpan.textContent = ` ${count} ${count === 1 ? translations[currentLang].item : translations[currentLang].items} }`;

        if (!isRoot && count > 0) {
            const toggle = document.createElement('span');
            toggle.className = 'jsoner-json-toggle';
            toggle.textContent = '▼';
            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                const isCollapsed = toggle.classList.toggle('collapsed');
                childrenDiv.classList.toggle('collapsed');
                countSpan.style.display = isCollapsed ? 'inline' : 'none';
            });
            openLine.appendChild(toggle);
        }

        const openBrace = document.createElement('span');
        openBrace.className = 'jsoner-json-punctuation';
        openBrace.textContent = '{';
        openLine.appendChild(openBrace);
        openLine.appendChild(countSpan);

        wrapper.appendChild(openLine);

        keys.forEach((key, index) => {
            const line = document.createElement('div');
            line.className = 'jsoner-json-line';
            const value = obj[key];
            const hasComma = index < keys.length - 1;

            if (typeof value === 'object' && value !== null) {
                line.innerHTML = `<span class="jsoner-json-key">"${escapeHtml(key)}"</span><span class="jsoner-json-punctuation">: </span>`;
                childrenDiv.appendChild(line);
                renderJSONTree(value, childrenDiv, false);
                if (hasComma) {
                    const lastChild = childrenDiv.lastChild;
                    if (lastChild) {
                        const comma = document.createElement('span');
                        comma.className = 'jsoner-json-punctuation';
                        comma.textContent = ',';
                        lastChild.appendChild(comma);
                    }
                }
            } else {
                line.innerHTML = `<span class="jsoner-json-key">"${escapeHtml(key)}"</span><span class="jsoner-json-punctuation">: </span>${renderValue(value)}${hasComma ? '<span class="jsoner-json-punctuation">,</span>' : ''}`;
                childrenDiv.appendChild(line);
            }
        });

        wrapper.appendChild(childrenDiv);

        const closeLine = document.createElement('div');
        closeLine.className = 'jsoner-json-line';
        closeLine.innerHTML = '<span class="jsoner-json-punctuation">}</span>';
        wrapper.appendChild(closeLine);

        parentElement.appendChild(wrapper);
    }

    function renderArray(arr, parentElement, isRoot = false) {
        const count = arr.length;

        const wrapper = document.createElement('div');
        wrapper.className = 'jsoner-json-array';

        const openLine = document.createElement('div');
        openLine.className = 'jsoner-json-line';

        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'jsoner-json-children';

        const countSpan = document.createElement('span');
        countSpan.className = 'jsoner-json-count';
        countSpan.style.display = 'none';
        countSpan.textContent = ` ${count} ${count === 1 ? translations[currentLang].item : translations[currentLang].items} ]`;

        if (!isRoot && count > 0) {
            const toggle = document.createElement('span');
            toggle.className = 'jsoner-json-toggle';
            toggle.textContent = '▼';
            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                const isCollapsed = toggle.classList.toggle('collapsed');
                childrenDiv.classList.toggle('collapsed');
                countSpan.style.display = isCollapsed ? 'inline' : 'none';
            });
            openLine.appendChild(toggle);
        }

        const openBracket = document.createElement('span');
        openBracket.className = 'jsoner-json-punctuation';
        openBracket.textContent = '[';
        openLine.appendChild(openBracket);
        openLine.appendChild(countSpan);

        wrapper.appendChild(openLine);

        arr.forEach((item, index) => {
            const hasComma = index < arr.length - 1;

            if (typeof item === 'object' && item !== null) {
                renderJSONTree(item, childrenDiv, false);
                if (hasComma) {
                    const lastChild = childrenDiv.lastChild;
                    if (lastChild) {
                        const comma = document.createElement('span');
                        comma.className = 'jsoner-json-punctuation';
                        comma.textContent = ',';
                        lastChild.appendChild(comma);
                    }
                }
            } else {
                const line = document.createElement('div');
                line.className = 'jsoner-json-line';
                line.innerHTML = `${renderValue(item)}${hasComma ? '<span class="jsoner-json-punctuation">,</span>' : ''}`;
                childrenDiv.appendChild(line);
            }
        });

        wrapper.appendChild(childrenDiv);

        const closeLine = document.createElement('div');
        closeLine.className = 'jsoner-json-line';
        closeLine.innerHTML = '<span class="jsoner-json-punctuation">]</span>';
        wrapper.appendChild(closeLine);

        parentElement.appendChild(wrapper);
    }

    function renderPrimitive(value, parentElement) {
        const line = document.createElement('div');
        line.className = 'jsoner-json-line';
        line.innerHTML = renderValue(value);
        parentElement.appendChild(line);
    }

    function renderValue(value) {
        if (value === null) return '<span class="jsoner-json-null">null</span>';
        if (typeof value === 'boolean') return `<span class="jsoner-json-boolean">${value}</span>`;
        if (typeof value === 'number') return `<span class="jsoner-json-number">${value}</span>`;
        if (typeof value === 'string') return `<span class="jsoner-json-string">"${escapeHtml(value)}"</span>`;
        return String(value);
    }

    // ===== Input Persistence =====
    function saveInputContent() {
        const textarea = getEl('jsoner-input-textarea');
        if (textarea) {
            saveToStorage(INPUT_KEY, textarea.value);
        }
    }

    function restoreInputContent() {
        const textarea = getEl('jsoner-input-textarea');
        const saved = getFromStorage(INPUT_KEY, '');
        if (textarea && saved) {
            textarea.value = saved;
            updateInputSize();
            // Validate only (no auto-format)
            if (saved.trim()) {
                const validation = validateJSON(saved);
                const status = getEl('jsoner-input-status');
                if (status) {
                    if (validation.valid) {
                        status.classList.add('success');
                        status.classList.remove('error');
                    } else {
                        status.classList.add('error');
                        status.classList.remove('success');
                    }
                }
            }
        }
    }

    // ===== Core Functions =====
    function updateInputSize() {
        const textarea = getEl('jsoner-input-textarea');
        const sizeEl = getEl('jsoner-input-size');
        if (textarea && sizeEl) {
            const bytes = new Blob([textarea.value]).size;
            sizeEl.textContent = formatBytes(bytes);
        }
    }

    function showError(message) {
        const errorBar = getEl('jsoner-error-message');
        const errorText = getEl('jsoner-error-text');
        const inputStatus = getEl('jsoner-input-status');

        if (errorBar && errorText) {
            errorText.textContent = message;
            errorBar.classList.remove('jsoner-hidden');
        }
        if (inputStatus) {
            inputStatus.classList.remove('success');
            inputStatus.classList.add('error');
        }
    }

    function hideError() {
        const errorBar = getEl('jsoner-error-message');
        const inputStatus = getEl('jsoner-input-status');

        if (errorBar) errorBar.classList.add('jsoner-hidden');
        if (inputStatus) inputStatus.classList.remove('error', 'success');
    }

    function formatJSON() {
        const input = getEl('jsoner-input-textarea').value.trim();
        const jsonOutput = getEl('jsoner-json-output');
        const emptyState = getEl('jsoner-empty-state');
        const outputStatus = getEl('jsoner-output-status');
        const inputStatus = getEl('jsoner-input-status');

        if (!input) {
            showToast(translations[currentLang].pleaseInputJSON, 'error');
            return;
        }

        const validation = validateJSON(input);
        if (!validation.valid) {
            showError(`${translations[currentLang].errorPrefix}${validation.error}`);
            return;
        }

        hideError();

        try {
            const parsed = JSON.parse(input);
            currentJSONData = parsed;

            jsonOutput.innerHTML = '';
            renderJSONTree(parsed, jsonOutput);

            emptyState.classList.add('jsoner-hidden');
            outputStatus.classList.add('success');
            inputStatus.classList.remove('error');
            inputStatus.classList.add('success');

            saveToHistory(input);
            showToast(translations[currentLang].formatSuccess);
        } catch (e) {
            showError(`${translations[currentLang].errorPrefix}${e.message}`);
        }
    }

    // Real-time format without toast (called on input change)
    function formatJSONRealtime(input) {
        const jsonOutput = getEl('jsoner-json-output');
        const emptyState = getEl('jsoner-empty-state');
        const outputStatus = getEl('jsoner-output-status');

        try {
            const parsed = JSON.parse(input);
            currentJSONData = parsed;

            jsonOutput.innerHTML = '';
            renderJSONTree(parsed, jsonOutput);

            emptyState.classList.add('jsoner-hidden');
            outputStatus.classList.add('success');

            // Save to history (debounced)
            saveToHistory(input);
        } catch (e) {
            // Silent fail for real-time - error shown separately
        }
    }

    function minifyJSON(inputId = 'jsoner-input-textarea', outputId = null) {
        const input = getEl(inputId).value.trim();

        if (!input) {
            showToast(translations[currentLang].pleaseInputJSON, 'error');
            return;
        }

        const validation = validateJSON(input);
        if (!validation.valid) {
            showToast(translations[currentLang].errorPrefix + validation.error, 'error');
            return;
        }

        try {
            const parsed = JSON.parse(input);
            const minified = JSON.stringify(parsed);

            if (outputId) {
                getEl(outputId).value = minified;
                const status = getEl('jsoner-minify-output-status');
                if (status) status.classList.add('success');
            } else {
                const jsonOutput = getEl('jsoner-json-output');
                const emptyState = getEl('jsoner-empty-state');
                jsonOutput.innerHTML = `<pre class="jsoner-json-pre">${escapeHtml(minified)}</pre>`;
                currentJSONData = null;
                emptyState.classList.add('jsoner-hidden');
                getEl('jsoner-output-status').classList.add('success');
            }

            saveToHistory(input);
            showToast(translations[currentLang].minifySuccess);
        } catch (e) {
            showToast(translations[currentLang].errorPrefix + e.message, 'error');
        }
    }

    function escapeJSON(inputId = 'jsoner-input-textarea', outputId = null) {
        const input = getEl(inputId).value.trim();

        if (!input) {
            showToast(translations[currentLang].pleaseInputJSON, 'error');
            return;
        }

        const validation = validateJSON(input);
        if (!validation.valid) {
            showToast(translations[currentLang].errorPrefix + validation.error, 'error');
            return;
        }

        try {
            const parsed = JSON.parse(input);
            const escaped = JSON.stringify(JSON.stringify(parsed));

            if (outputId) {
                getEl(outputId).value = escaped;
                const status = getEl('jsoner-escape-output-status');
                if (status) status.classList.add('success');
            } else {
                const jsonOutput = getEl('jsoner-json-output');
                const emptyState = getEl('jsoner-empty-state');
                jsonOutput.innerHTML = `<pre class="jsoner-json-pre jsoner-json-string">${escapeHtml(escaped)}</pre>`;
                currentJSONData = null;
                emptyState.classList.add('jsoner-hidden');
                getEl('jsoner-output-status').classList.add('success');
            }

            saveToHistory(input);
            showToast(translations[currentLang].escapeSuccess);
        } catch (e) {
            showToast(translations[currentLang].errorPrefix + e.message, 'error');
        }
    }

    function validateInput() {
        const input = getEl('jsoner-validate-input').value.trim();
        const resultEl = getEl('jsoner-validate-result');
        const statusEl = getEl('jsoner-validate-status');

        if (!input) {
            resultEl.innerHTML = `
                <div class="jsoner-result-placeholder">
                    <span>?</span>
                    <span data-i18n="validatePlaceholder">${translations[currentLang].validatePlaceholder}</span>
                </div>
            `;
            statusEl.classList.remove('success', 'error');
            return;
        }

        const validation = validateJSON(input);

        if (validation.valid) {
            resultEl.innerHTML = `
                <div class="jsoner-validate-success">
                    <span>✓</span>
                    <span data-i18n="validateValid">${translations[currentLang].validateValid}</span>
                </div>
            `;
            statusEl.classList.remove('error');
            statusEl.classList.add('success');
        } else {
            resultEl.innerHTML = `
                <div class="jsoner-validate-error">
                    <div class="jsoner-error-title">
                        <span>✗</span>
                        <span data-i18n="validateInvalid">${translations[currentLang].validateInvalid}</span>
                    </div>
                    <div class="jsoner-error-detail">${escapeHtml(validation.error)}</div>
                </div>
            `;
            statusEl.classList.remove('success');
            statusEl.classList.add('error');
        }
    }

    async function copyToClipboard(outputId = null) {
        let text = '';

        if (outputId) {
            text = getEl(outputId).value;
        } else if (currentJSONData) {
            text = JSON.stringify(currentJSONData, null, indentSize);
        } else {
            const jsonOutput = getEl('jsoner-json-output');
            text = jsonOutput.textContent;
        }

        if (!text.trim()) {
            showToast(translations[currentLang].noOutputToCopy, 'error');
            return;
        }

        try {
            await navigator.clipboard.writeText(text);
            showToast(translations[currentLang].copySuccess);
        } catch (e) {
            showToast(translations[currentLang].failedToCopy, 'error');
        }
    }

    function downloadFile() {
        let text = '';

        if (currentJSONData) {
            text = JSON.stringify(currentJSONData, null, indentSize);
        } else {
            text = getEl('jsoner-json-output').textContent;
        }

        if (!text.trim()) {
            showToast(translations[currentLang].noOutputToCopy, 'error');
            return;
        }

        const blob = new Blob([text], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `output-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showToast(translations[currentLang].downloadSuccess);
    }

    function clearAll() {
        getEl('jsoner-input-textarea').value = '';
        getEl('jsoner-json-output').innerHTML = '';
        getEl('jsoner-empty-state').classList.remove('jsoner-hidden');

        currentJSONData = null;
        updateInputSize();
        hideError();

        // Clear saved input
        saveToStorage(INPUT_KEY, '');

        getEl('jsoner-input-status').classList.remove('success', 'error');
        getEl('jsoner-output-status').classList.remove('success');

        showToast(translations[currentLang].clearSuccess);
    }

    function loadSample() {
        const sample = {
            "name": "JSONer",
            "tagline": "JSON Toolkit",
            "version": "1.0.0",
            "features": ["Format", "Minify", "Escape", "Validate"],
            "settings": { "theme": "auto", "language": "en" },
            "active": true
        };

        getEl('jsoner-input-textarea').value = JSON.stringify(sample, null, 2);
        saveInputContent();
        updateInputSize();
        hideError();
        getEl('jsoner-input-status').classList.add('success');

        showToast(translations[currentLang].loadSampleSuccess);
    }

    // ===== Page Navigation =====
    function switchToPage(pageName) {
        if (!panelElement) {
            console.error('JSONer: panelElement not found in switchToPage');
            return;
        }

        console.log('JSONer: Switching to page:', pageName);

        // Update nav items (scoped to panelElement)
        panelElement.querySelectorAll('.jsoner-nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.page === pageName) {
                item.classList.add('active');
            }
        });

        // Update pages (scoped to panelElement)
        panelElement.querySelectorAll('.jsoner-page').forEach(page => {
            page.classList.remove('active');
        });

        const targetPage = panelElement.querySelector(`#jsoner-page-${pageName}`);
        if (targetPage) {
            targetPage.classList.add('active');
            console.log('JSONer: Activated page:', pageName);
        } else {
            console.error('JSONer: Target page not found:', pageName);
        }

        const titleKey = pageTitles[pageName];
        const titleEl = panelElement.querySelector('#jsoner-page-title');
        if (titleEl) {
            titleEl.textContent = translations[currentLang][titleKey];
            titleEl.setAttribute('data-i18n', titleKey);
        }

        if (pageName === 'history') {
            renderHistoryPage();
        }
    }

    // ===== Theme =====
    function setTheme(theme) {
        if (!panelElement) return;

        const panel = panelElement.querySelector('#jsoner-panel');
        if (panel) {
            panel.classList.toggle('jsoner-dark', theme === 'dark');
        }
        const themeIcon = panelElement.querySelector('.jsoner-theme-icon');
        if (themeIcon) {
            themeIcon.textContent = theme === 'dark' ? '☾' : '☀';
        }
        const themeSelect = panelElement.querySelector('#jsoner-theme-select');
        if (themeSelect) {
            themeSelect.value = theme;
        }
        saveToStorage(STORAGE_PREFIX + 'theme', theme);
    }

    // ===== Language =====
    function updateLanguage() {
        if (!panelElement) return;

        panelElement.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[currentLang][key]) {
                el.textContent = translations[currentLang][key];
            }
        });

        const langText = panelElement.querySelector('.jsoner-lang-text');
        if (langText) {
            langText.textContent = currentLang === 'en' ? 'EN' : '中文';
        }
    }

    function setLanguage(lang) {
        currentLang = lang;
        saveToStorage(STORAGE_PREFIX + 'language', lang);
        updateLanguage();

        if (panelElement) {
            const langSelect = panelElement.querySelector('#jsoner-language-select');
            if (langSelect) langSelect.value = lang;
        }
    }

    // ===== Restore State =====
    function restoreState() {
        // Theme
        const savedTheme = getFromStorage(STORAGE_PREFIX + 'theme', 'light');
        setTheme(savedTheme);

        // Language
        const savedLang = getFromStorage(STORAGE_PREFIX + 'language', 'en');
        setLanguage(savedLang);

        // Indent
        const savedIndent = getFromStorage(STORAGE_PREFIX + 'indent', 2);
        indentSize = savedIndent;
        if (panelElement) {
            const indentSelect = panelElement.querySelector('#jsoner-indent-select');
            if (indentSelect) indentSelect.value = savedIndent;
        }

        // Restore input content
        restoreInputContent();
    }

    // ===== Initialize Panel =====
    function initializePanel() {
        if (!panelElement) {
            console.error('JSONer: panelElement not found');
            return;
        }

        // Helper to safely get element and add event listener
        function addEvent(selector, event, handler) {
            const el = panelElement.querySelector(selector);
            if (el) {
                el.addEventListener(event, handler);
            } else {
                console.warn('JSONer: Element not found:', selector);
            }
        }

        // Close button
        addEvent('#jsoner-close-btn', 'click', hidePanel);

        // Navigation - scope to panelElement
        const navItems = panelElement.querySelectorAll('.jsoner-nav-item');
        console.log('JSONer: Found', navItems.length, 'nav items');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const page = item.dataset.page;
                console.log('JSONer: Nav clicked, switching to', page);
                switchToPage(page);
            });
        });

        // Format page buttons
        addEvent('#jsoner-copy-btn', 'click', () => copyToClipboard());
        addEvent('#jsoner-download-btn', 'click', downloadFile);
        addEvent('#jsoner-clear-btn', 'click', clearAll);
        addEvent('#jsoner-do-format-btn', 'click', formatJSON);

        // Input validation (no auto-format, just validate)
        const inputTextarea = panelElement.querySelector('#jsoner-input-textarea');

        function validateInputText() {
            updateInputSize();
            saveInputContent();

            const text = inputTextarea ? inputTextarea.value.trim() : '';
            if (text) {
                const validation = validateJSON(text);
                const status = panelElement.querySelector('#jsoner-input-status');
                if (validation.valid) {
                    hideError();
                    if (status) {
                        status.classList.remove('error');
                        status.classList.add('success');
                    }
                } else {
                    showError(`${translations[currentLang].errorPrefix}${validation.error}`);
                    if (status) {
                        status.classList.remove('success');
                        status.classList.add('error');
                    }
                }
            } else {
                hideError();
                const inputStatus = panelElement.querySelector('#jsoner-input-status');
                if (inputStatus) inputStatus.classList.remove('success', 'error');
            }
        }

        if (inputTextarea) {
            inputTextarea.addEventListener('input', validateInputText);
            inputTextarea.addEventListener('paste', () => {
                setTimeout(validateInputText, 10);
            });
        }

        // Minify page
        addEvent('#jsoner-do-minify-btn', 'click', () => minifyJSON('jsoner-minify-input', 'jsoner-minify-output'));
        addEvent('#jsoner-minify-copy-btn', 'click', () => copyToClipboard('jsoner-minify-output'));

        // Escape page
        addEvent('#jsoner-do-escape-btn', 'click', () => escapeJSON('jsoner-escape-input', 'jsoner-escape-output'));
        addEvent('#jsoner-escape-copy-btn', 'click', () => copyToClipboard('jsoner-escape-output'));

        // Validate page
        addEvent('#jsoner-validate-input', 'input', validateInput);

        // History
        addEvent('#jsoner-clear-history-btn', 'click', () => {
            saveToStorage(HISTORY_KEY, []);
            renderHistoryPage();
            showToast(translations[currentLang].historyCleared);
        });

        // Theme toggle
        addEvent('#jsoner-theme-toggle', 'click', () => {
            const panel = panelElement.querySelector('#jsoner-panel');
            const isDark = panel && panel.classList.contains('jsoner-dark');
            setTheme(isDark ? 'light' : 'dark');
        });

        // Language toggle
        addEvent('#jsoner-lang-toggle', 'click', () => {
            setLanguage(currentLang === 'en' ? 'zh' : 'en');
        });

        // Settings
        addEvent('#jsoner-theme-select', 'change', (e) => {
            setTheme(e.target.value);
        });

        addEvent('#jsoner-language-select', 'change', (e) => {
            setLanguage(e.target.value);
        });

        addEvent('#jsoner-indent-select', 'change', (e) => {
            indentSize = parseInt(e.target.value);
            saveToStorage(STORAGE_PREFIX + 'indent', indentSize);
        });

        // Initialize
        updateInputSize();

        console.log('JSONer: Panel initialized successfully');
    }

    // ===== Listen for messages from background script =====
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === 'togglePanel') {
            togglePanel();
            sendResponse({ success: true });
        }
        return true;
    });

    // Create panel on load (hidden by default)
    createPanel();

})();
