from flask import Flask, render_template, request, jsonify
import random

app = Flask(__name__)

# Data item Roblox
items = [
    {
        "id": 1,
        "name": "10,000 Robux",
        "description": "Premium currency for Roblox games",
        "price": "$99.99",
        "original_price": "$125.00",
        "discount": "20% OFF",
        "image": "robux.png",
        "category": "currency",
        "popular": True
    },
    {
        "id": 2,
        "name": "Game Pass: VIP Access",
        "description": "Unlock exclusive features and perks",
        "price": "$29.99",
        "original_price": "$39.99",
        "discount": "25% OFF",
        "image": "gamepass.png",
        "category": "gamepass",
        "popular": True
    },
    {
        "id": 3,
        "name": "Limited Edition Hat",
        "description": "Rare cosmetic item for your avatar",
        "price": "$49.99",
        "original_price": "$69.99",
        "discount": "30% OFF",
        "image": "limited.png",
        "category": "cosmetic",
        "popular": False
    },
    {
        "id": 4,
        "name": "Avatar Bundle Pro",
        "description": "Complete avatar customization pack",
        "price": "$19.99",
        "original_price": "$29.99",
        "discount": "33% OFF",
        "image": "avatar.png",
        "category": "bundle",
        "popular": True
    },
    {
        "id": 5,
        "name": "5,000 Robux",
        "description": "Medium currency pack",
        "price": "$49.99",
        "original_price": "$62.50",
        "discount": "20% OFF",
        "image": "robux.png",
        "category": "currency",
        "popular": False
    },
    {
        "id": 6,
        "name": "Developer Tools",
        "description": "Advanced tools for Roblox studio",
        "price": "$79.99",
        "original_price": "$99.99",
        "discount": "20% OFF",
        "image": "gamepass.png",
        "category": "developer",
        "popular": False
    }
]

# Data anggota kelompok
team_members = [
    {
        "name": "Sholahuddin Zanky",
        "nim": "2311102201",
        "role": "Backend Developer",
        "avatar": "👨‍💻"
    },
    {
        "name": "Muhammad Ilham Salam",
        "nim": "2311102202",
        "role": "Frontend Developer",
        "avatar": "🎨"
    },
    {
        "name": "Muhammad Ihab Aufa Rafi",
        "nim": "2311102226",
        "role": "Full Stack Developer",
        "avatar": "⚡"
    }
]

@app.route('/')
def index():
    return render_template('index.html', items=items, team_members=team_members)

@app.route('/purchase', methods=['POST'])
def purchase():
    data = request.json
    item_id = data.get('item_id')
    
    # Simulasi proses pembelian
    item = next((item for item in items if item['id'] == item_id), None)
    
    if item:
        # Generate random transaction ID
        transaction_id = f"TXN{random.randint(100000, 999999)}"
        
        return jsonify({
            "success": True,
            "message": f"Purchase successful! You bought {item['name']}",
            "transaction_id": transaction_id,
            "item": item['name'],
            "price": item['price']
        })
    
    return jsonify({"success": False, "message": "Item not found"}), 404

@app.route('/cart/add', methods=['POST'])
def add_to_cart():
    data = request.json
    item_id = data.get('item_id')
    
    item = next((item for item in items if item['id'] == item_id), None)
    
    if item:
        return jsonify({
            "success": True,
            "message": f"{item['name']} added to cart!",
            "item_name": item['name']
        })
    
    return jsonify({"success": False, "message": "Item not found"}), 404

if __name__ == '__main__':
    app.run(debug=True, port=5000)