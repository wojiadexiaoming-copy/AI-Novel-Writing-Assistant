/**
 * routes.js - 页面路由管理
 * 处理页面导航和内容加载
 */

// 当前活动页面ID
let currentPage = null;
// 存储原始首页内容的变量
let originalHomePageContent = null;

// 模板路径
const TEMPLATES_PATH = '/';

// 页面配置，包含页面ID、模板文件名和处理函数
const pageConfig = {
    'home': {
        template: null,  // 首页内容已经内嵌在index.html
        init: initHomePage
        // requireAuth: false // 移除授权检查
    },
    'novel-directory': {
        template: 'novel-directory.html',
        init: initNovelDirectoryPage
        // requireAuth: true // 移除授权检查
    },
    'novel-creation': {
        template: 'novel-creation.html',
        init: initNovelCreationPage
        // requireAuth: true // 移除授权检查
    },
    'sd-config': {
        template: 'sd-config.html',
        init: initSdConfigPage
        // requireAuth: true // 移除授权检查
    },
    'f5tts-config': {
        template: 'f5tts-config.html',
        init: initF5TtsConfigPage
        // requireAuth: true // 移除授权检查
    },
    'bailian-config': {
        template: 'bailian-config.html',
        init: initBailianConfigPage
        // requireAuth: true // 移除授权检查
    }
    // 'authorization' 页面配置已移除
};

/**
 * 初始化路由系统
 */
function initRoutes() {
    // 存储原始首页内容
    const homePageElement = document.getElementById('home-page');
    if (homePageElement) {
        originalHomePageContent = homePageElement.cloneNode(true);
        // 初始加载时，如果不是首页，则清空 page-content
        const urlParams = new URLSearchParams(window.location.search);
        const pageParam = urlParams.get('page');
        if (pageParam && pageParam !== 'home') {
             homePageElement.parentNode.innerHTML = ''; // 清空 page-content
        }
    } else {
        console.error("初始化错误：未找到 'home-page' 元素。");
    }

    // 为所有具有data-page属性的元素添加点击事件处理
    document.querySelectorAll('[data-page]').forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            navigateTo(pageId);
        });
    });

    // 初始页面设置为首页，或从URL参数获取
    const urlParams = new URLSearchParams(window.location.search);
    const pageParam = urlParams.get('page');

    navigateTo(pageParam || 'home');
}

/**
 * 导航到指定页面
 * @param {string} pageId - 页面ID
 */
function navigateTo(pageId) {
    // 验证页面ID是否有效
    if (!pageConfig[pageId]) {
        console.error(`未知页面ID: ${pageId}`);
        pageId = 'home';
    }

    // 移除了授权检查逻辑

    // 更新当前页面ID
    currentPage = pageId;

    // 更新URL参数，不重新加载页面
    const url = new URL(window.location);
    url.searchParams.set('page', pageId);
    window.history.pushState({}, '', url);

    // 更新导航栏活动项
    updateActiveNavItem(pageId);

    // 如果是首页，直接显示内嵌内容
    if (pageId === 'home') {
        showHomePage();
        return;
    }

    // 加载页面模板
    loadPageTemplate(pageId);
}

/**
 * 更新导航栏活动项
 * @param {string} pageId - 页面ID
 */
function updateActiveNavItem(pageId) {
    // 移除所有导航项的活动状态
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // 设置当前页面的导航项为活动状态
    document.querySelectorAll(`.nav-link[data-page="${pageId}"]`).forEach(link => {
        link.classList.add('active');
    });
}

/**
 * 显示首页内容
 */
function showHomePage() {
    const pageContent = document.getElementById('page-content');
    if (!pageContent) {
        console.error("错误：未找到 'page-content' 元素。");
        return;
    }
    if (!originalHomePageContent) {
        console.error("错误：原始首页内容未存储。");
        pageContent.innerHTML = '<div class="alert alert-danger">无法加载首页内容。</div>';
        return;
    }

    // 清除其他页面内容
    pageContent.innerHTML = '';

    // 从存储的节点克隆并显示首页内容
    const homeContent = originalHomePageContent.cloneNode(true);
    homeContent.style.display = 'block'; // 确保可见
    pageContent.appendChild(homeContent);

    // 初始化首页
    if (typeof initHomePage === 'function') {
        initHomePage();
    }
}

/**
 * 加载页面模板
 * @param {string} pageId - 页面ID
 */
function loadPageTemplate(pageId) {
    const pageConfig = window.pageConfig[pageId];

    if (!pageConfig || !pageConfig.template) {
        console.error(`未找到页面模板: ${pageId}`);
        return;
    }

    const templateUrl = TEMPLATES_PATH + pageConfig.template;

    fetch(templateUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`无法加载模板: ${response.status}`);
            }
            return response.text();
        })
        .then(html => {
            // 更新页面内容
            const pageContent = document.getElementById('page-content');
            pageContent.innerHTML = html;

            // 初始化页面
            if (typeof pageConfig.init === 'function') {
                pageConfig.init();
            }
        })
        .catch(error => {
            console.error('加载页面模板出错:', error);
            document.getElementById('page-content').innerHTML = `
                <div class="alert alert-danger">
                    <h4>加载页面失败</h4>
                    <p>${error.message}</p>
                </div>
            `;
        });
}

// 页面初始化函数 - 这些函数会在各自的页面JS文件中定义
function initHomePage() {
    console.log('首页已初始化');
}

function initNovelDirectoryPage() {
    console.log('项目目录页面已初始化');
}

function initNovelCreationPage() {
    console.log('小说创作页面已初始化');
}

function initSdConfigPage() {
    console.log('SD配置页面已初始化');
}

function initF5TtsConfigPage() {
    console.log('F5TTS配置页面已初始化');
}

function initBailianConfigPage() {
    console.log('百炼配置页面已初始化');
}

// initAuthorizationPage 函数已移除

// 页面加载完成时初始化路由
document.addEventListener('DOMContentLoaded', initRoutes);
