/**
 * novel-creation.js - 小说创作页面相关JavaScript功能
 */

// 全局变量
let currentProject = null;
let currentChapter = null;
let editorInstance = null;

// 小说创作页面初始化
function initNovelCreationPage() {
    console.log('正在初始化小说创作页面...');

    // 检查授权状态
    if (!checkAuth()) return;

    // 从URL参数获取项目ID和章节ID
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('project_id');
    const chapterId = urlParams.get('chapter_id');

    // 如果没有提供项目ID，显示项目选择界面
    if (!projectId) {
        showProjectSelector();
        return;
    }

    // 加载项目信息
    loadProject(projectId, chapterId);

    // 初始化编辑器
    initEditor();

    // 绑定事件处理
    bindEvents();
}

/**
 * 显示项目选择界面
 */
function showProjectSelector() {
    console.log('显示项目选择界面');

    const contentArea = document.getElementById('creation-content');
    if (!contentArea) return;

    // 显示加载状态
    contentArea.innerHTML = '<div class="text-center py-5"><div class="spinner-border" role="status"></div><p class="mt-2">正在加载项目列表...</p></div>';

    // 调用API获取项目列表
    getProjects()
        .then(response => {
            if (response.status === 'success') {
                displayProjectSelector(response.data);
            } else {
                throw new Error(response.message || '获取项目失败');
            }
        })
        .catch(error => {
            console.error('加载项目时出错:', error);
            contentArea.innerHTML = `
                <div class="alert alert-danger">
                    <h5>加载项目失败</h5>
                    <p>${error.message || '请稍后重试'}</p>
                    <button class="btn btn-primary mt-3" onclick="navigateTo('novel-directory')">返回项目目录</button>
                </div>
            `;
        });
}

/**
 * 显示项目选择器
 * @param {Array} projects - 项目数据数组
 */
function displayProjectSelector(projects) {
    const contentArea = document.getElementById('creation-content');
    if (!contentArea) return;

    if (!projects || projects.length === 0) {
        contentArea.innerHTML = `
            <div class="text-center py-5">
                <h5>暂无项目</h5>
                <p>您需要先创建一个项目才能开始写作</p>
                <button class="btn btn-primary mt-3" onclick="navigateTo('novel-directory')">前往创建项目</button>
            </div>
        `;
        return;
    }

    // 构建项目选择界面
    let html = `
        <div class="mb-4">
            <h4>选择要编辑的项目</h4>
            <p>从下面的列表中选择一个项目开始创作</p>
        </div>
        <div class="row">
    `;

    projects.forEach(project => {
        html += `
            <div class="col-md-4 mb-4">
                <div class="card project-select-card" data-project-id="${project.id}">
                    <div class="card-body">
                        <h5 class="card-title">${project.title}</h5>
                        <h6 class="card-subtitle mb-2 text-muted">${project.genre}</h6>
                        <p class="card-text">
                            <small class="text-muted">
                                <span class="me-2"><i class="bi bi-book"></i> ${project.chapters}章</span>
                                <span><i class="bi bi-file-text"></i> ${project.wordCount}字</span>
                            </small>
                        </p>
                    </div>
                    <div class="card-footer bg-transparent">
                        <button class="btn btn-primary w-100 select-project" data-project-id="${project.id}">
                            选择此项目
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    html += `
        </div>
        <div class="mt-3">
            <button class="btn btn-outline-secondary" onclick="navigateTo('novel-directory')">
                返回项目目录
            </button>
        </div>
    `;

    contentArea.innerHTML = html;

    // 添加项目选择事件
    document.querySelectorAll('.select-project').forEach(button => {
        button.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project-id');
            selectProject(projectId);
        });
    });
}

/**
 * 选择项目
 * @param {string} projectId - 项目ID
 */
function selectProject(projectId) {
    // 更新URL参数并重新加载页面
    const url = new URL(window.location);
    url.searchParams.set('project_id', projectId);
    window.location.href = url.toString();
}

/**
 * 加载项目信息
 * @param {string} projectId - 项目ID
 * @param {string|null} chapterId - 章节ID（可选）
 */
function loadProject(projectId, chapterId) {
    console.log(`加载项目: ${projectId}, 章节: ${chapterId || '未指定'}`);

    // 显示加载状态
    const contentArea = document.getElementById('creation-content');
    if (contentArea) {
        contentArea.innerHTML = '<div class="text-center py-5"><div class="spinner-border" role="status"></div><p class="mt-2">正在加载项目内容...</p></div>';
    }

    // 调用API获取项目信息
    getProject(projectId)
        .then(response => {
            if (response.status === 'success') {
                currentProject = response.data;

                // 加载章节列表
                return getChapters(projectId);
            } else {
                throw new Error(response.message || '获取项目信息失败');
            }
        })
        .then(response => {
            if (response.status === 'success') {
                // 显示项目编辑界面
                displayCreationInterface(currentProject, response.data);

                // 如果指定了章节ID，加载该章节
                if (chapterId) {
                    loadChapter(projectId, chapterId);
                }
            } else {
                throw new Error(response.message || '获取章节列表失败');
            }
        })
        .catch(error => {
            console.error('加载项目信息时出错:', error);
            if (contentArea) {
                contentArea.innerHTML = `
                    <div class="alert alert-danger">
                        <h5>加载项目信息失败</h5>
                        <p>${error.message || '请稍后重试'}</p>
                        <button class="btn btn-primary mt-3" onclick="navigateTo('novel-directory')">返回项目目录</button>
                    </div>
                `;
            }
        });
}

/**
 * 显示创作界面
 * @param {Object} project - 项目信息
 * @param {Array} chapters - 章节列表
 */
function displayCreationInterface(project, chapters) {
    console.log('显示创作界面');
    // 在这里实现创作界面的显示逻辑
}

/**
 * 加载章节内容
 * @param {string} projectId - 项目ID
 * @param {string} chapterId - 章节ID
 */
function loadChapter(projectId, chapterId) {
    console.log(`加载章节内容: ${chapterId}`);
    // 在这里实现加载章节内容的逻辑
}

/**
 * 初始化富文本编辑器
 */
function initEditor() {
    console.log('初始化富文本编辑器');
    // 在这里实现富文本编辑器的初始化逻辑
}

/**
 * 绑定事件处理
 */
function bindEvents() {
    console.log('绑定事件处理函数');

    // 在这里实现各种事件的绑定逻辑

    // 示例：保存按钮点击事件
    const saveButton = document.getElementById('save-chapter-btn');
    if (saveButton) {
        saveButton.addEventListener('click', saveChapter);
    }

    // 示例：AI创意助手按钮点击事件
    const aiButton = document.getElementById('ai-assistant-btn');
    if (aiButton) {
        aiButton.addEventListener('click', showAiAssistant);
    }
}

/**
 * 保存章节内容
 */
function saveChapter() {
    console.log('保存章节内容');
    // 在这里实现保存章节内容的逻辑
}

/**
 * 显示AI创意助手
 */
function showAiAssistant() {
    console.log('显示AI创意助手');
    // 在这里实现显示AI创意助手的逻辑
}
