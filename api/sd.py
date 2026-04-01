"""
SD图像生成相关API接口
"""
from flask import request, jsonify
import logging
import time
from datetime import datetime
from api import api_bp

@api_bp.route('/sd/generate', methods=['POST'])
def generate_image():
    """生成图像接口"""
    try:
        data = request.get_json()
        prompt = data.get('prompt', '')
        negative_prompt = data.get('negative_prompt', '')
        width = data.get('width', 768)
        height = data.get('height', 1024)

        if not prompt:
            return jsonify({"status": "error", "message": "提示词不能为空"}), 400

        # 这里应该调用SD服务生成图像
        # 示例返回 - 实际应用中应返回生成的图像URL或Base64
        response = {
            "image_id": str(int(time.time())),
            "status": "processing",
            "message": "图像生成请求已提交，正在处理中"
        }
        return jsonify({"status": "success", "data": response})
    except Exception as e:
        logging.exception("生成图像时出错")
        return jsonify({"status": "error", "message": str(e)}), 500

@api_bp.route('/sd/status/<image_id>', methods=['GET'])
def check_image_status(image_id):
    """检查图像生成状态"""
    try:
        # 这里应该查询图像生成状态
        # 示例返回
        status = {
            "image_id": image_id,
            "status": "completed",
            "url": f"/outputs/images/{image_id}.png",
            "created_at": datetime.now().isoformat()
        }
        return jsonify({"status": "success", "data": status})
    except Exception as e:
        logging.exception(f"检查图像 {image_id} 状态时出错")
        return jsonify({"status": "error", "message": str(e)}), 500

@api_bp.route('/sd/presets', methods=['GET'])
def get_sd_presets():
    """获取SD预设列表"""
    try:
        # 示例预设数据
        presets = [
            {
                "id": "cover",
                "name": "小说封面",
                "description": "适合创建小说封面的高质量图像",
                "settings": {
                    "width": 768,
                    "height": 1024,
                    "sampler": "Euler a",
                    "steps": 30,
                    "cfg_scale": 7
                }
            },
            {
                "id": "character",
                "name": "角色肖像",
                "description": "生成小说角色的精细肖像",
                "settings": {
                    "width": 512,
                    "height": 768,
                    "sampler": "DPM++ 2M Karras",
                    "steps": 40,
                    "cfg_scale": 8
                }
            }
        ]
        return jsonify({"status": "success", "data": presets})
    except Exception as e:
        logging.exception("获取SD预设列表时出错")
        return jsonify({"status": "error", "message": str(e)}), 500
