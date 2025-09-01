import base64

locations = [
    ("kyiv", "Kyiv - Capital Defense", "Damaged Buildings & Defenses"),
    ("kharkiv", "Kharkiv - Liberation", "Destroyed Infrastructure"),
    ("mariupol", "Mariupol - Siege", "Azovstal Steel Plant Ruins"),
    ("bakhmut", "Bakhmut - Intense Fighting", "Urban Combat Destruction"),
    ("zaporizhzhia", "Zaporizhzhia - Front Lines", "Industrial Damage"),
    ("donetsk", "Donetsk - Occupied", "Separatist Control"),
    ("luhansk", "Luhansk - Russian Control", "Regional Administration"),
    ("kherson", "Kherson - Liberated", "Counteroffensive Success"),
    ("crimea", "Crimea - Naval Base", "Sevastopol Military Port"),
    ("avdiivka", "Avdiivka - Contested", "Ongoing Street Fighting"),
    ("sloviansk", "Sloviansk - Logistics Hub", "Railway Infrastructure"),
    ("melitopol", "Melitopol - Transport Hub", "Occupied Territory"),
    ("izyum", "Izyum - Railway Junction", "Liberation Aftermath"),
    ("vuhledar", "Vuhledar - Mining Town", "Coal Mining Destruction"),
    ("kupyansk", "Kupyansk - Railway Hub", "Liberated Infrastructure"),
    ("severodonetsk", "Severodonetsk - Chemical", "Industrial Complex"),
    ("lysychansk", "Lysychansk - Industrial", "Post-Battle Damage"),
    ("pokrovsk", "Pokrovsk - Logistics", "Supply Center"),
    ("tokmak", "Tokmak - Strategic Town", "Occupied Southern Hub"),
    ("robotyne", "Robotyne - Village", "Southern Front Combat")
]

for filename, title, subtitle in locations:
    svg_content = f"""<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#334"></rect>
    <rect x="0" y="0" width="400" height="100" fill="#222" opacity="0.7"></rect>
    <rect x="50" y="120" width="80" height="60" fill="#555" opacity="0.8"></rect>
    <rect x="150" y="100" width="70" height="80" fill="#444" opacity="0.9"></rect>
    <rect x="250" y="130" width="90" height="50" fill="#666" opacity="0.7"></rect>
    <circle cx="100" cy="200" r="15" fill="#f39c12" opacity="0.6"></circle>
    <circle cx="200" cy="180" r="10" fill="#e74c3c" opacity="0.8"></circle>
    <circle cx="300" cy="220" r="12" fill="#f39c12" opacity="0.7"></circle>
    <text x="200" y="40" fill="white" text-anchor="middle" font-family="Arial" font-size="16" font-weight="bold">{title}</text>
    <text x="200" y="270" fill="#ccc" text-anchor="middle" font-family="Arial" font-size="12">{subtitle}</text>
</svg>"""
    
    encoded = base64.b64encode(svg_content.encode()).decode()
    
    with open(f"{filename}.jpg", "w") as f:
        f.write(f"data:image/svg+xml;base64,{encoded}")

print("All placeholder images created successfully!")