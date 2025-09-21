from flask import Flask, render_template, request, redirect, url_for
from datetime import datetime

app = Flask(__name__, template_folder='templates')

# In-memory storage for the demo
victims = []

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        # Capture the form data
        victim_data = {
            'email': request.form.get('email'),
            'password': request.form.get('password'),
            'ip': request.remote_addr,
            'timestamp': datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }
        victims.append(victim_data)
        print(f"Simulated capture: {victim_data}")  # Prints to console
        return redirect(url_for('mfa'))
    return render_template('login.html')

@app.route('/mfa', methods=['GET', 'POST'])
def mfa():
    if not victims:
        return redirect(url_for('index'))
    
    if request.method == 'POST':
        print(f"Simulated MFA capture: {request.form.get('mfa_code')}")
        return "<h1>Educational Demo Complete</h1><p>This simulation has ended. No data was actually collected.</p>"
    
    return render_template('mfa.html', email=victims[-1]['email'])

if __name__ == '__main__':
    print("Educational Phishing Simulation Running at http://127.0.0.1:5000")
    print("Note: All data stays in memory and is not saved.")
    app.run(debug=True)