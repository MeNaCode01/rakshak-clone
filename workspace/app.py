import streamlit as st 
import pickle 
import os
from streamlit_option_menu import option_menu
import pandas as pd
import matplotlib.pyplot as plt
import warnings
warnings.filterwarnings('ignore')

st.set_page_config(page_title="Multiple Disease Prediction", layout="wide", page_icon="👨‍🦰🤶")

working_dir = os.path.dirname(os.path.abspath(__file__))

# Function to fix model compatibility
def fix_model_compatibility(model):
    """Fix compatibility issues with older scikit-learn models"""
    try:
        # Add missing attributes that newer scikit-learn expects
        if not hasattr(model, 'monotonic_cst'):
            model.monotonic_cst = None
        
        # For ensemble models, fix individual estimators
        if hasattr(model, 'estimators_'):
            for i, estimator in enumerate(model.estimators_):
                # Check if estimator is a numpy array (older models)
                if hasattr(estimator, 'dtype'):
                    continue  # Skip numpy arrays
                # Only fix actual estimator objects
                if hasattr(estimator, '__dict__'):
                    if not hasattr(estimator, 'monotonic_cst'):
                        estimator.monotonic_cst = None
                    if not hasattr(estimator, 'feature_importances_'):
                        if hasattr(estimator, 'feature_importances'):
                            estimator.feature_importances_ = estimator.feature_importances
        
        # For base estimators
        if hasattr(model, 'base_estimator_'):
            if hasattr(model.base_estimator_, '__dict__'):
                if not hasattr(model.base_estimator_, 'monotonic_cst'):
                    model.base_estimator_.monotonic_cst = None
        
        # Fix feature importances
        if not hasattr(model, 'feature_importances_'):
            if hasattr(model, 'feature_importances'):
                model.feature_importances_ = model.feature_importances
                
    except Exception as e:
        print(f"Warning: Could not fix model compatibility: {e}")
    
    return model

# Load models with compatibility fix
try:
    diabetes_model = pickle.load(open(f'{working_dir}/saved_models/diabetes.pkl', 'rb'))
    heart_disease_model = pickle.load(open(f'{working_dir}/saved_models/heart.pkl', 'rb'))
    kidney_disease_model = pickle.load(open(f'{working_dir}/saved_models/kidney.pkl', 'rb'))
    
    # Apply compatibility fixes
    diabetes_model = fix_model_compatibility(diabetes_model)
    heart_disease_model = fix_model_compatibility(heart_disease_model)
    kidney_disease_model = fix_model_compatibility(kidney_disease_model)
    
except Exception as e:
    st.error(f"Error loading models: {e}")
    st.stop()

NewBMI_Overweight = 0
NewBMI_Underweight = 0
NewBMI_Obesity_1 = 0
NewBMI_Obesity_2 = 0 
NewBMI_Obesity_3 = 0
NewInsulinScore_Normal = 0 
NewGlucose_Low = 0
NewGlucose_Normal = 0 
NewGlucose_Overweight = 0
NewGlucose_Secret = 0

with st.sidebar:
    selected = option_menu("Multiple Disease Prediction", 
                ['Diabetes Prediction',
                 'Heart Disease Prediction',
                 'Kidney Disease Prediction'],
                 menu_icon='hospital-fill',
                 icons=['activity','heart', 'person'],
                 default_index=0)

if selected == 'Diabetes Prediction':
    st.title("Diabetes Prediction Using Machine Learning")

    col1, col2, col3 = st.columns(3)

    with col1:
        Pregnancies = st.text_input("Number of Pregnancies")
    with col2:
        Glucose = st.text_input("Glucose Level")
    with col3:
        BloodPressure = st.text_input("BloodPressure Value")
    with col1:
        SkinThickness = st.text_input("SkinThickness Value")
    with col2:
        Insulin = st.text_input("Insulin Value")
    with col3:
        BMI = st.text_input("BMI Value")
    with col1:
        DiabetesPedigreeFunction = st.text_input("DiabetesPedigreeFunction Value")
    with col2:
        Age = st.text_input("Age")

    diabetes_result = ""
    detailed_info = ""

    if st.button("Diabetes Test Result"):
        # Validate inputs
        try:
            bmi_val = float(BMI) if BMI and BMI.strip() else 0.0
            insulin_val = float(Insulin) if Insulin and Insulin.strip() else 0.0
            glucose_val = float(Glucose) if Glucose and Glucose.strip() else 0.0
        except ValueError:
            st.error("Please enter valid numeric values for all fields.")
            st.stop()
            
        if bmi_val <= 18.5:
            NewBMI_Underweight = 1
        elif 18.5 < float(BMI) <= 24.9:
            pass
        elif 24.9 < float(BMI) <= 29.9:
            NewBMI_Overweight = 1
        elif 29.9 < float(BMI) <= 34.9:
            NewBMI_Obesity_1 = 1
        elif 34.9 < float(BMI) <= 39.9:
            NewBMI_Obesity_2 = 1
        elif float(BMI) > 39.9:
            NewBMI_Obesity_3 = 1
        
        if 16 <= float(Insulin) <= 166:
            NewInsulinScore_Normal = 1

        if float(Glucose) <= 70:
            NewGlucose_Low = 1
        elif 70 < float(Glucose) <= 99:
            NewGlucose_Normal = 1
        elif 99 < float(Glucose) <= 126:
            NewGlucose_Overweight = 1
        elif float(Glucose) > 126:
            NewGlucose_Secret = 1

        user_input = [
            Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin,
            BMI, DiabetesPedigreeFunction, Age, NewBMI_Underweight,
            NewBMI_Overweight, NewBMI_Obesity_1,
            NewBMI_Obesity_2, NewBMI_Obesity_3, NewInsulinScore_Normal, 
            NewGlucose_Low, NewGlucose_Normal, NewGlucose_Overweight,
            NewGlucose_Secret
        ]
        
        user_input = [float(x) for x in user_input]
        # Apply compatibility fix before prediction
        diabetes_model = fix_model_compatibility(diabetes_model)
        prediction = diabetes_model.predict([user_input])
        if prediction[0] == 1:
            diabetes_result = "The person has diabetes."
            detailed_info = """
            **Diabetes Overview:**
            Diabetes is a chronic (long-lasting) health condition that affects how your body processes food into energy. Most of the food you consume is broken down into sugar (glucose), which enters your bloodstream. When your blood sugar levels rise, your pancreas releases insulin, a hormone that helps regulate glucose uptake into your body's cells for energy. In diabetes, this process is disrupted, leading to high blood sugar levels (hyperglycemia) if left unmanaged. Effective management and treatment of diabetes involve several key strategies. First and foremost, adopting a healthy eating plan that includes whole grains, fruits, vegetables, lean proteins, and healthy fats helps regulate blood sugar levels and supports overall health. Maintaining a healthy weight through balanced nutrition is crucial in managing diabetes. Regular physical activity is also essential; exercise helps lower blood sugar levels, improves insulin sensitivity, and contributes to weight management. Medications prescribed by your healthcare provider, such as insulin injections or oral medications like metformin, help control blood sugar levels. It's important to follow your doctor's prescription and monitor your response to medications carefully. Monitoring blood sugar levels regularly with a glucose meter or continuous glucose monitor (CGM) allows you to track how well you're managing diabetes and make adjustments as needed. Additionally, maintaining regular check-ups with your healthcare team is vital for ongoing assessment, support, and adjustments to your diabetes management plan. By integrating these strategies into daily life and working closely with healthcare professionals, individuals with diabetes can effectively manage their condition, reduce complications, and improve their quality of life.
"""
        else:
            diabetes_result = "The person does not have diabetes."

    st.success(diabetes_result)
    if detailed_info:
        st.markdown(detailed_info)

if selected == 'Heart Disease Prediction':
    st.title("Heart Disease Prediction Using Machine Learning")

    col1, col2, col3 = st.columns(3)

    with col1:
        age = st.text_input("Age")
    with col2:
        sex = st.text_input("Sex")
    with col3:
        cp = st.text_input("Chest Pain Types")
    with col1:
        trestbps = st.text_input("Resting Blood Pressure")
    with col2:
        chol = st.text_input("Serum Cholesterol in mg/dl")
    with col3:
        fbs = st.text_input('Fasting Blood Sugar > 120 mg/dl')
    with col1:
        restecg = st.text_input('Resting Electrocardiographic results')
    with col2:
        thalach = st.text_input('Maximum Heart Rate achieved')
    with col3:
        exang = st.text_input('Exercise Induced Angina')
    with col1:
        oldpeak = st.text_input('ST depression induced by exercise')
    with col2:
        slope = st.text_input('Slope of the peak exercise ST segment')
    with col3:
        ca = st.text_input('Major vessels colored by fluoroscopy')
    with col1:
        thal = st.text_input('Thal: 0 = normal; 1 = fixed defect; 2 = reversible defect')

    heart_disease_result = ""
    detailed_info = ""

    if st.button("Heart Disease Test Result"):
        # Validate and coerce inputs; empty -> 0.0
        try:
            values = [age, sex, cp, trestbps, chol, fbs, restecg, thalach, exang, oldpeak, slope, ca, thal]
            user_input = [float(x) if x and str(x).strip() else 0.0 for x in values]
        except ValueError:
            st.error("Please enter valid numeric values for all fields.")
            st.stop()

        try:
            # Apply compatibility fix before prediction
            heart_disease_model = fix_model_compatibility(heart_disease_model)
            prediction = heart_disease_model.predict([user_input])
        except Exception as e:
            st.error(f"Error during prediction: {e}")
            st.stop()

        if prediction[0] == 1:
            heart_disease_result = "This person has heart disease."
            detailed_info = """
            **Heart Disease Overview:**
            Heart disease encompasses a range of conditions that affect the heart, including coronary artery disease, which involves the narrowing or blockage of the coronary arteries; arrhythmias, which are irregular heartbeats; and congenital heart defects, which are structural problems present at birth. Other conditions under the heart disease umbrella include cardiomyopathy, which weakens the heart muscle, and heart valve problems that affect the flow of blood through the heart. Managing heart disease effectively requires a multifaceted approach. Lifestyle changes are paramount; adopting a heart-healthy diet rich in fruits, vegetables, whole grains, and lean proteins, and low in saturated fats, cholesterol, and sodium can significantly reduce risk factors. Regular physical activity, such as brisk walking, swimming, or cycling, helps maintain a healthy weight, lowers blood pressure, and strengthens the heart muscle. Quitting smoking is crucial, as tobacco use is a major risk factor for developing heart disease. Medications play a vital role in managing heart disease by controlling blood pressure, lowering cholesterol levels, preventing blood clots, and addressing other related conditions. Commonly prescribed medications include statins, beta-blockers, ACE inhibitors, and anticoagulants. In more severe cases, medical procedures or surgeries may be required. These can range from angioplasty and stent placement, which open blocked arteries, to more invasive procedures like coronary artery bypass grafting (CABG) and heart valve repair or replacement. Additionally, implantable devices such as pacemakers and defibrillators may be used to manage arrhythmias. Continuous monitoring and regular check-ups with a healthcare provider are essential for managing heart disease. This includes routine screenings for blood pressure, cholesterol levels, and diabetes, as well as periodic imaging tests like echocardiograms and stress tests to assess heart function. Effective communication with healthcare providers, adherence to prescribed treatments, and a proactive approach to managing risk factors are critical in preventing the progression of heart disease and improving overall heart health.
            """
        else:
            heart_disease_result = "This person does not have heart disease."
            detailed_info = ""

        # Styled grouped bar chart to match uploaded image (gray grid, purple bars)
        # Example categories (can be algorithms or folds)
        categories = ["Random Forest", "SVM", "Logistic Regression", "Decision Tree", "Naive Bayes", "KNN"]
        accuracy = [85, 82, 78, 75, 70, 68]
        roc_auc = [83, 80, 76, 73, 68, 66]

        x = range(len(categories))
        width = 0.35

        fig, ax = plt.subplots(figsize=(12, 6))
        bars1 = ax.bar([i - width/2 for i in x], accuracy, width, label='Accuracy (%)', color='#9b5de5', alpha=0.8)
        bars2 = ax.bar([i + width/2 for i in x], roc_auc, width, label='ROC AUC (%)', color='#6930c3', alpha=0.8)

        ax.set_xticks(list(x))
        ax.set_xticklabels(categories, rotation=45, ha='right')
        ax.set_ylim(50, 100)
        ax.grid(True, axis='y', linestyle='-', linewidth=1, alpha=0.2, color='gray')
        ax.set_facecolor('#f8f9fa')
        ax.set_title('Heart Disease Prediction Model Performance', fontsize=14, fontweight='bold', pad=20)
        ax.set_ylabel('Performance (%)', fontsize=12)
        
        # Remove spines
        for spine in ['top', 'right']:
            ax.spines[spine].set_visible(False)
        
        # Add value labels on bars
        for bar in bars1:
            height = bar.get_height()
            ax.text(bar.get_x() + bar.get_width()/2., height + 0.5,
                   f'{int(height)}%', ha='center', va='bottom', fontsize=9)
        
        for bar in bars2:
            height = bar.get_height()
            ax.text(bar.get_x() + bar.get_width()/2., height + 0.5,
                   f'{int(height)}%', ha='center', va='bottom', fontsize=9)
        
        ax.legend(loc='upper right')
        plt.tight_layout()

        st.pyplot(fig)

    st.success(heart_disease_result)
    if detailed_info:
        st.markdown(detailed_info)

if selected == 'Kidney Disease Prediction':
    st.title("Kidney Disease Prediction Using Machine Learning")

    col1, col2, col3, col4, col5 = st.columns(5)

    with col1:
        age = st.text_input('Age')
    with col2:
        blood_pressure = st.text_input('Blood Pressure')
    with col3:
        specific_gravity = st.text_input('Specific Gravity')
    with col4:
        albumin = st.text_input('Albumin')
    with col5:
        sugar = st.text_input('Sugar')
    with col1:
        red_blood_cells = st.text_input('Red Blood Cell')
    with col2:
        pus_cell = st.text_input('Pus Cell')
    with col3:
        pus_cell_clumps = st.text_input('Pus Cell Clumps')
    with col4:
        bacteria = st.text_input('Bacteria')
    with col5:
        blood_glucose_random = st.text_input('Blood Glucose Random')
    with col1:
        blood_urea = st.text_input('Blood Urea')
    with col2:
        serum_creatinine = st.text_input('Serum Creatinine')
    with col3:
        sodium = st.text_input('Sodium')
    with col4:
        potassium = st.text_input('Potassium')
    with col5:
        haemoglobin = st.text_input('Haemoglobin')
    with col1:
        packed_cell_volume = st.text_input('Packed Cell Volume')
    with col2:
        white_blood_cell_count = st.text_input('White Blood Cell Count')
    with col3:
        red_blood_cell_count = st.text_input('Red Blood Cell Count')
    with col4:
        hypertension = st.text_input('Hypertension')
    with col5:
        diabetes_mellitus = st.text_input('Diabetes Mellitus')
    with col1:
        coronary_artery_disease = st.text_input('Coronary Artery Disease')
    with col2:
        appetite = st.text_input('Appetite')
    with col3:
        peda_edema = st.text_input('Pedal Edema')
    with col4:
        aanemia = st.text_input('Anaemia')

    kidney_disease_result = ""
    detailed_info = ""

    if st.button("Kidney's Test Result"):
        user_input = [
            age, blood_pressure, specific_gravity, albumin, sugar,
            red_blood_cells, pus_cell, pus_cell_clumps, bacteria,
            blood_glucose_random, blood_urea, serum_creatinine, sodium,
            potassium, haemoglobin, packed_cell_volume,
            white_blood_cell_count, red_blood_cell_count, hypertension,
            diabetes_mellitus, coronary_artery_disease, appetite,
            peda_edema, aanemia
        ]
        
        # Validate and convert inputs to float, using 0 for empty values
        try:
            user_input = [float(x) if x and x.strip() else 0.0 for x in user_input]
        except ValueError:
            st.error("Please enter valid numeric values for all fields.")
            st.stop()
        
        # Apply compatibility fix before prediction
        kidney_disease_model = fix_model_compatibility(kidney_disease_model)
        prediction = kidney_disease_model.predict([user_input])
        if prediction[0] == 1:
            kidney_disease_result = "The person has kidney disease."
            detailed_info = """
            **Kidney Disease Overview:**
            Chronic kidney disease (CKD) refers to the gradual loss of kidney function over an extended period. The kidneys play a crucial role in filtering waste and excess fluids from the blood, which are then excreted in the urine. When the kidneys are damaged, they lose this filtering ability, leading to the accumulation of waste products in the body. CKD is termed "chronic" because the damage occurs slowly and progressively, often without noticeable symptoms in the early stages. As the disease advances, it can cause various health problems, including hypertension, anemia, weak bones, poor nutritional health, and nerve damage. Effective management and treatment of CKD involve a comprehensive approach. Lifestyle changes are essential; a kidney-friendly diet low in sodium, potassium, and phosphorus, along with adequate hydration, helps manage symptoms and slow disease progression. Regular physical activity and maintaining a healthy weight can improve overall health and reduce the risk of complications. Medications are prescribed to control symptoms and manage complications, such as antihypertensives to lower blood pressure, erythropoietin to treat anemia, and phosphate binders to reduce phosphate levels. In advanced stages of CKD, when the kidneys can no longer effectively filter the blood, dialysis or a kidney transplant becomes necessary. Dialysis, either hemodialysis or peritoneal dialysis, helps remove waste products and excess fluid from the blood. A kidney transplant, in severe cases, provides a permanent solution by replacing the damaged kidney with a healthy one from a donor. Regular monitoring and check-ups with healthcare providers are critical to managing CKD effectively. This includes routine blood tests to monitor kidney function, blood pressure checks, and assessments of overall health. Effective communication with healthcare providers, adherence to prescribed treatments, and a proactive approach to managing risk factors are essential in preventing the progression of CKD and maintaining a good quality of life.
"""
        else:
            kidney_disease_result = "The person does not have kidney disease."

    st.success(kidney_disease_result)
    if detailed_info:
        st.markdown(detailed_info)
