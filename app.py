from flask import Flask, request, jsonify, send_from_directory, abort
from flask_cors import CORS
import logging
import os
from datetime import datetime
# from pathlib import Path # Keep Path if used elsewhere, otherwise remove

# 创建必要的目录
os.makedirs('log', exist_ok=True)
os.makedirs('static', exist_ok=True)
os.makedirs('uploads', exist_ok=True)
os.makedirs('outputs', exist_ok=True)
os.makedirs('outputs/json', exist_ok=True)
os.makedirs('outputs/images', exist_ok=True)
os.makedirs('outputs/audio', exist_ok=True)

# 配置日志系统
log_file_path = os.path.join('log', f"{datetime.now().strftime('%Y-%m-%d')}.log")
logging.basicConfig(
    level=logging.INFO,
    format='[%(asctime)s] %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler(log_file_path, encoding='utf-8'),
        logging.StreamHandler()
    ]
)

app = Flask(__name__, static_folder='static')
CORS(app)

# 配置常量
UPLOAD_FOLDER = 'uploads'
MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_CONTENT_LENGTH

# 导入API蓝图并注册
# 注意：确保 api/__init__.py 中不再导入 api.auth
from api import api_bp
app.register_blueprint(api_bp)

# 导入文件处理函数，用于非API路由
from api.file import download_file, get_image, get_audio

# 主页和标签页路由
@app.route('/')
def home():
    logging.info("访问首页 index.html")
    return send_from_directory('static', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    """提供静态文件服务"""
    logging.info(f"请求静态文件: {filename}")
    # 确保只服务 static 目录下的文件，防止路径遍历
    safe_path = os.path.abspath(os.path.join(app.static_folder, filename))
    if not safe_path.startswith(os.path.abspath(app.static_folder)):
        abort(404)
    # 检查文件是否存在
    if not os.path.isfile(safe_path):
         # 如果是目录或者不存在，尝试返回 index.html (适用于单页应用路由)
         # 或者直接返回 404，取决于应用逻辑
         # 这里我们假设直接返回 404
         abort(404)
    return send_from_directory('static', filename)


# 标签页路由 (这些可以被上面的 serve_static 覆盖，但保留以明确意图)
@app.route('/novel-directory.html')
def novel_directory():
    logging.info("访问小说项目目录页面")
    return send_from_directory('static', 'novel-directory.html')

@app.route('/novel-creation.html')
def novel_creation():
    logging.info("访问小说创作界面")
    return send_from_directory('static', 'novel-creation.html')

@app.route('/sd-config.html')
def sd_config():
    logging.info("访问SD参数配置页面")
    return send_from_directory('static', 'sd-config.html')

@app.route('/f5tts-config.html')
def f5tts_config():
    logging.info("访问F5TTS参数配置页面")
    return send_from_directory('static', 'f5tts-config.html')

@app.route('/bailian-config.html')
def bailian_config():
    logging.info("访问阿里云百炼参数配置页面")
    return send_from_directory('static', 'bailian-config.html')

# 文件访问路由
@app.route('/uploads/<filename>')
def serve_upload_file(filename):
    """文件下载接口"""
    return download_file(filename)

@app.route('/outputs/images/<filename>')
def serve_image(filename):
    """获取生成的图像"""
    return get_image(filename)

@app.route('/outputs/audio/<filename>')
def serve_audio(filename):
    """获取生成的音频"""
    return get_audio(filename)

# 处理 favicon.ico 请求
@app.route('/favicon.ico')
def favicon():
    # 返回 204 No Content，表示没有图标，避免 404 错误
    # 或者可以指向一个实际的图标文件: return send_from_directory(os.path.join(app.root_path, 'static'), 'favicon.ico', mimetype='image/vnd.microsoft.icon')
    return '', 204

# 错误处理
@app.errorhandler(404)
def not_found(error):
    # 如果请求接受 JSON，则返回 JSON 错误
    if request.accept_mimetypes.accept_json and not request.accept_mimetypes.accept_html:
        response = jsonify({"status": "error", "message": "资源不存在"})
        response.status_code = 404
        return response
    # 否则可以返回一个 404 页面 (如果创建了的话)
    # return render_template('404.html'), 404
    # 或者简单的文本错误
    return "404 Not Found", 404


@app.errorhandler(500)
def server_error(error):
    logging.exception("服务器内部错误") # 记录详细错误信息
    # 如果请求接受 JSON，则返回 JSON 错误
    if request.accept_mimetypes.accept_json and not request.accept_mimetypes.accept_html:
        response = jsonify({"status": "error", "message": "服务器内部错误"})
        response.status_code = 500
        return response
    # 否则可以返回一个 500 页面
    # return render_template('500.html'), 500
    # 或者简单的文本错误
    return "500 Internal Server Error", 500

if __name__ == '__main__':
    logging.info("启动 Flask 应用")
    # 生产环境建议使用 waitress 或 gunicorn 替代 Flask 自带服务器
    app.run(debug=True, host='0.0.0.0', port=5000)
