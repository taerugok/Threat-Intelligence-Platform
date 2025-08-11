from app import create_app, db
from app.models.user import User

app = create_app()
with app.app_context():
    # Create a test user
    user = User(username='admin', email='admin@example.com')
    user.set_password('password')
    db.session.add(user)
    db.session.commit()
    print("Admin user created successfully!")