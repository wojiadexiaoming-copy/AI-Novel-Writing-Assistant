"""
AI创意助手相关API接口
"""
from flask import request, jsonify
import logging
from api import api_bp

@api_bp.route('/ai/creative-assistant', methods=['POST'])
def creative_assistant():
    """AI创意助手接口"""
    try:
        data = request.get_json()
        prompt = data.get('prompt', '')
        if not prompt:
            return jsonify({"status": "error", "message": "提示词不能为空"}), 400

        # 这里应该调用AI服务获取创意建议
        # 示例返回
        response = {
            "suggestions": [
                {
                    "type": "plot",
                    "title": "情节建议",
                    "content": "光束可能是防御系统自动激活、当地文明的通讯尝试或能量采集装置。"
                },
                {
                    "type": "character",
                    "title": "角色反应",
                    "content": "扎克可能会立即启动防御护盾、建议撤退到安全距离或尝试分析光束的性质。"
                },
                {
                    "type": "description",
                    "title": "描述优化",
                    "content": "光束穿透太空的寂静，如同一把锋利的剑刺向他们。亚历克斯感到舰桥上的温度似乎瞬间升高，警报声刺痛着每个人的耳膜。"
                }
            ]
        }
        return jsonify({"status": "success", "data": response})
    except Exception as e:
        logging.exception("调用AI创意助手时出错")
        return jsonify({"status": "error", "message": str(e)}), 500
