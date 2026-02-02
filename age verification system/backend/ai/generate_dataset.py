import cv2
import numpy as np
import os
import shutil

base_path = "dataset/train"

# Remove if wrongly created as file
for folder in ["under_18", "above_18"]:
    path = os.path.join(base_path, folder)
    if os.path.isfile(path):
        os.remove(path)

# Create directories safely
os.makedirs(os.path.join(base_path, "under_18"), exist_ok=True)
os.makedirs(os.path.join(base_path, "above_18"), exist_ok=True)

def create_face_like_image():
    img = np.zeros((64,64,3), dtype=np.uint8)
    cv2.circle(img, (32,32), 25, (255,255,255), -1)
    cv2.circle(img, (22,25), 3, (0,0,0), -1)
    cv2.circle(img, (42,25), 3, (0,0,0), -1)
    cv2.ellipse(img, (32,40), (10,5), 0, 0, 180, (0,0,0), 2)
    return img

for i in range(10):
    cv2.imwrite(f"{base_path}/under_18/u{i}.jpg", create_face_like_image())
    cv2.imwrite(f"{base_path}/above_18/a{i}.jpg", create_face_like_image())

print("Tiny dataset generated successfully")

