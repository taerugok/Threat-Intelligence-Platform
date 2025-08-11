from app import create_app, db
from app.models.user import User
from app.models.threat_data import ThreatEvent, ThreatIndicator

app = create_app()

with app.app_context():
    # This will drop all tables and recreate them
    db.drop_all()
    db.create_all()
    
    # Create admin user
    admin = User(username='admin', email='admin@example.com')
    admin.set_password('password')
    db.session.add(admin)
    db.session.commit()
    
    print("Database rebuilt successfully!")
    print("Admin user created: admin/password")