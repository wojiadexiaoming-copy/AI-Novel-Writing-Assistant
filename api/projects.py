"""
小说项目相关API接口
"""
from flask import request, jsonify
import logging
import time
from datetime import datetime
from api import api_bp

@api_bp.route('/projects', methods=['GET'])
def get_projects():
    """获取所有小说项目"""
    try:
        # 这里应该从数据库或文件系统获取项目列表
        # 示例数据
        projects = [
            {
                "id": "1",
                "title": "星际迷航：新纪元",
                "genre": "科幻 / 冒险",
                "progress": 65,
                "chapters": 18,
                "wordCount": 45230,
                "lastUpdated": "今天"
            },
            {
                "id": "2",
                "title": "龙与魔法师",
                "genre": "奇幻 / 冒险",
                "progress": 42,
                "chapters": 12,
                "wordCount": 32450,
                "lastUpdated": "昨天"
            }
        ]
        return jsonify({"status": "success", "data": projects})
    except Exception as e:
        logging.exception("获取项目列表时出错")
        return jsonify({"status": "error", "message": str(e)}), 500

@api_bp.route('/projects', methods=['POST'])
def create_project():
    """创建新的小说项目"""
    try:
        data = request.get_json()
        # 验证必要字段
        if not data or not data.get('title'):
            return jsonify({"status": "error", "message": "项目标题不能为空"}), 400

        # 这里应该将项目保存到数据库
        # 示例返回
        new_project = {
            "id": str(int(time.time())),  # 使用时间戳作为临时ID
            "title": data.get('title'),
            "genre": data.get('genre', '未分类'),
            "progress": 0,
            "chapters": 0,
            "wordCount": 0,
            "lastUpdated": "刚刚"
        }
        return jsonify({"status": "success", "data": new_project}), 201
    except Exception as e:
        logging.exception("创建项目时出错")
        return jsonify({"status": "error", "message": str(e)}), 500

@api_bp.route('/projects/<project_id>', methods=['GET'])
def get_project(project_id):
    """获取特定项目的详细信息"""
    try:
        # 这里应该从数据库获取项目详情
        # 示例数据
        project = {
            "id": project_id,
            "title": "星际迷航：新纪元",
            "genre": "科幻 / 冒险",
            "progress": 65,
            "chapters": 18,
            "wordCount": 45230,
            "lastUpdated": "今天",
            "description": "一部关于太空探索和外星文明的科幻小说",
            "coverImage": "/images/project-cover.jpg"
        }
        return jsonify({"status": "success", "data": project})
    except Exception as e:
        logging.exception(f"获取项目 {project_id} 详情时出错")
        return jsonify({"status": "error", "message": str(e)}), 500

@api_bp.route('/projects/<project_id>', methods=['PUT'])
def update_project(project_id):
    """更新项目信息"""
    try:
        data = request.get_json()
        # 这里应该更新数据库中的项目
        # 示例返回
        updated_project = {
            "id": project_id,
            "title": data.get('title', "未命名项目"),
            "genre": data.get('genre', "未分类"),
            "progress": data.get('progress', 0),
            "lastUpdated": "刚刚"
        }
        return jsonify({"status": "success", "data": updated_project})
    except Exception as e:
        logging.exception(f"更新项目 {project_id} 时出错")
        return jsonify({"status": "error", "message": str(e)}), 500

@api_bp.route('/projects/<project_id>', methods=['DELETE'])
def delete_project(project_id):
    """删除项目"""
    try:
        # 这里应该从数据库删除项目
        return jsonify({"status": "success", "message": f"项目 {project_id} 已删除"})
    except Exception as e:
        logging.exception(f"删除项目 {project_id} 时出错")
        return jsonify({"status": "error", "message": str(e)}), 500
