# Dog vs Cat Image Classification

A simple end-to-end deep learning project that classifies images of dogs and cats using a custom CNN built with PyTorch, served via a Flask API, and consumed by a React frontend.

This project is intended as a **learning and showcase project**, demonstrating the full workflow from model training to deployment.

---

## Features
- Custom CNN trained from scratch using PyTorch
- Image preprocessing with `torchvision.transforms.v2`
- REST API built using Flask
- Frontend built with React (drag & drop image upload)
- Real-time prediction with confidence score

---

## Tech Stack
- **Model**: PyTorch
- **Backend**: Flask, Flask-CORS
- **Frontend**: React (Vite)
- **Image Processing**: OpenCV
- **Language**: Python, JavaScript

---

## Model Performance
- Training Accuracy: ~96%
- Validation Accuracy (on a separate unseen dataset): ~74%

> Note: The gap between training and validation accuracy highlights overfitting and is acknowledged as a learning outcome of this project.

---

## Project Structure
Dog-Vs-Cat/
│
├── model.py # CNN architecture
├── train.ipynb # Model training notebook
├── app.py # Flask API for inference
├── frontend/ # React frontend
└── README.md


---

## How It Works
1. User uploads an image through the React UI
2. Image is sent to Flask backend via API
3. The trained PyTorch model performs inference
4. Prediction (Dog/Cat) with confidence is returned and displayed

---

## Disclaimer
This project is built for **learning and demonstration purposes** and is not production-ready. Future improvements may include better generalization using data augmentation and transfer learning.

---

## Author
Gowtham
