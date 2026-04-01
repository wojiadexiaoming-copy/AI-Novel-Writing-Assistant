/**
 * common.js - 通用工具函数库
 * 包含所有页面共用的功能函数
 */

// 全局变量 (移除了 TOKEN_KEY)

/**
 * 显示模态框消息
 * @param {string} title - 模态框标题
 * @param {string} message - 模态框消息内容
 * @param {string} type - 消息类型 (success, error, warning, info)
 */
function showMessage(title, message, type = 'info') {
    const modalTitle = document.getElementById('messageModalTitle');
    const modalBody = document.getElementById('messageModalBody');

    modalTitle.textContent = title;
    modalBody.innerHTML = message;

    // 根据类型设置标题颜色
    modalTitle.className = 'modal-title';
    switch (type) {
        case 'success':
            modalTitle.classList.add('text-success');
            break;
        case 'error':
            modalTitle.classList.add('text-danger');
            break;
        case 'warning':
            modalTitle.classList.add('text-warning');
            break;
        default:
            modalTitle.classList.add('text-info');
    }

    // 显示模态框
    const modal = new bootstrap.Modal(document.getElementById('messageModal'));
    modal.show();
}

// 移除了 getToken, saveToken, clearToken, updateTokenStatus 函数

/**
 * 格式化日期时间
 * @param {string|Date} dateTime - 日期时间对象或字符串
 * @returns {string} 格式化后的日期时间字符串
 */
function formatDateTime(dateTime) {
    const dt = new Date(dateTime);
    return dt.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * 截断文本到指定长度并添加省略号
 * @param {string} text - 原文本
 * @param {number} length - 最大长度
 * @returns {string} 截断后的文本
 */
function truncateText(text, length = 100) {
    if (!text) return '';
    return text.length > length ? text.substring(0, length) + '...' : text;
}

/**
 * 防抖函数 - 用于限制函数调用频率
 * @param {Function} func - 要执行的函数
 * @param {number} wait - 等待时间(毫秒)
 * @returns {Function} 防抖后的函数
 */
function debounce(func, wait = 300) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// 移除了 checkAuth 函数

// 页面加载完成时初始化
document.addEventListener('DOMContentLoaded', function() {
    // 移除了 updateTokenStatus() 调用
});
