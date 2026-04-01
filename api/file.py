"""
文件上传和下载相关API接口
"""
from flask import request, jsonify, send_from_directory, abort, current_app
import logging
import os
from datetime import datetime
from werkzeug.utils import secure_filename
from api import api_bp

# 允许的文件扩展名
ALLOWED_EXTENSIONS = {'txt', 'png', 'jpg', 'jpeg', 'gif', 'mp3', 'wav'}

def allowed_file(filename):
    """检查文件扩展名是否允许上传"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@api_bp.route('/upload', methods=['POST'])
def upload_file():
    """文件上传接口"""
    try:
        if 'file' not in request.files:
            return jsonify({"status": "error", "message": "没有文件部分"}), 400

        file = request.files['file']
        if file.filename == '':
            return jsonify({"status": "error", "message": "未选择文件"}), 400

        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            file_path = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
            file.save(file_path)
            return jsonify({
                "status": "success",
                "data": {
                    "filename": filename,
                    "path": file_path,
                    "url": f"/uploads/{filename}",
                    "size": os.path.getsize(file_path),
                    "uploaded_at": datetime.now().isoformat()
                }
            })
        else:
            return jsonify({"status": "error", "message": "不允许的文件类型"}), 400
    except Exception as e:
        logging.exception("上传文件时出错")
        return jsonify({"status": "error", "message": str(e)}), 500

# 这些路由不是/api前缀的，所以需要在主app.py中定义
# 这里只是为了保持代码的逻辑完整性，在实际的app.py中会直接引用这些函数

def download_file(filename):
    """文件下载接口"""
    try:
        return send_from_directory(current_app.config['UPLOAD_FOLDER'], filename)
    except Exception as e:
        logging.exception(f"下载文件 {filename} 时出错")
        abort(404)

def get_image(filename):
    """获取生成的图像"""
    try:
        return send_from_directory('outputs/images', filename)
    except Exception as e:
        logging.exception(f"获取图像 {filename} 时出错")
        abort(404)

def get_audio(filename):
    """获取生成的音频"""
    try:
        return send_from_directory('outputs/audio', filename)
    except Exception as e:
        logging.exception(f"获取音频 {filename} 时出错")
        abort(404)
