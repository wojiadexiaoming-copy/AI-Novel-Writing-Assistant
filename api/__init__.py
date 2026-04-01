"""
API 模块集合，用于组织和管理所有API接口
"""
from flask import Blueprint

# 创建API蓝图
api_bp = Blueprint('api', __name__, url_prefix='/api')

# 导入各API模块
from api import projects, chapters, ai, sd, tts, bailian, file

# 在这里注册蓝图路由
# 各模块中定义的路由会自动注册到蓝图上
