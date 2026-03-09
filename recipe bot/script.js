const searchBox = document.querySelector('.searchBox');
const searchBtn = document.querySelector('.searchBtn');
const recipecontainer = document.querySelector('.recipe-container');
const recipeDetailsContent = document.querySelector('.recipe-details-content');
const recipeCloseBtn = document.querySelector('.recipe-close-btn');

//Function to get Recipe
const fetchRecipes = async (query) => {
    recipecontainer.innerHTML = "<h2>Fetching Recipes...</h2>";
    //Fetching API
    try {
        const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const response = await data.json();

    recipecontainer.innerHTML = "";
    response.meals.forEach(meal => {
        const recipeDiv = document.createElement('div');
        recipeDiv.classList.add('recipe');
        recipeDiv.innerHTML = `
            <img src="${meal.strMealThumb}">
            <h3>${meal.strMeal}</h3>
            <p>${meal.strArea}</p>
            <p>${meal.strCategory}</p>
            <p><span>${meal.strCategory}</span> Category</p>
        ` 
        const button = document.createElement('button');
        button.textContent = "View Recipe"; 
        recipeDiv.appendChild(button);
        
        // Adding EventListner to recipe button
        button.addEventListener('click', () => {
            openRecipePopup(meal);
        });
        recipecontainer.appendChild(recipeDiv);
    });
    }
    catch (error) {
        recipecontainer.innerHTML = "<h2>Error in Fetching Recipes...</h2>";

    }
}

//Funcrion to fetch Ingredients and measurements
const fetchIngredients = (meal) => {
    let ingredients = "";
    for(let i = 1; i <= 20; i++){
        if(meal[`strIngredient${i}`]){
            ingredients += `<li>${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}</li>`
        }
        else{
            break;
        }
    }
    return ingredients;
}
const openRecipePopup = (meal) =>{
    recipeDetailsContent.innerHTML=`
    <h2 class="recipeName">${meal.strMeal}</h2>
    <h3>Ingredients</h31>
    <ul class = "ingredientList" >${fetchIngredients(meal)}</ul>
    
    <div class = "recipeInstructions" >
        <h3>Instructions</h3>
        <p>${meal.strInstructions}</p>
    </div>
    `
    recipeDetailsContent.parentElement.style.display = "block";
}

recipeCloseBtn.addEventListener('click', () => {
    recipeDetailsContent.parentElement.style.display = "none";
})

// Function to get Recipe with API key
// const fetchRecipes = async (query, apiKey) => {
//     recipecontainer.innerHTML = "<h2>Fetching Recipes...</h2>";
//     const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}&apiKey=${apiKey}`);
//     const response = await data.json();

//     recipecontainer.innerHTML = "";
//     response.meals.forEach(meal => {
//         const recipeDiv = document.createElement('div');
//         recipeDiv.classList.add('recipe');
//         recipeDiv.innerHTML = `
//             <img src="${meal.strMealThumb}">
//             <h3>${meal.strMeal}</h3>
//             <p><span>${meal.strArea}</span> Dish</p>
//             <p><span>${meal.strCategory}</span> Category</p>
//         `
//         const button = document.createElement('button');
//         button.textContent = "View Recipe";
//         recipeDiv.appendChild(button);
        
//         recipecontainer.appendChild(recipeDiv);
//     });
// }

searchBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    const searchInput = searchBox.value.trim();
    if(!searchInput)
    {
        alert("Please enter a valid input");
        return;
    }
    fetchRecipes(searchInput);
    // console.log("Button Clicked");
});
