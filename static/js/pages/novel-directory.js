/**
 * novel-directory.js - 小说项目目录页面相关JavaScript功能
 */

// 项目目录页面初始化
function initNovelDirectoryPage() {
    console.log('正在初始化项目目录页面...');

    // 检查授权状态
    if (!checkAuth()) return;

    // 在这里添加项目目录页面的初始化代码
    loadProjects();

    // 绑定事件处理函数
    bindEvents();
}

/**
 * 加载所有项目
 */
function loadProjects() {
    // 显示加载状态
    const projectsList = document.getElementById('projects-list');
    if (projectsList) {
        projectsList.innerHTML = '<div class="text-center py-5"><div class="spinner-border" role="status"></div><p class="mt-2">正在加载项目...</p></div>';
    }

    // 调用API获取项目列表
    getProjects()
        .then(response => {
            if (response.status === 'success') {
                displayProjects(response.data);
            } else {
                throw new Error(response.message || '获取项目失败');
            }
        })
        .catch(error => {
            console.error('加载项目时出错:', error);
            if (projectsList) {
                projectsList.innerHTML = `
                    <div class="alert alert-danger">
                        <h5>加载项目失败</h5>
                        <p>${error.message || '请稍后重试'}</p>
                    </div>
                `;
            }
        });
}

/**
 * 显示项目列表
 * @param {Array} projects - 项目数据数组
 */
function displayProjects(projects) {
    const projectsList = document.getElementById('projects-list');
    if (!projectsList) return;

    if (!projects || projects.length === 0) {
        projectsList.innerHTML = `
            <div class="text-center py-5">
                <h5>暂无项目</h5>
                <p>点击"创建新项目"按钮开始您的创作之旅</p>
            </div>
        `;
        return;
    }

    // 构建项目列表HTML
    let html = '<div class="row">';

    projects.forEach(project => {
        html += `
            <div class="col-md-4 mb-4">
                <div class="card project-card" data-project-id="${project.id}">
                    <div class="card-body">
                        <h5 class="card-title">${project.title}</h5>
                        <h6 class="card-subtitle mb-2 text-muted">${project.genre}</h6>
                        <div class="mb-2">
                            <div class="progress">
                                <div class="progress-bar" role="progressbar" style="width: ${project.progress}%"
                                    aria-valuenow="${project.progress}" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                            <small class="text-muted">完成度 ${project.progress}%</small>
                        </div>
                        <p class="card-text">
                            <small class="text-muted">
                                <span class="me-2"><i class="bi bi-book"></i> ${project.chapters}章</span>
                                <span><i class="bi bi-file-text"></i> ${project.wordCount}字</span>
                            </small>
                        </p>
                        <p class="card-text">
                            <small class="text-muted">上次更新: ${project.lastUpdated}</small>
                        </p>
                    </div>
                    <div class="card-footer bg-transparent">
                        <button class="btn btn-sm btn-primary edit-project" data-project-id="${project.id}">编辑项目</button>
                        <button class="btn btn-sm btn-outline-danger delete-project" data-project-id="${project.id}">删除</button>
                    </div>
                </div>
            </div>
        `;
    });

    html += '</div>';
    projectsList.innerHTML = html;
}

/**
 * 绑定事件处理函数
 */
function bindEvents() {
    // 新项目创建按钮
    const createButton = document.getElementById('create-project-btn');
    if (createButton) {
        createButton.addEventListener('click', showCreateProjectForm);
    }

    // 以后添加更多项目操作的事件处理
    document.addEventListener('click', function(e) {
        // 编辑项目
        if (e.target.classList.contains('edit-project')) {
            const projectId = e.target.getAttribute('data-project-id');
            editProject(projectId);
        }

        // 删除项目
        if (e.target.classList.contains('delete-project')) {
            const projectId = e.target.getAttribute('data-project-id');
            confirmDeleteProject(projectId);
        }
    });
}

/**
 * 显示创建项目表单
 */
function showCreateProjectForm() {
    // 在这里实现创建项目的表单显示逻辑
    console.log('显示创建项目表单');
}

/**
 * 编辑项目
 * @param {string} projectId - 项目ID
 */
function editProject(projectId) {
    // 在这里实现项目编辑逻辑
    console.log('编辑项目:', projectId);
}

/**
 * 确认删除项目
 * @param {string} projectId - 项目ID
 */
function confirmDeleteProject(projectId) {
    // 在这里实现项目删除确认对话框逻辑
    console.log('确认删除项目:', projectId);
}
