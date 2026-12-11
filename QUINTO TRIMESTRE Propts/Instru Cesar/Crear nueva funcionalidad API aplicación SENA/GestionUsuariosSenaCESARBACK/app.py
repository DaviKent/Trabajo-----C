
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from database import db
from flask_jwt_extended import JWTManager
import os
from models import personaModel, usuarioModel

load_dotenv()

api = Flask(__name__)

api.config['UPLOAD_FOLDER'] = './static/fotos/'

CORS(api)

api.config['SQLALCHEMY_DATABASE_URI'] = os.getenv("DATABASE_URL").replace("postgresql://", "postgresql+psycopg2://")
api.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

api.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY')

db.init_app(api)

jwt = JWTManager(api)

from routers.usuarioRouter import *

if __name__ == '__main__':
    with api.app_context():
        db.create_all()

    api.run(port=5000, host="0.0.0.0", debug=True)
