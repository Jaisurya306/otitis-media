import tensorflow as tf
import cv2
import numpy as np
import time

print("Loading model...")
model = tf.keras.models.load_model("otitis_model.h5")
print("Model Loaded!")

def predict(image_path):
    img = cv2.imread(image_path)
    img = cv2.resize(img,(128,128))
    img = img/255.0
    img = np.reshape(img,[1,128,128,3])

    start = time.time()
    result = model.predict(img)
    end = time.time()

    print("Prediction Time:", round(end-start,2),"seconds")

    if result[0][0] > 0.5:
        print("Otitis Media Detected")
    else:
        print("Normal Ear")

predict("test.jpg")