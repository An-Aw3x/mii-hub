# Mii Hub

A full-stack application with a React (+ Vite) frontend and a Python (+ Flask) backend.
This is a fun project about my Mii characters. Website is barebones at first but I hope to create a fully polished site at the end.

## Requirements

To run this application on another device, you need to have:
- **Node.js**: (Version 16+ recommended)
- **Python**: (Version 3.8+ recommended)
- **Git**

## Setup Instructions

Clone the repository to your new device:

```sh
git clone https://github.com/An-Aw3x/mii-hub
cd mii-hub
```

### 1. Backend Setup (Flask)

Open a terminal and set up the Python environment:

```sh
# Navigate into the backend directory
cd backend

# Create a virtual environment
python -m venv venv

# Activate it (Mac/Linux)
source venv/bin/activate
# Activate it (Windows)
# venv\Scripts\activate

# Install requirements
pip install -r requirements.txt

# Run the Flask app
python app.py
```

### 2. Frontend Setup (React/Vite)

Open a new terminal and set up the frontend workspace:

```sh
# Navigate into the frontend directory
cd frontend

# Install necessary libraries/dependencies
npm install

# Start the frontend dev server
npm run dev
```

Visit the provided localhost link in your browser (usually `http://localhost:5173`)!