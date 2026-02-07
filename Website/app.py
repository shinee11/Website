from flask import Flask, render_template, request, jsonify
import os

app = Flask(__name__, template_folder='templates', static_folder='static')
app.config['SECRET_KEY'] = 'your-secret-key-here'


@app.route('/')
def home():
    return render_template('index.html')


@app.route('/api/submit', methods=['POST'])
def submit():
    """Handle form submission"""
    data = request.get_json()
    
    # Basic validation
    if not all(key in data for key in ['lastname', 'firstname', 'email', 'phone']):
        return jsonify({'error': 'Missing required fields'}), 400
    
    # Here you can save to database or file
    return jsonify({'success': True, 'message': 'Registration successful!'}), 200


if __name__ == '__main__':
    app.run(debug=True, host='127.0.0.1', port=5000)
