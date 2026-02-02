import os
import sys

# Suppress logs
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'
os.environ['TF_ENABLE_ONEDNN_OPTS'] = '0'

import cv2
import numpy as np
import tensorflow as tf

def predict_age(image_path):
    try:
        model_path = os.path.join(os.path.dirname(__file__), 'age_model.h5')
        model = tf.keras.models.load_model(model_path, compile=False)
        
        img = cv2.imread(image_path)
        if img is None: sys.exit(1)

        # CHANGE: Update (150, 150) to the size used in train.py (e.g., 64, 64)
        # The error suggests your model does NOT want 150x150
        img = cv2.resize(img, (64, 64)) 
        img = img / 255.0
        img = np.expand_dims(img, axis=0)

        prediction = model.predict(img, verbose=0)
        val = prediction[0][0] if len(prediction.shape) > 1 else prediction[0]
        
        print(20 if val > 0.5 else 15)
            
    except Exception as e:
        sys.stderr.write(str(e))
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) > 1:
        predict_age(sys.argv[1])