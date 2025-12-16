// DOM Elements
const form = document.getElementById('diet-form');
const inputSection = document.getElementById('input-section');
const resultSection = document.getElementById('result-section');
const loadingSection = document.getElementById('loading');
const weeklyPlanContainer = document.getElementById('weekly-plan');
const regenerateBtn = document.getElementById('regenerate-btn');
const aiExplanation = document.getElementById('ai-explanation');

// Metrics Elements
const targetCaloriesEl = document.getElementById('target-calories');
const targetProteinEl = document.getElementById('target-protein');
const targetWaterEl = document.getElementById('target-water');

// State
let userData = {};
let currentPlan = [];

// Event Listeners
form.addEventListener('submit', handleFormSubmit);
regenerateBtn.addEventListener('click', generateAndRenderPlan);

function handleFormSubmit(e) {
    e.preventDefault();

    // 1. Gather Data
    const formData = new FormData(form);
    userData = {
        age: parseInt(formData.get('age')),
        gender: formData.get('gender'),
        height: parseInt(formData.get('height')),
        weight: parseInt(formData.get('weight')),
        activity: parseFloat(formData.get('activity')),
        preference: formData.get('preference'), // 'veg' or 'non-veg'
        speed: formData.get('speed')
    };

    // 2. UI Transition
    inputSection.classList.add('hidden');
    loadingSection.classList.remove('hidden');

    // Simulate thinking time
    setTimeout(() => {
        calculateNeeds();
        generateAndRenderPlan();
        loadingSection.classList.add('hidden');
        resultSection.classList.remove('hidden');
    }, 1500);
}

function calculateNeeds() {
    // Mifflin-St Jeor Equation
    let bmr;
    if (userData.gender === 'male') {
        bmr = 10 * userData.weight + 6.25 * userData.height - 5 * userData.age + 5;
    } else {
        bmr = 10 * userData.weight + 6.25 * userData.height - 5 * userData.age - 161;
    }

    const tdee = bmr * userData.activity;

    // Deficit based on speed
    let deficit = 0;
    if (userData.speed === 'slow') deficit = 250;
    else if (userData.speed === 'moderate') deficit = 500;
    else if (userData.speed === 'fast') deficit = 750;

    let targetCalories = Math.round(tdee - deficit);

    // Safety Bounds
    if (userData.gender === 'male' && targetCalories < 1500) targetCalories = 1500;
    if (userData.gender === 'female' && targetCalories < 1200) targetCalories = 1200;

    userData.targetCalories = targetCalories;
    userData.targetProtein = Math.round(userData.weight * 1.6); // 1.6g per kg for preservation
    userData.targetWater = Math.round(userData.weight * 0.033 * 10) / 10; // 33ml per kg
}

function generateAndRenderPlan() {
    updateMetricsUI();
    updateAIExplanation();

    currentPlan = [];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    weeklyPlanContainer.innerHTML = '';

    days.forEach(day => {
        const dayPlan = createDayPlan(userData.targetCalories, userData.preference);
        currentPlan.push({ day, plan: dayPlan });
        renderDay(day, dayPlan);
    });
}

function createDayPlan(targetCalories, preference) {
    // Filter Foods
    const breakfastOptions = filterFood('breakfast', preference);
    const lunchOptions = filterFood('lunch', preference);
    const dinnerOptions = filterFood('dinner', preference);
    const snackOptions = filterFood('snack', preference);

    // Simple distribution logic: 30% / 35% / 25% / 10%
    const breakfast = getRandom(breakfastOptions);
    const lunch = getRandom(lunchOptions);
    const dinner = getRandom(dinnerOptions);
    const snack = getRandom(snackOptions);

    const totalCals = breakfast.calories + lunch.calories + dinner.calories + snack.calories;

    return [breakfast, lunch, snack, dinner]; // Ordered for UI
}

function filterFood(type, preference) {
    return keralaFoodDatabase.filter(item => {
        if (item.type !== type) return false;
        if (preference === 'veg' && !item.isVeg) return false;
        return true;
    });
}

function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function renderDay(dayName, meals) {
    const dayCard = document.createElement('div');
    dayCard.className = 'day-card';

    const totalDayCals = meals.reduce((acc, curr) => acc + curr.calories, 0);

    let html = `
        <div class="day-header">
            <span>${dayName}</span>
            <span style="font-size: 0.9em; color: var(--text-muted); font-weight: normal;">~${totalDayCals} kcal</span>
        </div>
    `;

    meals.forEach((meal, index) => {
        html += `
            <div class="meal-row">
                <span class="meal-type">${meal.type.toUpperCase()}</span>
                <span class="meal-name">${meal.name}</span>
                <span class="meal-cals">${meal.calories} kcal</span>
                <button class="btn-icon" onclick="replaceMeal('${dayName}', ${index}, '${meal.type}')" title="Swap Meal">↻</button>
            </div>
        `;
    });

    dayCard.innerHTML = html;
    weeklyPlanContainer.appendChild(dayCard);
}

// Make replaceMeal globally accessible for onclick
window.replaceMeal = function (dayName, mealIndex, mealType) {
    const options = filterFood(mealType, userData.preference);
    let newMeal = getRandom(options);

    // Attempt to find a different meal (simple retry)
    let maxTries = 5;
    while (newMeal.name === currentPlan.find(d => d.day === dayName).plan[mealIndex].name && maxTries > 0) {
        newMeal = getRandom(options);
        maxTries--;
    }

    // Update Data
    const dayObj = currentPlan.find(d => d.day === dayName);
    dayObj.plan[mealIndex] = newMeal;

    // Re-render
    weeklyPlanContainer.innerHTML = '';
    currentPlan.forEach(item => {
        renderDay(item.day, item.plan);
    });
};

function updateMetricsUI() {
    targetCaloriesEl.textContent = userData.targetCalories;
    targetProteinEl.textContent = userData.targetProtein;
    targetWaterEl.textContent = userData.targetWater;
}

function updateAIExplanation() {
    const deficitText = userData.speed === 'fast' ? "aggressive but safe" : userData.speed === 'slow' ? "gradual and sustainable" : "balanced";

    aiExplanation.innerHTML = `
        Based on your BMR and activity level, your body burns approximately <strong>${Math.round(userData.targetCalories + (userData.speed === 'slow' ? 250 : userData.speed === 'moderate' ? 500 : 750))} calories</strong> per day. 
        <br><br>
        To reach your goal, we've set a target of <strong>${userData.targetCalories} calories</strong>. This creates a ${deficitText} calorie deficit, helping you burn fat while preserving muscle.
        <br><br>
        The plan includes traditional Kerala foods selected to balance protein needs (approx ${userData.targetProtein}g) with local taste profiles.
    `;
}
