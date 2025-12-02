const recipes = [
    {
        id: 1,
        title: "Teriyaki Chicken Bowl",
        description: "Sweet and savory chicken over rice with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
        tags: ["Easy", "Asian"],
        rating: 4.7,
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "2 people",
        ingredients: ["400g chicken thighs", "1/2 cup teriyaki sauce", "2 cups cooked rice", "1 broccoli head", "1 carrot", "Sesame seeds"],
        instructions: ["Heat oil. Cook chicken.", "Add sauce, simmer.", "Steam veggies.", "Serve over rice."],
        nutrition: { calories: "540", protein: "42g", carbs: "58g", fat: "14g" },
        tips: ["Use chicken thighs for juicier meat.", "Make homemade sauce.", "Add edamame."]
    },
{
    id: 2,
    title: "Greek Moussaka",
    description: "Layered eggplant casserole with lamb and béchamel.",
    image: "https://images.unsplash.com/photo-1623961990059-28356e226a77?auto=format&fit=crop&w=800&q=80",
    tags: ["Intermediate", "Mediterranean"],
    rating: 4.9,
    prepTime: "30 min",
    cookTime: "60 min",
    servings: "4 people",
    ingredients: ["3 eggplants", "500g lamb", "400g tomatoes", "Onion", "Béchamel sauce"],
    instructions: ["Salt eggplants.", "Fry slices.", "Cook meat sauce.", "Layer and bake."],
    nutrition: { calories: "620", protein: "28g", carbs: "25g", fat: "45g" },
    tips: ["Salt eggplant to remove bitterness.", "Let rest before cutting."]
},
    {
        id: 3,
        title: "Pad Thai",
        description: "Thai stir-fried noodles with shrimp and peanuts.",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80",
        tags: ["Intermediate", "Asian"],
        rating: 4.8,
        prepTime: "20 min",
        cookTime: "15 min",
        servings: "2 people",
        ingredients: ["Rice noodles", "Shrimp", "Eggs", "Tamarind paste", "Peanuts", "Bean sprouts"],
        instructions: ["Soak noodles.", "Make sauce.", "Stir-fry shrimp & eggs.", "Toss with noodles."],
        nutrition: { calories: "540", protein: "32g", carbs: "62g", fat: "16g" },
        tips: ["Don't oversoak noodles.", "High heat is key."]
    },
    {
        id: 4,
        title: "Beef Burger",
        description: "Classic juicy burger with cheese and veggies.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
        tags: ["Easy", "American"],
        rating: 4.6,
        prepTime: "15 min",
        cookTime: "10 min",
        servings: "1 person",
        ingredients: ["Ground beef", "Bun", "Cheddar cheese", "Lettuce", "Tomato", "Sauce"],
        instructions: ["Form patty.", "Grill 4 mins per side.", "Toast bun.", "Assemble."],
        nutrition: { calories: "700", protein: "35g", carbs: "40g", fat: "38g" },
        tips: ["Don't press the patty down.", "Let meat rest."]
    },
    {
        id: 5,
        title: "Carbonara",
        description: "Creamy Italian pasta with eggs and cured pork.",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=80",
        tags: ["Hard", "Italian"],
        rating: 4.8,
        prepTime: "10 min",
        cookTime: "15 min",
        servings: "2 people",
        ingredients: ["Spaghetti", "Guanciale", "Eggs", "Pecorino cheese", "Pepper"],
        instructions: ["Boil pasta.", "Crisp pork.", "Mix eggs & cheese.", "Toss off heat."],
        nutrition: { calories: "650", protein: "25g", carbs: "70g", fat: "28g" },
        tips: ["Use pasta water for sauce.", "No cream allowed!"]
    },
    {
        id: 6,
        title: "Caesar Salad",
        description: "Crisp romaine with grilled chicken and croutons.",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800&q=80",
        tags: ["Healthy", "Salad"],
        rating: 4.5,
        prepTime: "20 min",
        cookTime: "10 min",
        servings: "2 people",
        ingredients: ["Romaine lettuce", "Chicken breast", "Croutons", "Parmesan", "Dressing"],
        instructions: ["Grill chicken.", "Chop lettuce.", "Toss with dressing.", "Top with croutons."],
        nutrition: { calories: "450", protein: "40g", carbs: "15g", fat: "25g" },
        tips: ["Make dressing from scratch.", "Serve cold."]
    }
];

const els = {
    img: document.getElementById('recipe-image'),
    title: document.getElementById('recipe-title'),
    desc: document.getElementById('recipe-description'),
    rating: document.getElementById('recipe-rating'),
    tags: document.getElementById('tags-container'),
    prep: document.getElementById('prep-time'),
    cook: document.getElementById('cook-time'),
    servings: document.getElementById('servings'),
    ingList: document.getElementById('ingredients-list'),
    instList: document.getElementById('instructions-list'),
    nutList: document.getElementById('nutrition-container'),
    tipsList: document.getElementById('tips-list'),
    btn: document.getElementById('generate-btn')
};

function render(recipe) {
    els.img.src = recipe.image;
    els.title.textContent = recipe.title;
    els.desc.textContent = recipe.description;
    els.rating.textContent = recipe.rating;
    els.prep.textContent = recipe.prepTime;
    els.cook.textContent = recipe.cookTime;
    els.servings.textContent = recipe.servings;


    els.tags.innerHTML = recipe.tags.map((t, i) => 
        `<span class="badge-soft ${i===0?'blue':'purple'}">${t}</span>`
    ).join('');


    els.ingList.innerHTML = recipe.ingredients.map((ing, i) => `
        <div class="d-flex align-items-center">
            <span class="ingredient-number-solid">${i+1}</span>
            <span class="fw-medium">${ing}</span>
        </div>
    `).join('');


    els.instList.innerHTML = recipe.instructions.map((inst, i) => `
        <div class="d-flex gap-3">
            <span class="fw-bold text-danger fs-5">${i+1}.</span>
            <p class="text-muted mb-0">${inst}</p>
        </div>
    `).join('');


    els.nutList.innerHTML = Object.entries(recipe.nutrition).map(([k, v]) => `
        <div class="col-6 col-md-3">
            <div class="nutrition-card">
                <div class="text-uppercase text-muted small" style="font-size:0.7rem">${k}</div>
                <div class="fw-bold fs-5">${v}</div>
            </div>
        </div>
    `).join('');


    els.tipsList.innerHTML = recipe.tips.map(tip => `
        <li class="list-group-item bg-transparent border-0 ps-0">
            <i class="fa-solid fa-lightbulb text-warning me-2"></i> ${tip}
        </li>
    `).join('');
}

function getRandom() {
    const random = recipes[Math.floor(Math.random() * recipes.length)];
    render(random);
}

els.btn.addEventListener('click', getRandom);
document.addEventListener('DOMContentLoaded', getRandom);