from datetime import datetime
from app import db

class ThreatIndicator(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    indicator_type = db.Column(db.String(50), nullable=False)
    value = db.Column(db.String(255), nullable=False, unique=True)
    threat_type = db.Column(db.String(100))
    confidence_score = db.Column(db.Float)
    source = db.Column(db.String(100))
    first_seen = db.Column(db.DateTime, default=datetime.utcnow)
    last_seen = db.Column(db.DateTime, default=datetime.utcnow)
    is_active = db.Column(db.Boolean, default=True)
    
    def __repr__(self):
        return f"<ThreatIndicator {self.indicator_type}:{self.value}>"

class ThreatEvent(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    event_type = db.Column(db.String(100), nullable=False)
    source_ip = db.Column(db.String(50))
    destination_ip = db.Column(db.String(50))
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    severity = db.Column(db.Integer)  # 1=High, 2=Medium, 3=Low
    description = db.Column(db.Text)
    is_resolved = db.Column(db.Boolean, default=False)
    related_indicators = db.relationship('ThreatIndicator', secondary='event_indicator_association')
    
    # These fields must be properly defined
    risk_level = db.Column(db.Integer)  # 1=High, 2=Medium, 3=Low
    urgency = db.Column(db.Integer)  # 1=High, 2=Medium, 3=Low
    assigned_to = db.Column(db.String(100))
    category = db.Column(db.String(100))
    status = db.Column(db.String(50), default="Open")  # Open, In Progress, Closed
    priority = db.Column(db.Integer)  # 1=High, 2=Medium, 3=Low
    resolution_notes = db.Column(db.Text)
    active = db.Column(db.Boolean, default=True)
    
    def __repr__(self):
        return f"<ThreatEvent {self.id}:{self.event_type}>"
    
    def formatted_id(self):
        """Return the ID formatted as a 3-digit string"""
        return f"{self.id:03d}"

# Association table for many-to-many relationship
event_indicator_association = db.Table('event_indicator_association',
    db.Column('event_id', db.Integer, db.ForeignKey('threat_event.id')),
    db.Column('indicator_id', db.Integer, db.ForeignKey('threat_indicator.id'))
)