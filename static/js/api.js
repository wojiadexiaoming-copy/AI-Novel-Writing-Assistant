/**
 * api.js - API调用函数库
 * 包含与后端API交互的所有函数
 */

// API基础URL
const API_BASE_URL = '/api';

/**
 * 通用API请求函数
 * @param {string} endpoint - API端点路径
 * @param {string} method - 请求方法 (GET, POST, PUT, DELETE)
 * @param {Object} data - 请求数据
 * @returns {Promise<Object>} 响应数据
 */
async function apiRequest(endpoint, method = 'GET', data = null) { // 移除了 requireAuth 参数
    const url = `${API_BASE_URL}${endpoint}`;

    const headers = {
        'Content-Type': 'application/json'
    };

    // 移除了添加授权令牌的逻辑

    const options = {
        method: method,
        headers: headers,
        credentials: 'same-origin'
    };

    // 添加请求体数据（如果有）
    if (data && (method === 'POST' || method === 'PUT')) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(url, options);
        const result = await response.json();

        // 检查是否请求成功
        if (!response.ok) {
            throw new Error(result.message || `请求失败: ${response.status}`);
        }

        return result;
    } catch (error) {
        console.error('API请求错误:', error);
        throw error;
    }
}

/**
 * 文件上传函数
 * @param {File} file - 要上传的文件
 * @returns {Promise<Object>} 上传结果
 */
async function uploadFile(file) {
    const url = `${API_BASE_URL}/upload`;
    const formData = new FormData();
    formData.append('file', file);

    // 移除了添加授权令牌的逻辑
    const headers = {}; // 保留空 headers 对象以备将来使用

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: headers, // 使用可能为空的 headers
            body: formData,
            credentials: 'same-origin'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || `文件上传失败: ${response.status}`);
        }

        return result;
    } catch (error) {
        console.error('文件上传错误:', error);
        throw error;
    }
}

// ===== 项目相关API =====

/**
 * 获取所有项目
 * @returns {Promise<Object>} 项目列表数据
 */
async function getProjects() {
    return apiRequest('/projects');
}

/**
 * 创建新项目
 * @param {Object} projectData - 项目数据
 * @returns {Promise<Object>} 创建结果
 */
async function createProject(projectData) {
    return apiRequest('/projects', 'POST', projectData);
}

/**
 * 获取项目详情
 * @param {string} projectId - 项目ID
 * @returns {Promise<Object>} 项目详情数据
 */
async function getProject(projectId) {
    return apiRequest(`/projects/${projectId}`);
}

/**
 * 更新项目
 * @param {string} projectId - 项目ID
 * @param {Object} projectData - 更新的项目数据
 * @returns {Promise<Object>} 更新结果
 */
async function updateProject(projectId, projectData) {
    return apiRequest(`/projects/${projectId}`, 'PUT', projectData);
}

/**
 * 删除项目
 * @param {string} projectId - 项目ID
 * @returns {Promise<Object>} 删除结果
 */
async function deleteProject(projectId) {
    return apiRequest(`/projects/${projectId}`, 'DELETE');
}

// ===== 章节相关API =====

/**
 * 获取项目的所有章节
 * @param {string} projectId - 项目ID
 * @returns {Promise<Object>} 章节列表数据
 */
async function getChapters(projectId) {
    return apiRequest(`/projects/${projectId}/chapters`);
}

/**
 * 获取章节详情
 * @param {string} projectId - 项目ID
 * @param {string} chapterId - 章节ID
 * @returns {Promise<Object>} 章节详情数据
 */
async function getChapter(projectId, chapterId) {
    return apiRequest(`/projects/${projectId}/chapters/${chapterId}`);
}

/**
 * 创建新章节
 * @param {string} projectId - 项目ID
 * @param {Object} chapterData - 章节数据
 * @returns {Promise<Object>} 创建结果
 */
async function createChapter(projectId, chapterData) {
    return apiRequest(`/projects/${projectId}/chapters`, 'POST', chapterData);
}

/**
 * 更新章节
 * @param {string} projectId - 项目ID
 * @param {string} chapterId - 章节ID
 * @param {Object} chapterData - 更新的章节数据
 * @returns {Promise<Object>} 更新结果
 */
async function updateChapter(projectId, chapterId, chapterData) {
    return apiRequest(`/projects/${projectId}/chapters/${chapterId}`, 'PUT', chapterData);
}

/**
 * 删除章节
 * @param {string} projectId - 项目ID
 * @param {string} chapterId - 章节ID
 * @returns {Promise<Object>} 删除结果
 */
async function deleteChapter(projectId, chapterId) {
    return apiRequest(`/projects/${projectId}/chapters/${chapterId}`, 'DELETE');
}

// ===== AI创意助手相关API =====

/**
 * 请求AI创意建议
 * @param {string} prompt - 提示词
 * @returns {Promise<Object>} AI建议结果
 */
async function getCreativeSuggestions(prompt) {
    return apiRequest('/ai/creative-assistant', 'POST', { prompt });
}

// ===== SD图像生成相关API =====

/**
 * 生成图像
 * @param {Object} imageParams - 图像生成参数
 * @returns {Promise<Object>} 生成结果
 */
async function generateImage(imageParams) {
    return apiRequest('/sd/generate', 'POST', imageParams);
}

/**
 * 检查图像生成状态
 * @param {string} imageId - 图像ID
 * @returns {Promise<Object>} 生成状态
 */
async function checkImageStatus(imageId) {
    return apiRequest(`/sd/status/${imageId}`);
}

/**
 * 获取SD预设列表
 * @returns {Promise<Object>} 预设列表
 */
async function getSdPresets() {
    return apiRequest('/sd/presets');
}

// ===== F5TTS语音合成相关API =====

/**
 * 生成语音
 * @param {Object} speechParams - 语音生成参数
 * @returns {Promise<Object>} 生成结果
 */
async function generateSpeech(speechParams) {
    return apiRequest('/tts/generate', 'POST', speechParams);
}

/**
 * 检查语音生成状态
 * @param {string} audioId - 音频ID
 * @returns {Promise<Object>} 生成状态
 */
async function checkSpeechStatus(audioId) {
    return apiRequest(`/tts/status/${audioId}`);
}

/**
 * 获取语音列表
 * @returns {Promise<Object>} 语音列表
 */
async function getVoices() {
    return apiRequest('/tts/voices');
}

// ===== 百炼大模型相关API =====

/**
 * 发送百炼大模型对话请求
 * @param {Object} chatParams - 对话参数
 * @returns {Promise<Object>} 对话结果
 */
async function bailianChat(chatParams) {
    return apiRequest('/bailian/chat', 'POST', chatParams);
}

/**
 * 获取百炼模型列表
 * @returns {Promise<Object>} 模型列表
 */
async function getBailianModels() {
    return apiRequest('/bailian/models');
}
