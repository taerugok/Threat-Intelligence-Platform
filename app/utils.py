from datetime import datetime, timedelta
import random
import json

def get_threat_types():
    """Return a list of available threat types."""
    return [
        'Malware',
        'Phishing',
        'DDoS',
        'Data Breach',
        'Ransomware'
    ]

def get_threat_hubs():
    """Return threat hub data."""
    return [
        {
            'id': 1,
            'name': 'North America',
            'count': 45,
            'trend': 'up',
            'percentage': 12
        },
        {
            'id': 2,
            'name': 'Europe',
            'count': 32,
            'trend': 'down',
            'percentage': 8
        },
        {
            'id': 3,
            'name': 'Asia Pacific',
            'count': 28,
            'trend': 'up',
            'percentage': 15
        },
        {
            'id': 4,
            'name': 'South America',
            'count': 17,
            'trend': 'stable',
            'percentage': 0
        },
        {
            'id': 5,
            'name': 'Africa',
            'count': 12,
            'trend': 'up',
            'percentage': 20
        }
    ]

def get_synchronized_dashboard_data():
    """Return synchronized data for all dashboard components."""
    # Fixed ticket status counts
    open_tickets = 10
    in_progress_tickets = 3
    closed_tickets = 5
    
    # Fixed threat counts
    threat_counts = {
        'Malware': 23,
        'Phishing': 16,
        'DDoS': 18,
        'Data Breach': 29,
        'Ransomware': 32
    }
    
    # Timeline data
    dates = []
    now = datetime.now()
    for i in range(14, -1, -1):
        date = now - timedelta(days=i)
        dates.append(date.strftime('%b %d'))
    
    # Generate data for open and closed tickets
    # Make sure total open tickets is 10
    open_tickets_daily = []
    total = 0
    for i in range(14):
        value = random.randint(0, 1)
        if total + value <= 9:  # Leave room for the last day
            open_tickets_daily.append(value)
            total += value
        else:
            open_tickets_daily.append(0)
    
    # Add the remaining value to the last day
    open_tickets_daily.append(10 - total)
    
    closed_tickets_daily = []
    for i in range(15):
        closed_tickets_daily.append(random.randint(0, 1))
    
    # Recent events data
    events = []
    event_types = ['Malware Detection', 'Phishing Attempt', 'DDoS Attack', 'Data Breach', 'Ransomware']
    
    for i in range(1, 11):  # Create 10 open tickets
        timestamp = datetime.now() - timedelta(days=random.randint(0, 14), 
                                            hours=random.randint(0, 23), 
                                            minutes=random.randint(0, 59))
        
        events.append({
            'id': i,
            'formatted_id': f'TKT-{str(i).zfill(6)}',
            'event_type': random.choice(event_types),
            'source_ip': f'192.168.{random.randint(1, 254)}.{random.randint(1, 254)}',
            'destination_ip': f'10.0.{random.randint(1, 254)}.{random.randint(1, 254)}',
            'timestamp': timestamp.strftime('%Y-%m-%d %H:%M:%S'),
            'risk_level': random.randint(1, 3),
            'status': 'Open',
            'is_resolved': False
        })
    
    # Return synchronized data
    return {
        'ticket_status': {
            'open': open_tickets,
            'in_progress': in_progress_tickets,
            'closed': closed_tickets
        },
        'threat_counts': threat_counts,
        'timeline_data': {
            'labels': dates,
            'datasets': [
                {
                    'label': 'Open Tickets',
                    'data': open_tickets_daily,
                    'backgroundColor': '#FF6384',
                    'borderColor': '#FF6384',
                    'borderWidth': 2,
                    'tension': 0.4,
                    'fill': False
                },
                {
                    'label': 'Closed Tickets',
                    'data': closed_tickets_daily,
                    'backgroundColor': '#4BC0C0',
                    'borderColor': '#4BC0C0',
                    'borderWidth': 2,
                    'tension': 0.4,
                    'fill': False
                }
            ]
        },
        'events': events
    }