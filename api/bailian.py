"""
阿里云百炼大模型相关API接口
"""
from flask import request, jsonify
import logging
import time
from datetime import datetime
from api import api_bp

@api_bp.route('/bailian/chat', methods=['POST'])
def bailian_chat():
    """百炼大模型对话接口"""
    try:
        data = request.get_json()
        prompt = data.get('prompt', '')
        system_prompt = data.get('system_prompt', '')
        model = data.get('model', 'bailian-13b')
        temperature = data.get('temperature', 0.7)

        if not prompt:
            return jsonify({"status": "error", "message": "提示词不能为空"}), 400

        # 这里应该调用百炼API获取回复
        # 示例返回
        response = {
            "id": str(int(time.time())),
            "model": model,
            "created_at": datetime.now().isoformat(),
            "content": "以下是关于这颗蓝色行星的生态系统和生命形式的构思：\n\n行星基本特征\n这颗行星的表面被大量液态水覆盖（约75%），但与地球不同的是，它的重力略低（约0.8G），大气层更厚，含有较高比例的氧气（28%）和氮气（68%），以及少量甲烷和二氧化碳。行星自转周期约为30小时，公转周期约为280天。它围绕一颗橙矮星运行，接收的光照波长分布与地球不同，紫外线较少，红外线较多。"
        }
        return jsonify({"status": "success", "data": response})
    except Exception as e:
        logging.exception("调用百炼大模型时出错")
        return jsonify({"status": "error", "message": str(e)}), 500

@api_bp.route('/bailian/models', methods=['GET'])
def get_bailian_models():
    """获取可用的百炼模型列表"""
    try:
        # 示例模型数据
        models = [
            {
                "id": "bailian-13b",
                "name": "百炼-13B",
                "description": "通用大模型，适合多种创作场景，平衡性能与效果",
                "features": ["中文优化", "创意写作", "知识丰富"]
            },
            {
                "id": "bailian-7b",
                "name": "百炼-7B",
                "description": "轻量级模型，响应速度快，适合简单创作任务",
                "features": ["响应迅速", "资源占用低"]
            },
            {
                "id": "bailian-70b",
                "name": "百炼-70B",
                "description": "高级大模型，创意能力和知识储备更强，适合复杂创作",
                "features": ["超强创意", "专业知识", "逻辑推理"]
            }
        ]
        return jsonify({"status": "success", "data": models})
    except Exception as e:
        logging.exception("获取百炼模型列表时出错")
        return jsonify({"status": "error", "message": str(e)}), 500
