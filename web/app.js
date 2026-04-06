// ===== 全局变量 =====
const translations = {
    en: {
        inputLabel: 'INPUT JSON',
        outputLabel: 'OUTPUT',
        formatBtn: 'Format',
        escapeBtn: 'Escape',
        unescapeBtn: 'Unescape',
        minifyBtn: 'Minify',
        copyBtn: 'Copy',
        downloadBtn: 'Download',
        clearBtn: 'Clear',
        loadSample: 'Load Sample',
        inputTab: 'Input',
        outputTab: 'Result',
        emptyState: 'No output generated',
        processing: 'Processing...',
        copySuccess: 'Copied to clipboard!',
        downloadSuccess: 'File downloaded successfully!',
        formatSuccess: 'JSON formatted successfully!',
        minifySuccess: 'JSON minified successfully!',
        escapeSuccess: 'JSON escaped successfully!',
        unescapeSuccess: 'JSON unescaped successfully!',
        clearSuccess: 'Cleared successfully!',
        loadSampleSuccess: 'Sample loaded successfully!',
        invalidJSON: 'Invalid JSON',
        items: 'items',
        item: 'item',
        // 错误提示
        errorPrefix: 'Error: ',
        pleaseInputJSON: 'Please input JSON first',
        noOutputToCopy: 'No output to copy',
        noOutputToDownload: 'No output to download',
        failedToCopy: 'Failed to copy',
        invalidEscapedJSON: 'Input is not valid escaped JSON. Please paste an escaped JSON string (e.g., "{\\"name\\":\\"value\\"}").',
        // 历史记录
        history: 'History',
        clearHistory: 'Clear All',
        noHistory: 'No history',
        historySaved: 'History saved',
        historyCleared: 'History cleared',
        historyLoaded: 'History loaded',
        // 页脚
        footerRights: 'Open-source under MIT.',
        footerMade: 'Made with',
        footerBy: 'by',
        privacyPolicy: 'Privacy Policy',
        chromeExtension: 'Chrome Extension',
        githubRepo: 'GitHub Repo',
        archiveNoticeTitle: 'Archived Open-Source Snapshot',
        archiveNoticeBody: 'JSONer is no longer under active development. This hosted version is kept online as a reference tool, and the source code lives on GitHub.',
        viewOnGitHub: 'View on GitHub',
        // Diff 模式
        toolsMode: 'Tools',
        diffMode: 'Diff',
        leftJsonLabel: 'ORIGINAL JSON',
        rightJsonLabel: 'MODIFIED JSON',
        diffResultLabel: 'COMPARISON RESULT',
        compareBtn: 'Compare',
        swapBtn: 'Swap',
        clearDiffBtn: 'Clear',
        compareSuccess: 'JSON compared successfully!',
        identicalJson: 'Both JSON documents are identical',
        pleaseInputBothJson: 'Please input both JSON documents',
        leftJsonInvalid: 'Original JSON is invalid',
        rightJsonInvalid: 'Modified JSON is invalid',
        legendAdded: 'Added',
        legendRemoved: 'Removed',
        legendModified: 'Modified',
        diffEmptyState: 'Enter two JSON documents and click Compare',
        leftTab: 'Left',
        rightTab: 'Right',
        resultTab: 'Result'
    },
    zh: {
        inputLabel: '输入 JSON',
        outputLabel: '输出',
        formatBtn: '格式化',
        escapeBtn: '转义',
        unescapeBtn: '反转义',
        minifyBtn: '压缩',
        copyBtn: '复制',
        downloadBtn: '下载',
        clearBtn: '清空',
        loadSample: '加载示例',
        inputTab: '输入',
        outputTab: '结果',
        emptyState: '暂无输出',
        processing: '处理中...',
        copySuccess: '已复制到剪贴板！',
        downloadSuccess: '文件下载成功！',
        formatSuccess: 'JSON 格式化成功！',
        minifySuccess: 'JSON 压缩成功！',
        escapeSuccess: 'JSON 转义成功！',
        unescapeSuccess: 'JSON 反转义成功！',
        clearSuccess: '清空成功！',
        loadSampleSuccess: '示例加载成功！',
        invalidJSON: '无效的 JSON',
        items: '项',
        item: '项',
        // 错误提示
        errorPrefix: '错误：',
        pleaseInputJSON: '请先输入 JSON',
        noOutputToCopy: '没有可复制的输出',
        noOutputToDownload: '没有可下载的输出',
        failedToCopy: '复制失败',
        invalidEscapedJSON: '输入不是有效的转义 JSON。请粘贴转义后的 JSON 字符串（例如："{\\"name\\":\\"value\\"}"）。',
        // 历史记录
        history: '历史记录',
        clearHistory: '清空所有',
        noHistory: '暂无历史记录',
        historySaved: '已保存到历史记录',
        historyCleared: '历史记录已清空',
        historyLoaded: '已加载历史记录',
        // 页脚
        footerRights: '基于 MIT 协议开源。',
        footerMade: '用',
        footerBy: '制作',
        privacyPolicy: '隐私政策',
        chromeExtension: 'Chrome 扩展',
        githubRepo: 'GitHub 仓库',
        archiveNoticeTitle: '开源归档版本',
        archiveNoticeBody: 'JSONer 已不再积极开发。当前站点仅作为参考工具保留，源码托管在 GitHub。',
        viewOnGitHub: '在 GitHub 查看',
        // Diff 模式
        toolsMode: '工具',
        diffMode: '对比',
        leftJsonLabel: '原始 JSON',
        rightJsonLabel: '修改后 JSON',
        diffResultLabel: '对比结果',
        compareBtn: '对比',
        swapBtn: '交换',
        clearDiffBtn: '清空',
        compareSuccess: 'JSON 对比成功！',
        identicalJson: '两个 JSON 文档完全相同',
        pleaseInputBothJson: '请输入两个 JSON 文档',
        leftJsonInvalid: '原始 JSON 无效',
        rightJsonInvalid: '修改后 JSON 无效',
        legendAdded: '新增',
        legendRemoved: '删除',
        legendModified: '修改',
        diffEmptyState: '输入两个 JSON 文档后点击对比',
        leftTab: '左',
        rightTab: '右',
        resultTab: '结果'
    }
};

let currentLang = 'en';
let currentJSONData = null;
let currentMode = 'tools';
let currentDiffResult = null;

// ===== DOM 元素 =====
const inputTextarea = document.getElementById('input-textarea');
const jsonOutput = document.getElementById('json-output');
const inputLineNumbers = document.getElementById('input-line-numbers');
const inputSize = document.getElementById('input-size');
const inputStatus = document.getElementById('input-status');
const outputStatus = document.getElementById('output-status');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');
const emptyState = document.getElementById('empty-state');
const loadingOverlay = document.getElementById('loading-overlay');
const toastContainer = document.getElementById('toast-container');
const historyBtn = document.getElementById('history-btn');
const historyDropdown = document.getElementById('history-dropdown');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history-btn');

// ===== 工具函数 =====

// 格式化文件大小
function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

// 更新文件大小显示
function updateInputSize() {
    const text = inputTextarea.value;
    const bytes = new Blob([text]).size;
    inputSize.textContent = formatBytes(bytes);
}

// 更新行号
function updateLineNumbers(textarea, lineNumbersDiv) {
    const lines = textarea.value.split('\n');
    const lineCount = lines.length;

    let lineNumbersHTML = '';
    for (let i = 1; i <= lineCount; i++) {
        lineNumbersHTML += i + '<br/>';
    }

    lineNumbersDiv.innerHTML = lineNumbersHTML;
}

// 同步滚动
function syncScroll(textarea, lineNumbersDiv) {
    lineNumbersDiv.scrollTop = textarea.scrollTop;
}

// 显示 Toast 通知
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `pointer-events-auto px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 ${
        type === 'success'
            ? 'bg-green-500 text-white'
            : 'bg-red-500 text-white'
    }`;

    const icon = type === 'success' ? 'check_circle' : 'error';
    toast.innerHTML = `
        <span class="material-symbols-outlined text-[20px]">${icon}</span>
        <span class="text-sm font-medium">${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 显示错误消息
function showError(error) {
    errorText.textContent = error;
    errorMessage.classList.remove('hidden');
    errorMessage.classList.add('flex');
    inputStatus.classList.remove('bg-green-500');
    inputStatus.classList.add('bg-red-500');
}

// 隐藏错误消息
function hideError() {
    errorMessage.classList.add('hidden');
    errorMessage.classList.remove('flex');
    inputStatus.classList.remove('bg-red-500');
    inputStatus.classList.remove('bg-green-500');
    inputStatus.classList.add('bg-slate-300', 'dark:bg-slate-500');
}

// 验证 JSON
function validateJSON(text) {
    try {
        JSON.parse(text);
        return { valid: true };
    } catch (e) {
        return { valid: false, error: e.message };
    }
}

// ===== 历史记录管理 =====

const HISTORY_KEY = 'json-tools-history';
const MAX_HISTORY = 10;

// 获取历史记录
function getHistory() {
    try {
        const history = localStorage.getItem(HISTORY_KEY);
        return history ? JSON.parse(history) : [];
    } catch (e) {
        return [];
    }
}

// 保存历史记录
function saveToHistory(content) {
    if (!content || !content.trim()) return;

    const validation = validateJSON(content);
    if (!validation.valid) return;

    let history = getHistory();

    // 检查是否已存在（去重）
    const exists = history.some(item => item.content === content);
    if (exists) return;

    // 创建新记录
    const newItem = {
        id: Date.now(),
        content: content,
        preview: content.substring(0, 60) + (content.length > 60 ? '...' : ''),
        timestamp: new Date().toISOString()
    };

    // 添加到开头
    history.unshift(newItem);

    // 限制数量
    if (history.length > MAX_HISTORY) {
        history = history.slice(0, MAX_HISTORY);
    }

    // 保存
    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
        renderHistory();
    } catch (e) {
        console.error('Failed to save history:', e);
    }
}

// 删除单条历史记录
function deleteHistoryItem(id) {
    let history = getHistory();
    history = history.filter(item => item.id !== id);

    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
        renderHistory();
    } catch (e) {
        console.error('Failed to delete history item:', e);
    }
}

// 清空所有历史记录
function clearAllHistory() {
    try {
        localStorage.removeItem(HISTORY_KEY);
        renderHistory();
        showToast(translations[currentLang].historyCleared);
        historyDropdown.classList.add('hidden');
    } catch (e) {
        console.error('Failed to clear history:', e);
    }
}

// 加载历史记录到输入框
function loadHistoryItem(content) {
    inputTextarea.value = content;
    updateLineNumbers(inputTextarea, inputLineNumbers);
    updateInputSize();

    // 验证
    const validation = validateJSON(content);
    if (validation.valid) {
        hideError();
        inputStatus.classList.remove('bg-red-500', 'bg-slate-300', 'dark:bg-slate-500');
        inputStatus.classList.add('bg-green-500');
    }

    historyDropdown.classList.add('hidden');
    showToast(translations[currentLang].historyLoaded);
}

// 格式化时间
function formatTime(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diff = now - date;

    // 小于1分钟
    if (diff < 60000) {
        return currentLang === 'en' ? 'Just now' : '刚刚';
    }

    // 小于1小时
    if (diff < 3600000) {
        const minutes = Math.floor(diff / 60000);
        return currentLang === 'en' ? `${minutes} min ago` : `${minutes} 分钟前`;
    }

    // 小于24小时
    if (diff < 86400000) {
        const hours = Math.floor(diff / 3600000);
        return currentLang === 'en' ? `${hours} hour${hours > 1 ? 's' : ''} ago` : `${hours} 小时前`;
    }

    // 小于7天
    if (diff < 604800000) {
        const days = Math.floor(diff / 86400000);
        return currentLang === 'en' ? `${days} day${days > 1 ? 's' : ''} ago` : `${days} 天前`;
    }

    // 显示日期
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return currentLang === 'en' ? `${month}/${day}` : `${month}月${day}日`;
}

// 渲染历史记录列表
function renderHistory() {
    const history = getHistory();

    if (history.length === 0) {
        historyList.innerHTML = `<div class="p-4 text-center text-sm text-slate-400" data-i18n="noHistory">${translations[currentLang].noHistory}</div>`;
        return;
    }

    historyList.innerHTML = history.map(item => `
        <div class="history-item" data-id="${item.id}">
            <div class="flex justify-between items-start mb-1">
                <span class="text-xs text-slate-400 dark:text-slate-500">${formatTime(item.timestamp)}</span>
                <button class="delete-history-item text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors" data-id="${item.id}" onclick="event.stopPropagation()">
                    <span class="material-symbols-outlined text-[16px]">delete</span>
                </button>
            </div>
            <div class="text-sm text-slate-700 dark:text-slate-300 font-mono truncate">${escapeHtml(item.preview)}</div>
        </div>
    `).join('');

    // 绑定点击事件
    document.querySelectorAll('.history-item').forEach(item => {
        const id = parseInt(item.dataset.id);
        const historyItem = history.find(h => h.id === id);

        item.addEventListener('click', () => {
            if (historyItem) {
                loadHistoryItem(historyItem.content);
            }
        });
    });

    // 绑定删除按钮事件
    document.querySelectorAll('.delete-history-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            deleteHistoryItem(id);
        });
    });
}

// ===== JSON 树视图渲染器 =====

function renderJSONTree(data, parentElement, isRoot = true) {
    if (isRoot) {
        parentElement.innerHTML = '';
    }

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

    if (!isRoot) {
        const line = document.createElement('div');
        line.className = 'json-line';

        const toggle = document.createElement('span');
        toggle.className = 'json-toggle';
        toggle.innerHTML = '▼';
        toggle.title = 'Click to collapse';

        const content = document.createElement('span');
        content.innerHTML = `<span class="json-punctuation">{</span>`;

        const countSpan = document.createElement('span');
        countSpan.className = 'json-count collapsed';
        countSpan.style.display = 'none';
        countSpan.textContent = `${count} ${count === 1 ? translations[currentLang].item : translations[currentLang].items}`;

        const closeBracket = document.createElement('span');
        closeBracket.className = 'json-punctuation';
        closeBracket.textContent = '}';
        closeBracket.style.display = 'none';

        line.appendChild(toggle);
        line.appendChild(content);
        line.appendChild(countSpan);
        line.appendChild(closeBracket);

        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'json-children';

        toggle.addEventListener('click', () => {
            const isCollapsed = toggle.classList.toggle('collapsed');
            childrenDiv.classList.toggle('collapsed');

            if (isCollapsed) {
                content.innerHTML = `<span class="json-punctuation">{</span>`;
                countSpan.style.display = 'inline';
                closeBracket.style.display = 'inline';
                toggle.title = 'Click to expand';
            } else {
                content.innerHTML = `<span class="json-punctuation">{</span>`;
                countSpan.style.display = 'none';
                closeBracket.style.display = 'none';
                toggle.title = 'Click to collapse';
            }
        });

        parentElement.appendChild(line);
        parentElement.appendChild(childrenDiv);

        keys.forEach((key, index) => {
            renderObjectProperty(key, obj[key], childrenDiv, index < keys.length - 1);
        });

        const closeLine = document.createElement('div');
        closeLine.className = 'json-line';
        closeLine.innerHTML = '<span class="json-punctuation">}</span>';
        childrenDiv.appendChild(closeLine);

    } else {
        const openLine = document.createElement('div');
        openLine.className = 'json-line';
        openLine.innerHTML = '<span class="json-punctuation">{</span>';
        parentElement.appendChild(openLine);

        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'json-children';
        parentElement.appendChild(childrenDiv);

        keys.forEach((key, index) => {
            renderObjectProperty(key, obj[key], childrenDiv, index < keys.length - 1);
        });

        const closeLine = document.createElement('div');
        closeLine.className = 'json-line';
        closeLine.innerHTML = '<span class="json-punctuation">}</span>';
        parentElement.appendChild(closeLine);
    }
}

function renderObjectProperty(key, value, parentElement, hasComma) {
    const line = document.createElement('div');
    line.className = 'json-line';

    const type = Array.isArray(value) ? 'array' : typeof value;

    if (type === 'object' && value !== null) {
        const toggle = document.createElement('span');
        toggle.className = 'json-toggle';
        toggle.innerHTML = '▼';
        toggle.title = 'Click to collapse';

        const content = document.createElement('span');
        const count = Object.keys(value).length;
        content.innerHTML = `<span class="json-key">"${escapeHtml(key)}"</span><span class="json-punctuation">: {</span>`;

        const countSpan = document.createElement('span');
        countSpan.className = 'json-count collapsed';
        countSpan.style.display = 'none';
        countSpan.textContent = `${count} ${count === 1 ? translations[currentLang].item : translations[currentLang].items}`;

        const closeBracket = document.createElement('span');
        closeBracket.className = 'json-punctuation';
        closeBracket.textContent = hasComma ? '},' : '}';
        closeBracket.style.display = 'none';

        line.appendChild(toggle);
        line.appendChild(content);
        line.appendChild(countSpan);
        line.appendChild(closeBracket);

        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'json-children';

        toggle.addEventListener('click', () => {
            const isCollapsed = toggle.classList.toggle('collapsed');
            childrenDiv.classList.toggle('collapsed');

            if (isCollapsed) {
                countSpan.style.display = 'inline';
                closeBracket.style.display = 'inline';
                toggle.title = 'Click to expand';
            } else {
                countSpan.style.display = 'none';
                closeBracket.style.display = 'none';
                toggle.title = 'Click to collapse';
            }
        });

        parentElement.appendChild(line);
        parentElement.appendChild(childrenDiv);

        renderObject(value, childrenDiv, false);

        const closeLine = document.createElement('div');
        closeLine.className = 'json-line';
        closeLine.innerHTML = `<span class="json-punctuation">}${hasComma ? ',' : ''}</span>`;
        childrenDiv.appendChild(closeLine);

    } else if (type === 'array') {
        const toggle = document.createElement('span');
        toggle.className = 'json-toggle';
        toggle.innerHTML = '▼';
        toggle.title = 'Click to collapse';

        const content = document.createElement('span');
        const count = value.length;
        content.innerHTML = `<span class="json-key">"${escapeHtml(key)}"</span><span class="json-punctuation">: [</span>`;

        const countSpan = document.createElement('span');
        countSpan.className = 'json-count collapsed';
        countSpan.style.display = 'none';
        countSpan.textContent = `${count} ${count === 1 ? translations[currentLang].item : translations[currentLang].items}`;

        const closeBracket = document.createElement('span');
        closeBracket.className = 'json-punctuation';
        closeBracket.textContent = hasComma ? '],' : ']';
        closeBracket.style.display = 'none';

        line.appendChild(toggle);
        line.appendChild(content);
        line.appendChild(countSpan);
        line.appendChild(closeBracket);

        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'json-children';

        toggle.addEventListener('click', () => {
            const isCollapsed = toggle.classList.toggle('collapsed');
            childrenDiv.classList.toggle('collapsed');

            if (isCollapsed) {
                countSpan.style.display = 'inline';
                closeBracket.style.display = 'inline';
                toggle.title = 'Click to expand';
            } else {
                countSpan.style.display = 'none';
                closeBracket.style.display = 'none';
                toggle.title = 'Click to collapse';
            }
        });

        parentElement.appendChild(line);
        parentElement.appendChild(childrenDiv);

        renderArray(value, childrenDiv, false);

        const closeLine = document.createElement('div');
        closeLine.className = 'json-line';
        closeLine.innerHTML = `<span class="json-punctuation">]${hasComma ? ',' : ''}</span>`;
        childrenDiv.appendChild(closeLine);

    } else {
        const spacer = document.createElement('span');
        spacer.style.width = '1rem';
        spacer.style.display = 'inline-block';
        line.appendChild(spacer);

        const content = document.createElement('span');
        content.innerHTML = `<span class="json-key">"${escapeHtml(key)}"</span><span class="json-punctuation">: </span>${renderValue(value)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
        line.appendChild(content);

        parentElement.appendChild(line);
    }
}

function renderArray(arr, parentElement, isRoot = false) {
    const count = arr.length;

    if (!isRoot) {
        const line = document.createElement('div');
        line.className = 'json-line';

        const toggle = document.createElement('span');
        toggle.className = 'json-toggle';
        toggle.innerHTML = '▼';
        toggle.title = 'Click to collapse';

        const content = document.createElement('span');
        content.innerHTML = `<span class="json-punctuation">[</span>`;

        const countSpan = document.createElement('span');
        countSpan.className = 'json-count collapsed';
        countSpan.style.display = 'none';
        countSpan.textContent = `${count} ${count === 1 ? translations[currentLang].item : translations[currentLang].items}`;

        const closeBracket = document.createElement('span');
        closeBracket.className = 'json-punctuation';
        closeBracket.textContent = ']';
        closeBracket.style.display = 'none';

        line.appendChild(toggle);
        line.appendChild(content);
        line.appendChild(countSpan);
        line.appendChild(closeBracket);

        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'json-children';

        toggle.addEventListener('click', () => {
            const isCollapsed = toggle.classList.toggle('collapsed');
            childrenDiv.classList.toggle('collapsed');

            if (isCollapsed) {
                countSpan.style.display = 'inline';
                closeBracket.style.display = 'inline';
                toggle.title = 'Click to expand';
            } else {
                countSpan.style.display = 'none';
                closeBracket.style.display = 'none';
                toggle.title = 'Click to collapse';
            }
        });

        parentElement.appendChild(line);
        parentElement.appendChild(childrenDiv);

        arr.forEach((item, index) => {
            renderArrayItem(item, childrenDiv, index < arr.length - 1);
        });

        const closeLine = document.createElement('div');
        closeLine.className = 'json-line';
        closeLine.innerHTML = '<span class="json-punctuation">]</span>';
        childrenDiv.appendChild(closeLine);

    } else {
        const openLine = document.createElement('div');
        openLine.className = 'json-line';
        openLine.innerHTML = '<span class="json-punctuation">[</span>';
        parentElement.appendChild(openLine);

        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'json-children';
        parentElement.appendChild(childrenDiv);

        arr.forEach((item, index) => {
            renderArrayItem(item, childrenDiv, index < arr.length - 1);
        });

        const closeLine = document.createElement('div');
        closeLine.className = 'json-line';
        closeLine.innerHTML = '<span class="json-punctuation">]</span>';
        parentElement.appendChild(closeLine);
    }
}

function renderArrayItem(value, parentElement, hasComma) {
    const line = document.createElement('div');
    line.className = 'json-line';

    const type = Array.isArray(value) ? 'array' : typeof value;

    if (type === 'object' && value !== null) {
        renderObject(value, parentElement, false);
        if (hasComma) {
            const lastChild = parentElement.lastChild;
            if (lastChild && lastChild.innerHTML) {
                lastChild.innerHTML = lastChild.innerHTML.replace('}', '},');
            }
        }
    } else if (type === 'array') {
        renderArray(value, parentElement, false);
        if (hasComma) {
            const lastChild = parentElement.lastChild;
            if (lastChild && lastChild.innerHTML) {
                lastChild.innerHTML = lastChild.innerHTML.replace(']', '],');
            }
        }
    } else {
        const spacer = document.createElement('span');
        spacer.style.width = '1rem';
        spacer.style.display = 'inline-block';
        line.appendChild(spacer);

        const content = document.createElement('span');
        content.innerHTML = `${renderValue(value)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
        line.appendChild(content);

        parentElement.appendChild(line);
    }
}

function renderPrimitive(value, parentElement) {
    const line = document.createElement('div');
    line.className = 'json-line';
    line.innerHTML = renderValue(value);
    parentElement.appendChild(line);
}

function renderValue(value) {
    const type = typeof value;

    if (value === null) {
        return '<span class="json-null">null</span>';
    } else if (type === 'boolean') {
        return `<span class="json-boolean">${value}</span>`;
    } else if (type === 'number') {
        return `<span class="json-number">${value}</span>`;
    } else if (type === 'string') {
        return `<span class="json-string">"${escapeHtml(value)}"</span>`;
    }
    return String(value);
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// 设置输出
function setOutput(data) {
    currentJSONData = data;
    jsonOutput.innerHTML = '';
    renderJSONTree(data, jsonOutput);

    emptyState.classList.add('hidden');
    outputStatus.classList.remove('bg-slate-300', 'dark:bg-slate-500');
    outputStatus.classList.add('bg-green-500');
}

// ===== 语言切换 =====
function updateLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            element.textContent = translations[currentLang][key];
        }
    });

    // 重新渲染 JSON 树以更新计数文本
    if (currentJSONData) {
        renderJSONTree(currentJSONData, jsonOutput);
    }
}

// ===== 核心功能 =====

// 移动端切换到输出 tab
function switchToOutputTab() {
    const tabOutput = document.getElementById('tab-output');
    if (tabOutput && window.innerWidth < 768) {
        tabOutput.checked = true;
        updateMobileTabStyles();
    }
}

// 格式化 JSON
function formatJSON() {
    const input = inputTextarea.value.trim();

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
        setOutput(parsed);

        // 重置输入状态指示器为中性状态
        inputStatus.classList.remove('bg-green-500', 'bg-red-500');
        inputStatus.classList.add('bg-slate-300', 'dark:bg-slate-500');

        // 保存到历史记录
        saveToHistory(input);

        showToast(translations[currentLang].formatSuccess);

        // 移动端自动切换到结果 tab
        switchToOutputTab();
    } catch (e) {
        showError(`${translations[currentLang].errorPrefix}${e.message}`);
    }
}

// 压缩 JSON
function minifyJSON() {
    const input = inputTextarea.value.trim();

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
        const minified = JSON.stringify(parsed);

        // 显示纯文本而不是树视图
        jsonOutput.innerHTML = `<pre class="whitespace-pre-wrap break-all font-mono text-sm">${escapeHtml(minified)}</pre>`;
        currentJSONData = null;

        emptyState.classList.add('hidden');
        outputStatus.classList.remove('bg-slate-300', 'dark:bg-slate-500');
        outputStatus.classList.add('bg-green-500');

        // 重置输入状态指示器为中性状态
        inputStatus.classList.remove('bg-green-500', 'bg-red-500');
        inputStatus.classList.add('bg-slate-300', 'dark:bg-slate-500');

        // 保存到历史记录
        saveToHistory(input);

        showToast(translations[currentLang].minifySuccess);

        // 移动端自动切换到结果 tab
        switchToOutputTab();
    } catch (e) {
        showError(`${translations[currentLang].errorPrefix}${e.message}`);
    }
}

// 转义 JSON 字符串
function escapeJSON() {
    const input = inputTextarea.value.trim();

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
        const minified = JSON.stringify(parsed);
        const escaped = JSON.stringify(minified);

        // 显示纯文本
        jsonOutput.innerHTML = `<pre class="whitespace-pre-wrap break-all font-mono text-sm json-string">${escapeHtml(escaped)}</pre>`;
        currentJSONData = null;

        emptyState.classList.add('hidden');
        outputStatus.classList.remove('bg-slate-300', 'dark:bg-slate-500');
        outputStatus.classList.add('bg-green-500');

        // 重置输入状态指示器为中性状态
        inputStatus.classList.remove('bg-green-500', 'bg-red-500');
        inputStatus.classList.add('bg-slate-300', 'dark:bg-slate-500');

        // 保存到历史记录
        saveToHistory(input);

        showToast(translations[currentLang].escapeSuccess);

        // 移动端自动切换到结果 tab
        switchToOutputTab();
    } catch (e) {
        showError(`${translations[currentLang].errorPrefix}${e.message}`);
    }
}

// 反转义 JSON 字符串
function unescapeJSON() {
    const input = inputTextarea.value.trim();

    if (!input) {
        showToast(translations[currentLang].pleaseInputJSON, 'error');
        return;
    }

    hideError();

    try {
        // 第一次解析：从转义的字符串中获取 JSON 字符串
        const unescaped = JSON.parse(input);

        // 检查第一次解析的结果是否为字符串（这是转义 JSON 的特征）
        if (typeof unescaped !== 'string') {
            showError(translations[currentLang].invalidEscapedJSON);
            return;
        }

        // 第二次解析：将 JSON 字符串解析为对象
        const parsed = JSON.parse(unescaped);

        // 显示为树视图
        setOutput(parsed);

        // 重置输入状态指示器为中性状态
        inputStatus.classList.remove('bg-green-500', 'bg-red-500');
        inputStatus.classList.add('bg-slate-300', 'dark:bg-slate-500');

        // 保存原始 JSON 到历史记录（未转义的版本）
        saveToHistory(unescaped);

        showToast(translations[currentLang].unescapeSuccess);

        // 移动端自动切换到结果 tab
        switchToOutputTab();
    } catch (e) {
        showError(`${translations[currentLang].errorPrefix}${e.message}`);
    }
}

// 复制到剪贴板
async function copyToClipboard() {
    let text = '';

    if (currentJSONData) {
        text = JSON.stringify(currentJSONData, null, 2);
    } else {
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

// 下载文件
function downloadFile() {
    let text = '';

    if (currentJSONData) {
        text = JSON.stringify(currentJSONData, null, 2);
    } else {
        text = jsonOutput.textContent;
    }

    if (!text.trim()) {
        showToast(translations[currentLang].noOutputToDownload, 'error');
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

// 清空输入
function clearAll() {
    inputTextarea.value = '';
    jsonOutput.innerHTML = '';
    currentJSONData = null;
    updateLineNumbers(inputTextarea, inputLineNumbers);
    updateInputSize();
    hideError();
    emptyState.classList.remove('hidden');
    inputStatus.classList.remove('bg-green-500', 'bg-red-500');
    inputStatus.classList.add('bg-slate-300', 'dark:bg-slate-500');
    outputStatus.classList.remove('bg-green-500');
    outputStatus.classList.add('bg-slate-300', 'dark:bg-slate-500');
    showToast(translations[currentLang].clearSuccess);
}

// 加载示例
function loadSample() {
    const sample = {
        "name": "JSONer",
        "tagline": "Tools for Every Developer",
        "version": "1.0.0",
        "description": "A beautiful and powerful JSON formatter, validator, and toolkit",
        "features": [
            "Format & Beautify JSON",
            "Minify & Compress",
            "Escape & Unescape Strings",
            "Real-time Validation",
            "Syntax Highlighting",
            "Copy & Download"
        ],
        "settings": {
            "theme": "auto",
            "language": "en",
            "indentation": 2
        },
        "metadata": {
            "website": "https://jsoner.dev",
            "created": "2025-12-27",
            "author": "JSONer Team"
        },
        "stats": {
            "users": 0,
            "jsonProcessed": 0,
            "rating": 5.0
        },
        "active": true,
        "tags": ["json", "formatter", "validator", "developer", "tools"]
    };

    inputTextarea.value = JSON.stringify(sample, null, 2);
    updateLineNumbers(inputTextarea, inputLineNumbers);
    updateInputSize();
    hideError();
    inputStatus.classList.remove('bg-red-500', 'bg-slate-300', 'dark:bg-slate-500');
    inputStatus.classList.add('bg-green-500');
    showToast(translations[currentLang].loadSampleSuccess);
}

// 切换主题
function toggleTheme() {
    const html = document.documentElement;
    const themeIcon = document.querySelector('#theme-toggle .material-symbols-outlined');

    if (html.classList.contains('light')) {
        html.classList.remove('light');
        html.classList.add('dark');
        themeIcon.textContent = 'dark_mode';
        localStorage.setItem('theme', 'dark');
    } else {
        html.classList.remove('dark');
        html.classList.add('light');
        themeIcon.textContent = 'light_mode';
        localStorage.setItem('theme', 'light');
    }
}

// 切换语言
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    document.getElementById('lang-toggle').textContent = currentLang === 'en' ? 'EN' : '中文';
    localStorage.setItem('language', currentLang);
    updateLanguage();
}

// ===== 事件监听 =====

// 输入框变化
inputTextarea.addEventListener('input', function() {
    updateLineNumbers(inputTextarea, inputLineNumbers);
    updateInputSize();

    // 实时验证
    const text = inputTextarea.value.trim();
    if (text) {
        const validation = validateJSON(text);
        if (validation.valid) {
            hideError();
            inputStatus.classList.remove('bg-red-500', 'bg-slate-300', 'dark:bg-slate-500');
            inputStatus.classList.add('bg-green-500');
        } else {
            showError(`${translations[currentLang].errorPrefix}${validation.error}`);
        }
    } else {
        hideError();
    }
});

// 滚动同步
inputTextarea.addEventListener('scroll', function() {
    syncScroll(inputTextarea, inputLineNumbers);
});

// 按钮事件 - Desktop
document.getElementById('format-btn').addEventListener('click', formatJSON);
document.getElementById('minify-btn').addEventListener('click', minifyJSON);
document.getElementById('escape-btn').addEventListener('click', escapeJSON);
document.getElementById('unescape-btn').addEventListener('click', unescapeJSON);
document.getElementById('copy-btn-desktop').addEventListener('click', copyToClipboard);
document.getElementById('download-btn-desktop').addEventListener('click', downloadFile);
document.getElementById('clear-btn-desktop').addEventListener('click', clearAll);
document.getElementById('demo-btn-desktop').addEventListener('click', loadSample);

// 按钮事件 - Mobile
document.getElementById('format-btn-mobile').addEventListener('click', formatJSON);
document.getElementById('clear-btn-mobile').addEventListener('click', clearAll);
document.getElementById('copy-btn-mobile').addEventListener('click', copyToClipboard);
document.getElementById('download-btn-mobile').addEventListener('click', downloadFile);
document.getElementById('demo-btn-mobile').addEventListener('click', loadSample);

// 主题和语言切换
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
document.getElementById('lang-toggle').addEventListener('click', toggleLanguage);

// 历史记录按钮
historyBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    historyDropdown.classList.toggle('hidden');
    if (!historyDropdown.classList.contains('hidden')) {
        renderHistory();
    }
});

// 移动端 Tab 切换样式
const tabInputLabel = document.getElementById('tab-input-label');
const tabOutputLabel = document.getElementById('tab-output-label');
const tabInput = document.getElementById('tab-input');
const tabOutput = document.getElementById('tab-output');

function updateMobileTabStyles() {
    const activeClasses = ['border-primary', 'text-primary'];
    const inactiveClasses = ['border-transparent', 'text-slate-500', 'hover:text-slate-700', 'dark:text-slate-400', 'dark:hover:text-slate-200'];

    if (tabInput.checked) {
        tabInputLabel.classList.add(...activeClasses);
        tabInputLabel.classList.remove(...inactiveClasses);
        tabOutputLabel.classList.remove(...activeClasses);
        tabOutputLabel.classList.add(...inactiveClasses);
    } else {
        tabOutputLabel.classList.add(...activeClasses);
        tabOutputLabel.classList.remove(...inactiveClasses);
        tabInputLabel.classList.remove(...activeClasses);
        tabInputLabel.classList.add(...inactiveClasses);
    }
}

tabInput.addEventListener('change', updateMobileTabStyles);
tabOutput.addEventListener('change', updateMobileTabStyles);

// 清空历史记录
clearHistoryBtn.addEventListener('click', clearAllHistory);

// 点击外部关闭历史记录下拉框
document.addEventListener('click', (e) => {
    if (!historyDropdown.contains(e.target) && e.target !== historyBtn) {
        historyDropdown.classList.add('hidden');
    }
});

// ===== Diff 算法和渲染 =====

// 获取值的类型
function getType(value) {
    if (value === null) return 'null';
    if (Array.isArray(value)) return 'array';
    return typeof value;
}

// 深度比较两个 JSON 值
function diffJSON(left, right) {
    const leftType = getType(left);
    const rightType = getType(right);

    // 类型不同，视为修改
    if (leftType !== rightType) {
        return {
            type: 'primitive',
            status: 'modified',
            leftValue: left,
            rightValue: right
        };
    }

    // 对象比较
    if (leftType === 'object') {
        return diffObjects(left, right);
    }

    // 数组比较
    if (leftType === 'array') {
        return diffArrays(left, right);
    }

    // 基本类型比较
    if (left === right) {
        return {
            type: 'primitive',
            status: 'unchanged',
            leftValue: left,
            rightValue: right
        };
    } else {
        return {
            type: 'primitive',
            status: 'modified',
            leftValue: left,
            rightValue: right
        };
    }
}

// 比较两个对象
function diffObjects(left, right) {
    const result = {
        type: 'object',
        status: 'unchanged',
        children: {}
    };

    const allKeys = new Set([...Object.keys(left || {}), ...Object.keys(right || {})]);
    let hasChanges = false;

    allKeys.forEach(key => {
        const leftHas = left && key in left;
        const rightHas = right && key in right;

        if (leftHas && rightHas) {
            // 两边都有，递归比较
            const childDiff = diffJSON(left[key], right[key]);
            result.children[key] = childDiff;
            if (childDiff.status !== 'unchanged') {
                hasChanges = true;
            }
        } else if (leftHas) {
            // 只有左边有，删除
            result.children[key] = {
                type: getType(left[key]) === 'object' ? 'object' :
                      getType(left[key]) === 'array' ? 'array' : 'primitive',
                status: 'removed',
                leftValue: left[key],
                rightValue: undefined
            };
            hasChanges = true;
        } else {
            // 只有右边有，新增
            result.children[key] = {
                type: getType(right[key]) === 'object' ? 'object' :
                      getType(right[key]) === 'array' ? 'array' : 'primitive',
                status: 'added',
                leftValue: undefined,
                rightValue: right[key]
            };
            hasChanges = true;
        }
    });

    if (hasChanges) {
        result.status = 'modified';
    }

    return result;
}

// 比较两个数组
function diffArrays(left, right) {
    const result = {
        type: 'array',
        status: 'unchanged',
        items: []
    };

    const maxLength = Math.max(left.length, right.length);
    let hasChanges = false;

    for (let i = 0; i < maxLength; i++) {
        const leftHas = i < left.length;
        const rightHas = i < right.length;

        if (leftHas && rightHas) {
            const itemDiff = diffJSON(left[i], right[i]);
            result.items.push(itemDiff);
            if (itemDiff.status !== 'unchanged') {
                hasChanges = true;
            }
        } else if (leftHas) {
            result.items.push({
                type: getType(left[i]) === 'object' ? 'object' :
                      getType(left[i]) === 'array' ? 'array' : 'primitive',
                status: 'removed',
                leftValue: left[i],
                rightValue: undefined
            });
            hasChanges = true;
        } else {
            result.items.push({
                type: getType(right[i]) === 'object' ? 'object' :
                      getType(right[i]) === 'array' ? 'array' : 'primitive',
                status: 'added',
                leftValue: undefined,
                rightValue: right[i]
            });
            hasChanges = true;
        }
    }

    if (hasChanges) {
        result.status = 'modified';
    }

    return result;
}

// 渲染 Diff 树
function renderDiffTree(diffResult, container) {
    container.innerHTML = '';

    if (diffResult.type === 'object') {
        renderDiffObject(diffResult, container, true);
    } else if (diffResult.type === 'array') {
        renderDiffArray(diffResult, container, true);
    } else {
        renderDiffPrimitive(diffResult, container);
    }
}

// 渲染 Diff 对象（根对象）
function renderDiffObject(diffResult, parentElement, isRoot = false) {
    const children = diffResult.children || {};
    const keys = Object.keys(children);

    // 开始括号
    const openLine = document.createElement('div');
    openLine.className = 'json-line';
    openLine.innerHTML = '<span class="json-punctuation">{</span>';
    parentElement.appendChild(openLine);

    // 子元素容器
    const childrenDiv = document.createElement('div');
    childrenDiv.className = 'json-children';
    parentElement.appendChild(childrenDiv);

    // 渲染每个属性
    keys.forEach((key, index) => {
        const childDiff = children[key];
        const hasComma = index < keys.length - 1;
        renderDiffProperty(key, childDiff, childrenDiv, hasComma);
    });

    // 结束括号
    const closeLine = document.createElement('div');
    closeLine.className = 'json-line';
    closeLine.innerHTML = '<span class="json-punctuation">}</span>';
    parentElement.appendChild(closeLine);
}

// 渲染 Diff 属性
function renderDiffProperty(key, diffResult, parentElement, hasComma) {
    const line = document.createElement('div');
    line.className = 'json-line';

    // 添加 diff 状态样式（仅对整体变化的属性）
    if (diffResult.status === 'added') {
        line.classList.add('diff-added');
    } else if (diffResult.status === 'removed') {
        line.classList.add('diff-removed');
    }

    const spacer = document.createElement('span');
    spacer.style.width = '1rem';
    spacer.style.display = 'inline-block';
    line.appendChild(spacer);

    // 处理不同类型
    if (diffResult.type === 'object' && diffResult.status !== 'added' && diffResult.status !== 'removed') {
        // 嵌套对象且非整体新增/删除 - key: {
        const keySpan = document.createElement('span');
        keySpan.innerHTML = `<span class="json-key">"${escapeHtml(key)}"</span><span class="json-punctuation">: {</span>`;
        line.appendChild(keySpan);
        parentElement.appendChild(line);

        // 子元素
        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'json-children';
        parentElement.appendChild(childrenDiv);

        const children = diffResult.children || {};
        const keys = Object.keys(children);
        keys.forEach((childKey, index) => {
            const childDiff = children[childKey];
            const childHasComma = index < keys.length - 1;
            renderDiffProperty(childKey, childDiff, childrenDiv, childHasComma);
        });

        // 结束括号
        const closeLine = document.createElement('div');
        closeLine.className = 'json-line';
        closeLine.innerHTML = `<span class="json-punctuation">}${hasComma ? ',' : ''}</span>`;
        parentElement.appendChild(closeLine);

    } else if (diffResult.type === 'array' && diffResult.status !== 'added' && diffResult.status !== 'removed') {
        // 嵌套数组且非整体新增/删除 - key: [
        const keySpan = document.createElement('span');
        keySpan.innerHTML = `<span class="json-key">"${escapeHtml(key)}"</span><span class="json-punctuation">: [</span>`;
        line.appendChild(keySpan);
        parentElement.appendChild(line);

        // 子元素
        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'json-children';
        parentElement.appendChild(childrenDiv);

        const items = diffResult.items || [];
        items.forEach((itemDiff, index) => {
            const itemHasComma = index < items.length - 1;
            renderDiffArrayItem(itemDiff, childrenDiv, itemHasComma);
        });

        // 结束括号
        const closeLine = document.createElement('div');
        closeLine.className = 'json-line';
        closeLine.innerHTML = `<span class="json-punctuation">]${hasComma ? ',' : ''}</span>`;
        parentElement.appendChild(closeLine);

    } else {
        // 基本类型或整体新增/删除
        const content = document.createElement('span');

        if (diffResult.status === 'modified' && diffResult.type === 'primitive') {
            // 修改：显示旧值 → 新值
            line.classList.add('diff-modified');
            content.innerHTML = `<span class="json-key">"${escapeHtml(key)}"</span><span class="json-punctuation">: </span><span class="diff-old-value">${renderDiffValue(diffResult.leftValue)}</span><span class="diff-arrow">→</span>${renderDiffValue(diffResult.rightValue)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
        } else if (diffResult.status === 'added') {
            // 新增
            const value = diffResult.rightValue;
            if (typeof value === 'object' && value !== null) {
                content.innerHTML = `<span class="json-key">"${escapeHtml(key)}"</span><span class="json-punctuation">: </span>${formatInlineJSON(value)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
            } else {
                content.innerHTML = `<span class="json-key">"${escapeHtml(key)}"</span><span class="json-punctuation">: </span>${renderDiffValue(value)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
            }
        } else if (diffResult.status === 'removed') {
            // 删除
            const value = diffResult.leftValue;
            if (typeof value === 'object' && value !== null) {
                content.innerHTML = `<span class="json-key">"${escapeHtml(key)}"</span><span class="json-punctuation">: </span>${formatInlineJSON(value)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
            } else {
                content.innerHTML = `<span class="json-key">"${escapeHtml(key)}"</span><span class="json-punctuation">: </span>${renderDiffValue(value)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
            }
        } else {
            // 未变
            content.innerHTML = `<span class="json-key">"${escapeHtml(key)}"</span><span class="json-punctuation">: </span>${renderDiffValue(diffResult.leftValue)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
        }

        line.appendChild(content);
        parentElement.appendChild(line);
    }
}

// 渲染 Diff 数组（根数组）
function renderDiffArray(diffResult, parentElement, isRoot = false) {
    const items = diffResult.items || [];

    // 开始括号
    const openLine = document.createElement('div');
    openLine.className = 'json-line';
    openLine.innerHTML = '<span class="json-punctuation">[</span>';
    parentElement.appendChild(openLine);

    // 子元素容器
    const childrenDiv = document.createElement('div');
    childrenDiv.className = 'json-children';
    parentElement.appendChild(childrenDiv);

    // 渲染每个元素
    items.forEach((itemDiff, index) => {
        const hasComma = index < items.length - 1;
        renderDiffArrayItem(itemDiff, childrenDiv, hasComma);
    });

    // 结束括号
    const closeLine = document.createElement('div');
    closeLine.className = 'json-line';
    closeLine.innerHTML = '<span class="json-punctuation">]</span>';
    parentElement.appendChild(closeLine);
}

// 渲染 Diff 数组元素
function renderDiffArrayItem(diffResult, parentElement, hasComma) {
    if (diffResult.type === 'object' && diffResult.status !== 'added' && diffResult.status !== 'removed') {
        // 嵌套对象 - 渲染 { ... }
        const openLine = document.createElement('div');
        openLine.className = 'json-line';
        openLine.innerHTML = '<span class="json-punctuation">{</span>';
        parentElement.appendChild(openLine);

        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'json-children';
        parentElement.appendChild(childrenDiv);

        const children = diffResult.children || {};
        const keys = Object.keys(children);
        keys.forEach((childKey, index) => {
            const childDiff = children[childKey];
            const childHasComma = index < keys.length - 1;
            renderDiffProperty(childKey, childDiff, childrenDiv, childHasComma);
        });

        const closeLine = document.createElement('div');
        closeLine.className = 'json-line';
        closeLine.innerHTML = `<span class="json-punctuation">}${hasComma ? ',' : ''}</span>`;
        parentElement.appendChild(closeLine);

    } else if (diffResult.type === 'array' && diffResult.status !== 'added' && diffResult.status !== 'removed') {
        // 嵌套数组 - 渲染 [ ... ]
        const openLine = document.createElement('div');
        openLine.className = 'json-line';
        openLine.innerHTML = '<span class="json-punctuation">[</span>';
        parentElement.appendChild(openLine);

        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'json-children';
        parentElement.appendChild(childrenDiv);

        const items = diffResult.items || [];
        items.forEach((itemDiff, index) => {
            const itemHasComma = index < items.length - 1;
            renderDiffArrayItem(itemDiff, childrenDiv, itemHasComma);
        });

        const closeLine = document.createElement('div');
        closeLine.className = 'json-line';
        closeLine.innerHTML = `<span class="json-punctuation">]${hasComma ? ',' : ''}</span>`;
        parentElement.appendChild(closeLine);

    } else {
        // 基本类型或整体新增/删除
        const line = document.createElement('div');
        line.className = 'json-line';

        if (diffResult.status === 'added') {
            line.classList.add('diff-added');
        } else if (diffResult.status === 'removed') {
            line.classList.add('diff-removed');
        } else if (diffResult.status === 'modified') {
            line.classList.add('diff-modified');
        }

        const spacer = document.createElement('span');
        spacer.style.width = '1rem';
        spacer.style.display = 'inline-block';
        line.appendChild(spacer);

        const content = document.createElement('span');

        if (diffResult.status === 'modified') {
            content.innerHTML = `<span class="diff-old-value">${renderDiffValue(diffResult.leftValue)}</span><span class="diff-arrow">→</span>${renderDiffValue(diffResult.rightValue)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
        } else if (diffResult.status === 'added') {
            const value = diffResult.rightValue;
            if (typeof value === 'object' && value !== null) {
                content.innerHTML = `${formatInlineJSON(value)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
            } else {
                content.innerHTML = `${renderDiffValue(value)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
            }
        } else if (diffResult.status === 'removed') {
            const value = diffResult.leftValue;
            if (typeof value === 'object' && value !== null) {
                content.innerHTML = `${formatInlineJSON(value)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
            } else {
                content.innerHTML = `${renderDiffValue(value)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
            }
        } else {
            content.innerHTML = `${renderDiffValue(diffResult.leftValue)}${hasComma ? '<span class="json-punctuation">,</span>' : ''}`;
        }

        line.appendChild(content);
        parentElement.appendChild(line);
    }
}

// 渲染 Diff 基本类型
function renderDiffPrimitive(diffResult, parentElement) {
    const line = document.createElement('div');
    line.className = 'json-line';

    if (diffResult.status === 'modified') {
        line.classList.add('diff-modified');
        line.innerHTML = `<span class="diff-old-value">${renderDiffValue(diffResult.leftValue)}</span><span class="diff-arrow">→</span>${renderDiffValue(diffResult.rightValue)}`;
    } else {
        line.innerHTML = renderDiffValue(diffResult.leftValue);
    }

    parentElement.appendChild(line);
}

// 渲染值（用于 diff）
function renderDiffValue(value) {
    const type = typeof value;

    if (value === null) {
        return '<span class="json-null">null</span>';
    } else if (value === undefined) {
        return '<span class="json-null">undefined</span>';
    } else if (type === 'boolean') {
        return `<span class="json-boolean">${value}</span>`;
    } else if (type === 'number') {
        return `<span class="json-number">${value}</span>`;
    } else if (type === 'string') {
        return `<span class="json-string">"${escapeHtml(value)}"</span>`;
    } else if (type === 'object') {
        return `<span class="json-punctuation">${escapeHtml(JSON.stringify(value))}</span>`;
    }
    return String(value);
}

// 格式化内联 JSON（用于新增/删除的对象/数组）
function formatInlineJSON(value) {
    if (value === null) {
        return '<span class="json-null">null</span>';
    }
    const str = JSON.stringify(value);
    // 简单的语法高亮
    return `<span class="json-punctuation">${escapeHtml(str)}</span>`;
}

// ===== 模式切换 =====

function switchMode(mode, saveToStorage = true) {
    if (currentMode === mode) return;

    currentMode = mode;

    const mainContainer = document.getElementById('main');
    const diffContainer = document.getElementById('diff-container');
    const modeTabs = document.querySelectorAll('.mode-tab');
    const toolsMobileTabs = document.getElementById('tools-mobile-tabs');
    const diffMobileTabs = document.getElementById('diff-mobile-tabs');
    const toolsFooterButtons = document.getElementById('tools-footer-buttons');
    const mobileFooter = document.getElementById('mobile-footer');

    // 保存模式到 localStorage
    if (saveToStorage) {
        localStorage.setItem('mode', mode);
    }

    // 更新 tab 样式
    modeTabs.forEach(tab => {
        if (tab.dataset.mode === mode) {
            tab.classList.add('active');
            tab.classList.remove('text-slate-500', 'dark:text-slate-400');
            tab.classList.add('text-slate-700', 'dark:text-slate-200');
        } else {
            tab.classList.remove('active');
            tab.classList.remove('text-slate-700', 'dark:text-slate-200');
            tab.classList.add('text-slate-500', 'dark:text-slate-400');
        }
    });

    // 切换容器显示
    if (mode === 'tools') {
        mainContainer.classList.remove('hidden');
        mainContainer.classList.add('flex');
        diffContainer.classList.add('hidden');
        diffContainer.classList.remove('flex');
        toolsMobileTabs.classList.remove('hidden');
        diffMobileTabs.classList.add('hidden');
        // 显示 Tools 模式的按钮和移动端 footer
        if (toolsFooterButtons) {
            toolsFooterButtons.classList.remove('hidden');
        }
        if (mobileFooter) {
            mobileFooter.classList.remove('hidden');
        }
    } else {
        mainContainer.classList.add('hidden');
        mainContainer.classList.remove('flex');
        diffContainer.classList.remove('hidden');
        diffContainer.classList.add('flex');
        toolsMobileTabs.classList.add('hidden');
        diffMobileTabs.classList.remove('hidden');
        diffMobileTabs.classList.add('flex');
        // 隐藏 Tools 模式的按钮和移动端 footer
        if (toolsFooterButtons) {
            toolsFooterButtons.classList.add('hidden');
        }
        if (mobileFooter) {
            mobileFooter.classList.add('hidden');
        }
    }
}

// ===== Diff 操作函数 =====

// 比较 JSON
function compareJSON() {
    const leftTextarea = document.getElementById('diff-left-textarea');
    const rightTextarea = document.getElementById('diff-right-textarea');
    const diffOutput = document.getElementById('diff-output');
    const diffEmptyState = document.getElementById('diff-empty-state');

    const leftInput = leftTextarea.value.trim();
    const rightInput = rightTextarea.value.trim();

    // 检查输入
    if (!leftInput || !rightInput) {
        showToast(translations[currentLang].pleaseInputBothJson, 'error');
        return;
    }

    // 验证左侧 JSON
    const leftValidation = validateJSON(leftInput);
    if (!leftValidation.valid) {
        showToast(translations[currentLang].leftJsonInvalid, 'error');
        return;
    }

    // 验证右侧 JSON
    const rightValidation = validateJSON(rightInput);
    if (!rightValidation.valid) {
        showToast(translations[currentLang].rightJsonInvalid, 'error');
        return;
    }

    try {
        const leftJson = JSON.parse(leftInput);
        const rightJson = JSON.parse(rightInput);

        // 执行比较
        currentDiffResult = diffJSON(leftJson, rightJson);

        // 检查是否完全相同
        if (currentDiffResult.status === 'unchanged') {
            diffOutput.innerHTML = '';
            diffEmptyState.classList.remove('hidden');
            const emptyText = diffEmptyState.querySelector('span:last-child');
            emptyText.textContent = translations[currentLang].identicalJson;
            showToast(translations[currentLang].identicalJson);
            return;
        }

        // 渲染差异
        diffEmptyState.classList.add('hidden');
        renderDiffTree(currentDiffResult, diffOutput);
        showToast(translations[currentLang].compareSuccess);

    } catch (e) {
        showToast(`Error: ${e.message}`, 'error');
    }
}

// 交换左右输入
function swapDiffInputs() {
    const leftTextarea = document.getElementById('diff-left-textarea');
    const rightTextarea = document.getElementById('diff-right-textarea');

    const temp = leftTextarea.value;
    leftTextarea.value = rightTextarea.value;
    rightTextarea.value = temp;

    // 更新大小显示
    updateDiffInputSize('left');
    updateDiffInputSize('right');
}

// 清空 Diff
function clearDiff() {
    const leftTextarea = document.getElementById('diff-left-textarea');
    const rightTextarea = document.getElementById('diff-right-textarea');
    const diffOutput = document.getElementById('diff-output');
    const diffEmptyState = document.getElementById('diff-empty-state');

    leftTextarea.value = '';
    rightTextarea.value = '';
    diffOutput.innerHTML = '';
    currentDiffResult = null;

    // 重置大小显示
    document.getElementById('diff-left-size').textContent = '0 B';
    document.getElementById('diff-right-size').textContent = '0 B';

    // 显示空状态
    diffEmptyState.classList.remove('hidden');
    const emptyText = diffEmptyState.querySelector('span:last-child');
    emptyText.textContent = translations[currentLang].diffEmptyState;

    showToast(translations[currentLang].clearSuccess);
}

// 更新 Diff 输入大小
function updateDiffInputSize(side) {
    const textarea = document.getElementById(`diff-${side}-textarea`);
    const sizeEl = document.getElementById(`diff-${side}-size`);
    const bytes = new Blob([textarea.value]).size;
    sizeEl.textContent = formatBytes(bytes);
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', function() {
    // 初始化行号
    updateLineNumbers(inputTextarea, inputLineNumbers);

    // 初始化文件大小
    updateInputSize();

    // 更新页脚年份
    const currentYear = new Date().getFullYear();
    const yearElementMobile = document.getElementById('current-year-mobile');
    const yearElementDesktop = document.getElementById('current-year-desktop');
    if (yearElementMobile) yearElementMobile.textContent = currentYear;
    if (yearElementDesktop) yearElementDesktop.textContent = currentYear;

    // 恢复主题
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
        document.querySelector('#theme-toggle .material-symbols-outlined').textContent = 'dark_mode';
    }

    // 恢复语言
    const savedLang = localStorage.getItem('language');
    if (savedLang) {
        currentLang = savedLang;
        document.getElementById('lang-toggle').textContent = currentLang === 'en' ? 'EN' : '中文';
        updateLanguage();
    }

    // 初始化历史记录
    renderHistory();

    // 恢复模式
    const savedMode = localStorage.getItem('mode');
    if (savedMode === 'diff') {
        // 强制切换到 diff 模式（绕过 currentMode === mode 检查）
        currentMode = 'tools';
        switchMode('diff', false);
    } else {
        // 加载示例数据（仅 Tools 模式）
        loadSample();
    }

    // ===== Diff 模式事件监听 =====

    // 模式切换 Tab 点击
    document.querySelectorAll('.mode-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchMode(tab.dataset.mode);
        });
    });

    // Diff 按钮事件
    document.getElementById('compare-btn').addEventListener('click', compareJSON);
    document.getElementById('swap-btn').addEventListener('click', swapDiffInputs);
    document.getElementById('clear-diff-btn').addEventListener('click', clearDiff);

    // Diff 输入框大小更新
    document.getElementById('diff-left-textarea').addEventListener('input', () => {
        updateDiffInputSize('left');
    });
    document.getElementById('diff-right-textarea').addEventListener('input', () => {
        updateDiffInputSize('right');
    });

    // Diff 移动端 Tab 切换
    const diffTabLeftBtn = document.getElementById('diff-tab-left-btn');
    const diffTabRightBtn = document.getElementById('diff-tab-right-btn');
    const diffTabResultBtn = document.getElementById('diff-tab-result-btn');
    const diffLeftSection = document.getElementById('diff-left-section');
    const diffRightSection = document.getElementById('diff-right-section');
    const diffResultSection = document.getElementById('diff-result-section');

    function updateDiffMobileTab(activeBtn) {
        const buttons = [diffTabLeftBtn, diffTabRightBtn, diffTabResultBtn];
        const sections = [diffLeftSection, diffRightSection, diffResultSection];

        buttons.forEach((btn, index) => {
            if (btn === activeBtn) {
                btn.classList.add('border-primary', 'text-primary');
                btn.classList.remove('border-transparent', 'text-slate-500');
                sections[index].classList.remove('hidden');
                sections[index].classList.add('flex');
            } else {
                btn.classList.remove('border-primary', 'text-primary');
                btn.classList.add('border-transparent', 'text-slate-500');
                sections[index].classList.add('hidden');
                sections[index].classList.remove('flex');
            }
        });
    }

    diffTabLeftBtn.addEventListener('click', () => updateDiffMobileTab(diffTabLeftBtn));
    diffTabRightBtn.addEventListener('click', () => updateDiffMobileTab(diffTabRightBtn));
    diffTabResultBtn.addEventListener('click', () => updateDiffMobileTab(diffTabResultBtn));
});
