import pandas as pd
import random
from faker import Faker

fake = Faker()

# 8 complaint categories mapped to departments
categories = {
    'garbage': [
        'Garbage not collected', 'Trash overflow', 'Waste dumping', 'Refuse pile',
        'Litter', 'Bin overflow', 'Illegal dumping', 'Waste management issue'
    ],
    'water': [
        'Pipe leak', 'Water supply cut', 'Low water pressure', 'Sewage overflow',
        'Water contamination', 'Broken water main', 'No water supply', 'Drain blocked'
    ],
    'electricity': [
        'Power outage', 'Street light not working', 'Voltage fluctuation', 'Transformer issue',
        'Electric wire hanging', 'No electricity', 'Frequent power cuts', 'Electric pole damaged'
    ],
    'roads': [
        'Pothole', 'Road damage', 'Broken pavement', 'Street erosion',
        'Road flooding', 'Missing road sign', 'Speed bump broken', 'Road construction delay'
    ],
    'sanitation': [
        'Open sewage', 'Drain overflow', 'Blocked drain', 'Dirty public toilet',
        'Sewage smell', 'Hygiene issue', 'Sanitation failure', 'Unhygienic area'
    ],
    'parks': [
        'Park bench broken', 'Playground unsafe', 'Park lights out', 'Trees need trimming',
        'Park flooded', 'Garden maintenance', 'Broken swing', 'Vandalism in park'
    ],
    'traffic': [
        'Traffic signal broken', 'Traffic congestion', 'No traffic warden', 'Intersection dangerous',
        'Speeding vehicles', 'Wrong parking', 'Road blocked', 'Roundabout damaged'
    ],
    'building': [
        'Illegal construction', 'Building permit violation', 'Unauthorized structure', 'Encroachment',
        'Unsafe building', 'Wall collapse risk', 'Noise from construction', 'Zoning violation'
    ],
    'health': [
        'Hospital overcrowding', 'Medical negligence', 'Pharmacy expired drugs', 'No ambulance available',
        'Clinic hygiene issue', 'Doctor not present', 'Emergency ward delay', 'Health center closed'
    ],
    'environment': [
        'Air pollution', 'Noise pollution', 'Tree cutting', 'Industrial waste dumping',
        'Water body pollution', 'Smoke from factory', 'Dust from construction', 'Smog issue'
    ]
}

templates = {
    'garbage': [
        "{issue} at {addr} for {days} days. Causing foul smell and health hazard.",
        "{issue} near {street}. Residents complaining about {smell}.",
        "Urgent: {issue} in {city}. Children are at risk due to {reason}.",
        "{issue} problem on {street}. Need immediate action.",
    ],
    'water': [
        "{issue} on {street}. Water wastage and no supply in {city}.",
        "{issue} reported near {addr}. Affecting {num} households.",
        "Residents of {city} facing {issue} for {days} days.",
        "{issue} situation worsening in {area}. Please respond urgently.",
    ],
    'electricity': [
        "{issue} near {street}. Dangerous for pedestrians at night in {city}.",
        "{issue} for {days} days. Affecting homes and businesses on {street}.",
        "{issue} reported in {area}. Multiple households without power.",
        "Critical {issue} at {addr}. Safety hazard needs immediate attention.",
    ],
    'roads': [
        "Large {issue} on {street} causing vehicle damage and traffic in {city}.",
        "{issue} at intersection of {street} and {street2}. Very dangerous.",
        "{issue} on main {street} for {days} days. No action taken.",
        "Dangerous {issue} near {addr}. Motorcycles and cars at risk.",
    ],
    'sanitation': [
        "{issue} in {area}. Overflowing and spreading disease.",
        "{issue} problem near {addr}. Residents cannot walk on foot path.",
        "{issue} near {street} causing bad smell in {city}.",
        "Urgent {issue} in {city}. Public health at serious risk.",
    ],
    'parks': [
        "{issue} in {area} park. Children cannot play safely.",
        "{issue} at {street} park. Needs immediate repair.",
        "{issue} causing safety concern for families in {city}.",
        "{issue} reported at local park on {street}.",
    ],
    'traffic': [
        "{issue} at {street} intersection. Causing daily jams in {city}.",
        "{issue} at {street} and {street2}. Accidents occurring frequently.",
        "No traffic management due to {issue} near {addr}.",
        "{issue} causing major congestion in {area} for {days} days.",
    ],
    'building': [
        "{issue} near {addr}. Authorities not taking action.",
        "{issue} on {street} violating local regulations in {city}.",
        "{issue} complaint for building on {street} in {city}.",
        "Urgent {issue} near {area}. Structural risk to neighbours.",
    ],
    'health': [
        "{issue} in {city} hospital. Patients are suffering due to {reason}.",
        "Serious {issue} reported at {addr}. {num} people affected.",
        "{issue} at emergency ward near {street}. Urgent intervention needed.",
        "Complaint regarding {issue} in {area}. Facility is in bad condition.",
    ],
    'environment': [
        "Major {issue} near {street}. Causing {smell} and respiratory issues.",
        "{issue} in {area} for {days} days. Harmful for local residents.",
        "Factory causing {issue} near {addr}. Violating green laws.",
        "Critical {issue} reported in {city}. Ecosystem at risk.",
    ]
}

issues_map = {
    'garbage': ['garbage pile', 'trash not collected', 'waste overflow', 'illegal dumping'],
    'water': ['pipe leak', 'water shortage', 'contaminated water', 'water cut'],
    'electricity': ['power outage', 'street light failure', 'electric wire hazard', 'voltage fluctuation'],
    'roads': ['pothole', 'road damage', 'broken pavement', 'flooded road'],
    'sanitation': ['sewage overflow', 'blocked drain', 'open drain', 'sanitation failure'],
    'parks': ['broken bench', 'unsafe playground', 'park neglect', 'vandalism'],
    'traffic': ['signal failure', 'traffic congestion', 'no traffic control', 'dangerous intersection'],
    'building': ['illegal construction', 'unauthorized structure', 'encroachment', 'zoning violation'],
    'health': ['hospital overcrowding', 'medical negligence', 'doctor absence', 'emergency delay'],
    'environment': ['air pollution', 'industrial dumping', 'smoke hazard', 'noise pollution']
}

def generate_complaint(category):
    template = random.choice(templates[category])
    issue = random.choice(issues_map[category])
    street = fake.street_name()
    street2 = fake.street_name()
    city = fake.city()
    addr = fake.street_address()
    area = random.choice(['Sector G-8', 'F-10', 'Blue Area', 'Johar Town', 'Clifton', 'DHA', 'Model Town', 'Gulberg'])
    days = random.randint(1, 14)
    num = random.randint(10, 200)
    smell = random.choice(['foul smell', 'bad odour', 'health hazard'])
    reason = random.choice(['flies', 'mosquitoes', 'disease spread', 'contamination'])
    return template.format(
        issue=issue, street=street, street2=street2, city=city,
        addr=addr, area=area, days=days, num=num, smell=smell, reason=reason
    )

# Generate 10,000 stratified samples (1250 per category)
data = []
per_category = 10000 // len(categories)
for cat in categories:
    for _ in range(per_category):
        text = generate_complaint(cat)
        data.append({'text': text, 'category': cat})

# Shuffle
random.shuffle(data)

df = pd.DataFrame(data)
df.to_csv('data/complaints.csv', index=False)
print(f"Generated data/complaints.csv with {len(df)} samples ({per_category} per category).")
print(f"Category distribution:\n{df['category'].value_counts()}")