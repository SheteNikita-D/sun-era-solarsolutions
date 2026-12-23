# Bus Crowdness Predictive System

A machine-learning project that analyses bus passenger data and predicts
the crowd level of a bus using details such as route, day, season, and
previous passenger count.

## Project Overview

## Project Status

<badge>In Progress</badge>

This project is currently under development. The data preparation, exploratory data analysis, and machine-learning workflow are being built and tested step by step. Some components, such as the final prediction interface and deployment, may still be in progress or planned.

Features and documentation will be updated as development continues.


The **Bus Crowdness Predictive System** aims to help understand and
predict bus crowd levels so that bus services can be planned more
effectively.

The system uses historical passenger information to classify crowd
levels into:

-   **Low**
-   **Medium**
-   **High**

The project also includes Exploratory Data Analysis (EDA), model
evaluation, and clustering to discover patterns in passenger data.

## Objectives

-   Analyse passenger data across different routes, days, and seasons.
-   Understand passenger trends using tables and visualisations.
-   Predict the crowd level using machine-learning classification
    models.
-   Compare models using standard evaluation metrics.
-   Explore passenger patterns using clustering.
-   Use the trained model in a prediction interface.

## Dataset

The project uses a CSV dataset named `Passenger.csv`.

The fields used in the current workflow include:

  Column                  Description
  ----------------------- --------------------------------------
  `Route`                 Bus route
  `Day`                   Day of the week
  `Season`                Season
  `Previous_Passengers`   Previous passenger count
  `Total_Passengers`      Recorded total passenger count
  `Crowd_Level`           Crowd category: Low, Medium, or High

Make sure the dataset contains the columns required by the Python
scripts. The target column for classification is `Crowd_Level`.

## Project Workflow

1.  **Data collection** -- load passenger records from `Passenger.csv`.
2.  **Preprocessing** -- prepare the input features and target, and
    split the data into training and testing sets.
3.  **Exploratory Data Analysis (EDA)** -- inspect the dataset and
    visualise passenger patterns.
4.  **Model training** -- train and compare classification algorithms.
5.  **Clustering** -- explore groups and patterns in passenger
    behaviour.
6.  **Prediction** -- use a saved model to predict the crowd level for
    new input.
7.  **User interface** -- provide a way for users to enter journey
    details and view a prediction.

## Machine-Learning Models

The current model-training workflow compares:

-   **Logistic Regression** -- a linear classification algorithm.
-   **Decision Tree** -- a tree-based classification algorithm.
-   **Random Forest** -- an ensemble of decision trees.

Categorical input columns such as `Route`, `Day`, and `Season` are
converted into numeric features using `OneHotEncoder`. The trained
models and preprocessing object are saved as `.pkl` files for later use.

## Evaluation Metrics

The models are evaluated using:

-   **Accuracy** -- overall proportion of correct predictions.
-   **Precision** -- how often predictions for a class are correct.
-   **Recall** -- how many actual records of a class are identified.
-   **F1-score** -- combined measure of precision and recall.

The project uses weighted averaging for multiclass precision, recall,
and F1-score.

## Exploratory Data Analysis

The EDA examines:

-   Dataset size and shape.
-   Missing values and duplicate records.
-   Passenger totals by route.
-   Average passengers by day.
-   Average passengers by season.
-   Distribution of Low, Medium, and High crowd levels.

The current simplified EDA also creates four graphs:

1.  Passengers by route.
2.  Average passengers by day.
3.  Crowd-level distribution.
4.  Previous passengers versus total passengers.

## Technologies Used

-   Python
-   Pandas
-   Matplotlib
-   Scikit-learn
-   Joblib

A user interface or web framework can be documented here once the final
interface technology has been selected.

## Project Structure

The project may be organised as follows. Keep the filenames aligned with
the files in your actual working folder.

``` text
Bus-Crowdness-Predictive-System/
│
├── Passenger.csv
├── preprocessing.py
├── EDA.py
├── models.py
├── prediction.py
├── clustering.py
├── app.py
├── preprocessor.pkl
├── Logistic_Regression.pkl
├── Decision_Tree.pkl
├── Random_Forest.pkl
└── README.md
```

Some files shown above may be created in later development stages. The
`.pkl` files are generated when the model-training script is run
successfully.

## Setup and Installation

### 1. Clone or download the project

If the project is hosted on GitHub:

``` bash
git clone <your-repository-url>
cd Bus-Crowdness-Predictive-System
```

Alternatively, download the project and open its folder in VS Code.

### 2. Create a virtual environment (recommended)

``` bash
python -m venv venv
```

Activate it on Windows PowerShell:

``` powershell
.\venv\Scripts\Activate.ps1
```

### 3. Install dependencies

``` bash
pip install pandas matplotlib scikit-learn joblib
```

If the project has a `requirements.txt` file, use:

``` bash
pip install -r requirements.txt
```

### 4. Add the dataset

Place `Passenger.csv` in the project folder, or update the dataset path
in the relevant Python script.

## Running the Project

Run the scripts in the order required by your implementation:

``` bash
python preprocessing.py
python EDA.py
python models.py
```

Run the clustering, prediction, or interface scripts after those files
have been implemented and configured:

``` bash
python clustering.py
python prediction.py
python app.py
```

The last three commands are examples of the intended workflow; use the
actual filenames in your project. The model-training script should
generate the saved model and preprocessor files if it completes
successfully.

## Important Notes

-   Use the same feature columns and preprocessing steps during training
    and prediction.
-   Do not use `Total_Passengers` as an input feature if it would reveal
    information that is not available at the time a prediction is made.
-   Keep `Crowd_Level` as the target column for the classification task.
-   Ensure that every required column exists in `Passenger.csv`.
-   Model performance depends on the quality, size, and
    representativeness of the dataset.
-   This project is an academic/predictive prototype; predictions should
    not be treated as guaranteed real-time passenger counts.

## Development Status and Future Enhancements

The system is not yet presented as a completed or production-ready application. The remaining work includes completing and testing the planned components, validating model performance, and preparing the application for deployment.

Planned enhancements include:
- Build and complete a user-friendly prediction interface.
- Display crowd predictions with clear Low, Medium, and High labels.
- Add route- and time-based visual summaries.
- Improve the dataset with more real-world passenger records.
- Tune model parameters and compare results on unseen data.
- Deploy the application so it can be accessed online.

## Future Enhancements

-   Build a user-friendly prediction interface.
-   Display crowd predictions with clear Low, Medium, and High labels.
-   Add route- and time-based visual summaries.
-   Improve the dataset with more real-world passenger records.
-   Tune model parameters and compare results on unseen data.
-   Deploy the application so it can be accessed online.

## Contributors

Add the names of the project team members here.

## License

Add a license if you intend to publish or distribute this project. If no
license is specified, all rights remain with the project owner.
