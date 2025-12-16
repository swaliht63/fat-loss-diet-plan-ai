# 🥗 Fat Loss Diet Plan Creator (AI-Powered)

An **AI-driven, browser-only web application** that generates **personalized fat-loss diet plans** using calorie science, explainable AI principles, and culturally relevant **Kerala-style meals**.

This project was built as part of **Antigravity** to demonstrate **applied AI/ML thinking**, responsible AI design, and clean frontend engineering — without using any backend services or paid APIs.

---

## 🚀 Key Features

* Personalized fat-loss diet plans based on user body metrics
* 7-day meal plan with **Breakfast, Lunch, Dinner, and Hydration guidance**
* Kerala-style food recommendations for real-world practicality
* Explainable AI outputs (clear reasoning behind recommendations)
* Fully client-side (runs entirely in the browser)
* No login, no data storage, no paid APIs

---

## 🧠 AI / ML Concepts Applied

Although this project does not train a machine learning model, it applies **AI/ML system design principles** commonly used in production systems:

### 1️⃣ Feature-Driven Personalization

User inputs are treated as structured features:

* Age
* Gender
* Height
* Weight
* Activity level
* Fat-loss goal speed
* Food preference

These features drive all downstream decision logic.

---

### 2️⃣ Calorie Modeling (BMR & TDEE)

* **Basal Metabolic Rate (BMR)** calculated using standard metabolic equations
* **Total Daily Energy Expenditure (TDEE)** derived from activity multipliers
* **Goal-based calorie deficit** applied with safety constraints

This mirrors how ML pipelines transform raw inputs into actionable numerical targets.

---

### 3️⃣ Explainable AI (XAI)

The application explains:

* Why a specific calorie target was selected
* Why certain foods were recommended
* How the plan supports sustainable fat loss

This improves transparency and user trust — a core requirement in real-world AI systems.

---

### 4️⃣ Rule-Based Intelligence + Generative AI

* Rule-based logic ensures nutritional balance and safety
* AI-generated text is used only for **human-readable explanations and meal descriptions**
* Deterministic logic controls calorie limits and constraints

This hybrid approach avoids black-box behavior while still delivering intelligent outputs.

---

### 5️⃣ Responsible AI & Safety Guardrails

* Prevents unsafe low-calorie recommendations
* Displays non-medical disclaimers
* Encourages professional consultation for extreme inputs

Designed with **ethical AI usage** in mind.

---

## 🍛 Nutrition & Data Handling

* Uses **free nutrition datasets** (locally stored JSON)
* Kerala foods mapped to standard nutritional equivalents
* No external API dependency
* Works offline after initial load

This ensures reliability, performance, and privacy.

---

## 🖥️ Tech Stack

* **HTML5** – structure
* **CSS3** – responsive, clean UI
* **JavaScript (Vanilla)** – logic & AI behavior
* **Local JSON** – nutrition data modeling

No backend. No database. No authentication.

---

## 📁 Project Structure

```
fat-loss-diet-plan-creator/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── script.js
│   └── data.js
└── README.md
```

---

## ⚠️ Disclaimer

This application provides **general dietary guidance only**.
It is **not a medical tool** and should not replace advice from qualified healthcare professionals.

---

## 🎯 Why This Project Matters

This project demonstrates:

* Applied AI/ML thinking without overengineering
* Explainability and safety in AI systems
* Clean separation of logic, data, and presentation
* Real-world usability with cultural relevance

It reflects my interest in building **practical, responsible, and interpretable AI-powered products**.

---

## 📌 Future Enhancements

* Macro-level nutrition breakdown
* Activity-based plan adaptation
* ML-based preference learning
* Multi-language support

---

## 👤 Author

**Swalih Thottakath**
( Senior AI / ML Engineer | Senior Software Engineer )

---

⭐ If you find this project interesting, feel free to star the repository!
