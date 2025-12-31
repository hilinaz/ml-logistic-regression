This project is a web application that predicts the species of an Iris flower (Setosa, Versicolor, or Virginica) using a trained Logistic Regression model. The application includes a frontend for user input, a FastAPI backend for predictions, and uses scikit-learn for model training and preprocessing.

Features
Predict Iris species from sepal length, sepal width, petal length, and petal width.
Uses Logistic Regression trained on the Iris dataset.
Scales input features using StandardScaler for accurate 

predictions.
Returns predicted species name in JSON format.
CORS enabled for frontend integration.

Dataset
Dataset: Iris Flower Dataset
Source: https://raw.githubusercontent.com/jbrownlee/Datasets/master/iris.csv
Number of samples: 150
Features used:
sepal_length (cm)
sepal_width (cm)
petal_length (cm)
petal_width (cm)

Target: species (Setosa, Versicolor, Virginica)