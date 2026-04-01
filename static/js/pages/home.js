/**
 * home.js - 首页相关JavaScript功能
 */

/**
 * home.js - 首页相关JavaScript功能
 */

// 覆盖routes.js中的初始化函数
function initHomePage() {
    console.log('正在初始化首页...');
    // 移除了授权检查逻辑，所有按钮默认启用
    const startButtons = document.querySelectorAll('[data-page="novel-directory"], [data-page="novel-creation"]');
    startButtons.forEach(button => {
        button.classList.remove('disabled'); // 确保按钮是启用的
        button.removeAttribute('title'); // 移除可能存在的提示信息
        // 移除之前添加的阻止导航的事件监听器（如果存在的话）
        // 注意：这里假设没有其他重要的事件监听器需要保留
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        // 重新为新按钮（如果它是导航按钮）添加导航事件
        if (newButton.matches('[data-page]')) {
             newButton.addEventListener('click', function(e) {
                e.preventDefault();
                const pageId = this.getAttribute('data-page');
                navigateTo(pageId); // navigateTo 来自 routes.js
            });
        }
    });

    // 可以在这里添加其他首页特有的初始化代码
    console.log('首页初始化完成。');
}

// 首页加载完成后的其他逻辑
document.addEventListener('DOMContentLoaded', function() {
    // 确保在路由初始化之后执行
    // 注意：routes.js 也有一个 DOMContentLoaded 监听器，
    // 这里的代码执行时 currentPage 可能尚未被 routes.js 设置。
    // 更可靠的方式是在 initHomePage 内部执行首页特定的 DOM 操作。

    // 示例：添加动画（可以移到 initHomePage 中，确保在首页内容加载后执行）
    // if (currentPage === 'home') { // currentPage 可能尚未设置
    //     const jumbotron = document.querySelector('#home-page .jumbotron'); // 更精确的选择器
    //     if (jumbotron) {
    //         console.log('为 jumbotron 添加动画');
    //         jumbotron.classList.add('animate__animated', 'animate__fadeIn');
    //     }
    // }
});
