from flask import Flask,jsonify,request
from flask_cors import cross_origin,CORS
import cv2 as cv
import torch
from torchvision.transforms import v2
import numpy as np
from model import MyModel


app = Flask(__name__)
CORS(app,supports_credentials=True, resources={r"/*": {"origins": "http://localhost:5173/"}})
model = MyModel()

model.load_state_dict(torch.load("dog_vs_cat_final_updated_weights.pth", map_location="cpu"))
model.eval()
dataset_length = 25000
class_to_inx = {
    "Cat" : 0,
    "Dog" : 1
}

inx_to_class = {v:k for k,v in class_to_inx.items()}

transformer = v2.Compose([
    v2.ToImage(),
    v2.Resize((128,128)),
    v2.ToDtype(torch.float32,scale=True),
    v2.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])


@app.route("/predict",methods=['POST'])
@cross_origin(origin='http://localhost:5173/',supports_credentials=True)
def predict():
    img_file = request.files["image"]
    file_bytes = np.frombuffer(img_file.read(),np.uint8)
    img = cv.imdecode(file_bytes,cv.IMREAD_COLOR)
    img = cv.cvtColor(img,cv.COLOR_BGR2RGB)
    img = transformer(img)
    img = img.unsqueeze(0)
    with torch.no_grad():
        logits = model(img)
        probs = torch.softmax(logits,dim=1)
        confidence,pred = torch.max(probs,dim=1)
        pred = pred.item()
        confidence = confidence.item()
    
    return jsonify({
        "prediction" : inx_to_class[pred],
        "confidence" : confidence
    })

    

if __name__ == "__main__":
    app.run(debug=True)