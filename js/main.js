var meals=[
   { name:"Lasagna Bolognese",
     description:"Layered Italian pasta with rich meat sauce and béchamel",
     opinion1:"4.9",
     opinion2:"(478 reviews)",
     prepTime:"30 min",
     cookTime:"90 min",
     servingsPeople:4,
    ingredients:["12 lasagna sheets","500g ground beef","400g canned tomatoes",
        "1 onion, diced","2 carrots, diced","500ml béchamel sauce","200g mozzarella, grated"
        ,"100g parmesan cheese","Fresh basil"  
      ],
      instructions:["ook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
    ] ,
    nutrition:{
        calories:"680 kcal",
        protein:"42g",
        carbohydrates:"58g",
        fat:"28g",
        fiber:"6g",
        sodium:"920mg"
    },
   chefsTips:["Make bolognese sauce a day ahead for better flavor",
    "Don't skip the resting time after baking",
    "Use fresh pasta sheets for best texture",
    "Freeze leftovers in individual portions"
   ],
   img:"imgs/meal2.jfif", 
   typeMeal:"Italian",
   tss:"Intermediate"
   },

  { name: "Chicken Alfredo Pasta",
  description: "Creamy Italian pasta with grilled chicken and rich Alfredo sauce",
  opinion1: "4.7",
  opinion2: "(320 reviews)",
  prepTime: "20 min",
  cookTime: "25 min",
  servingsPeople: 2,

  ingredients: [
    "250g fettuccine pasta",
    "2 chicken breasts",
    "2 tbsp butter",
    "2 cloves garlic",
    "1 cup heavy cream",
    "1/2 cup parmesan cheese",
    "Salt and black pepper",
    "Parsley for garnish"
  ],

  instructions: [
    "Boil pasta according to package instructions.",
    "Grill chicken breasts until golden and slice them.",
    "In a pan, melt butter and sauté garlic.",
    "Add cream and parmesan cheese, stir until smooth.",
    "Mix pasta with sauce and add chicken on top.",
    "Garnish with parsley and serve hot."
  ],

  nutrition: {
    calories: "620 kcal",
    protein: "38g",
    carbohydrates: "52g",
    fat: "30g",
    fiber: "3g",
    sodium: "780mg"
  },

  chefsTips: [
    "Use fresh parmesan for better flavor",
    "Don’t overcook the pasta",
    "Add a little pasta water to adjust sauce texture",
    "Grill chicken on high heat for better crust"
  ],

  img: "imgs/meal3.jfif",
  typeMeal: "Italian",
  tss: "Easy"
},
{ name: "Chicken Shawarma Bowl",
  description: "Middle Eastern bowl with spiced chicken, rice, and fresh vegetables",
  opinion1: "4.7",
  opinion2: "(389 reviews)",
  prepTime: "25 min",
  cookTime: "20 min",
  servingsPeople: 2,

  ingredients: [
    "300g chicken breast strips",
    "1 cup basmati rice",
    "1 tbsp olive oil",
    "2 cloves garlic",
    "1 tsp cumin",
    "1 tsp paprika",
    "1/2 tsp turmeric",
    "Fresh cucumber slices",
    "Cherry tomatoes",
    "Garlic sauce"
  ],

  instructions: [
    "Marinate chicken with spices and garlic for 15 minutes.",
    "Cook rice until fluffy.",
    "Grill chicken until golden and cooked through.",
    "Prepare fresh vegetables for topping.",
    "Assemble bowl with rice, chicken, and vegetables.",
    "Add garlic sauce on top and serve."
  ],

  nutrition: {
    calories: "520 kcal",
    protein: "38g",
    carbohydrates: "45g",
    fat: "18g",
    fiber: "4g",
    sodium: "750mg"
  },

  chefsTips: [
    "Marinate chicken longer for stronger flavor",
    "Use basmati rice for best texture",
    "Add lemon juice for freshness",
    "Don’t overcook the chicken"
  ],

  img: "imgs/meal-4.jpg",
  typeMeal: "Middle Eastern",
  tss: "Easy"
},
{name: "Beef Burger Deluxe",
  description: "Juicy beef burger with cheese, lettuce, and special sauce",
  opinion1: "4.6 ",
  opinion2: " (742 reviews)",
  prepTime: "15 min",
  cookTime: "10 min",
  servingsPeople: 1,

  ingredients: [
    "200g ground beef patty",
    "1 burger bun",
    "1 slice cheddar cheese",
    "Lettuce leaves",
    "Tomato slices",
    "Pickles",
    "Onion rings",
    "Burger sauce",
    "Salt and black pepper"
  ],

  instructions: [
    "Season the beef patty with salt and pepper.",
    "Grill the patty for 4–5 minutes each side.",
    "Toast the burger bun lightly.",
    "Melt cheese on top of the hot patty.",
    "Assemble bun with lettuce, tomato, pickles, and onion.",
    "Add burger sauce and serve hot."
  ],

  nutrition: {
    calories: "650 kcal",
    protein: "35g",
    carbohydrates: "40g",
    fat: "38g",
    fiber: "3g",
    sodium: "980mg"
  },

  chefsTips: [
    "Don’t press the burger while grilling",
    "Use fresh ground beef for better juiciness",
    "Toast buns for extra texture",
    "Let the meat rest before assembling"
  ],

  img: "imgs/meal-5.jfif",
  typeMeal: "Fast Food",
  tss: "Easy"
}
 

]










function showRandomMeal(){
var randomIndex = Math.floor(Math.random() * meals.length);
var selectedMeal = meals[randomIndex];
var part1 =` <div class="content h11  ps-0 ms-0 position-relative">
                            <img src="${selectedMeal.img}"
                            class="img-css  "
                             alt="">
                             <div class="bg-white rounded-5 py-2 px-3 w-fit position-absolute t-l text-center">
                                <i class="fa fa-star color122 "></i>
                                <span class="mx-1 d-inline-block fw-bold ">${selectedMeal.opinion1}</span>
                                <span class="colr1">${selectedMeal.opinion2}</span>
                             </div>
                             <div class="bg-white d-flex justify-content-center gap-4 w-75 mx-auto align-items-center px-2 py-4 rounded-4 position-absolute t-p-2 " >
                                   <div class=" d-flex flex-column justify-content-center align-items-center ">
                                       <i class="fa-regular fa-clock color33 fs-5 "></i>
                                        <span class="d-block color colr1">Prep Time</span>  
                                        <strong class="fw-bolder">${selectedMeal.prepTime}</strong>
                                   </div>
                                   <div class=" d-flex flex-column justify-content-center align-items-center ">
                                        <i class="fa-solid fa-fire-burner fs-5 text-danger"></i>
                                        <span class="d-block color colr1">Cooked Time</span>  
                                        <strong class="fw-bolder">${selectedMeal.cookTime}</strong>
                                   </div>
                                
                                   <div class=" d-flex flex-column justify-content-center align-items-center ">
                                        <i class="fa-solid fa-users fs-5 text-primary "></i>
                                        <span class="d-block color colr1">Servings</span>  
                                        <strong class="fw-bolder">${selectedMeal.servingsPeople} People</strong>
                                   </div>
                                
                             </div>
                         </div>`


/*==============================================================================================*/
var part2 =`<div>
                                <span
                                 class=" py-1 px-3 rounded-5 d-inline-block text-center color2 bg2">
                                 ${selectedMeal.typeMeal}</span>
                                <span
                                 class=" py-1 px-3 rounded-5 d-inline-block text-center color3 bg3">
                                 ${selectedMeal.tss}</span>
                            </div>`
/*=================================================================================*/
var part3=`   <div class="icons-section d-flex justify-content-between">
                                    <div>
                                        <h2 class="fw-bolder">${selectedMeal.name}</h2>
                                        <span class="colr1">${selectedMeal.description}</span>
                                    </div>
                                       <div class="d-flex gap-2 align-self-center">
                                        <div class="icon-wid d-flex justify-content-center align-items-center">
                                          <i class="fa-solid fa-bookmark"></i>
                                        </div>
                                        <div class="icon-wid d-flex justify-content-center align-items-center">
                                            <i class="fas fa-share-alt"></i>
                                        </div>
                                       </div>
                                    </div>` 

/*=============================================================================================*/

var part4=` `
var part5=` `

var part7=` `
for(var i=0 ;i< selectedMeal.ingredients.length;i++) {
   part4+=` <div class=" d-flex gap-2 ">
                                               <div class="w-span rounded-circle d-flex justify-content-center align-items-center" >
                                                   <span class="text-white text-center d-flex justify-content-center algin align-items-center ">${i+1}</span>
                                               </div>
                                               <p class="align-self-center">${selectedMeal.ingredients[i]}</p>
                                               </div>`
}

for(var a=0 ;a< selectedMeal.instructions.length;a++) {
  part5+=`  <div class=" d-flex gap-3   ">
                                               <div class="w-span2 rounded-3 d-flex justify-content-center align-items-center mb-4" >
                                                   <span class="text-white text-center d-flex justify-content-center algin align-items-center fw-bolder ">${a+1}</span>
                                               </div>
                                               <p class="d-flex justify-content-center  align-items-center colr1 fs-5">${selectedMeal.instructions[a]}</p>
                                               </div>`
}

var part6=`  <div class="container-fluid">
                                                    <div class="row gy-3"> 
                                                        <div class="col-md-6">
                                                      <div class="cotent py-3 px-3 bg-12 d-flex justify-content-between align-items-center rounded-3 align-items-center">
                                                           <div class="d-flex gap-2">
                                                              <div class="bg-13 rounded-3 d-flex justify-content-center align-items-center">
                                                                 <i class="fas fa-fire color33"></i>
                                                              </div>   
                                                              <span class="text-black align-self-center">Calories</span>
                                                           </div>
                                                           <span class="text-black fw-bolder fs-5 ">${selectedMeal.nutrition.calories}</span>
                                                      </div>
                                                        </div>
                                                        <div class="col-md-6">
                                                      <div class="cotent py-3 px-3 bg-12 d-flex justify-content-between align-items-center rounded-3 align-items-center">
                                                           <div class="d-flex gap-2">
                                                              <div class="bg-14 rounded-3 d-flex justify-content-center align-items-center">
                                                                 <i class="fas fa-dumbbell color34"></i>
                                                              </div>   
                                                              <span class="text-black align-self-center">Protein</span>
                                                           </div>
                                                           <span class="text-black fw-bolder fs-5 ">${selectedMeal.nutrition.protein}</span>
                                                      </div>
                                                        </div>
                                                        <div class="col-md-6">
                                                      <div class="cotent py-3 px-3 bg-12 d-flex justify-content-between align-items-center rounded-3 align-items-center">
                                                           <div class="d-flex gap-2">
                                                              <div class="bg-15 rounded-3 d-flex justify-content-center align-items-center">
                                                                 <i class="fas fa-wheat-awn color35"></i>
                                                              </div>   
                                                              <span class="text-black align-self-center">PCarbohydrates</span>
                                                           </div>
                                                           <span class="text-black fw-bolder fs-5 ">${selectedMeal.nutrition.carbohydrates}</span>
                                                      </div>
                                                        </div>
                                                        <div class="col-md-6">
                                                      <div class="cotent py-3 px-3 bg-12 d-flex justify-content-between align-items-center rounded-3 align-items-center">
                                                           <div class="d-flex gap-2">
                                                              <div class="bg-16 rounded-3 d-flex justify-content-center align-items-center">
                                                                 <i class="fas fa-tint color36"></i>
                                                              </div>   
                                                              <span class="text-black align-self-center">Fat</span>
                                                           </div>
                                                           <span class="text-black fw-bolder fs-5 ">${selectedMeal.nutrition.fat}</span>
                                                      </div>
                                                        </div>
                                                        <div class="col-md-6">
                                                      <div class="cotent py-3 px-3 bg-12 d-flex justify-content-between align-items-center rounded-3 align-items-center">
                                                           <div class="d-flex gap-2">
                                                              <div class="bg-17 rounded-3 d-flex justify-content-center align-items-center">
                                                                 <i class="fas fa-seedling  color37"></i>
                                                              </div>   
                                                              <span class="text-black align-self-center">Fiber</span>
                                                           </div>
                                                           <span class="text-black fw-bolder fs-5 ">${selectedMeal.nutrition.fiber}</span>
                                                      </div>
                                                        </div>
                                                        <div class="col-md-6">
                                                      <div class="cotent py-3 px-3 bg-12 d-flex justify-content-between align-items-center rounded-3 align-items-center">
                                                           <div class="d-flex gap-2">
                                                              <div class="bg-16 rounded-3 d-flex justify-content-center align-items-center">
                                                                 <i class="fas fa-cubes color36"></i>
                                                              </div>   
                                                              <span class="text-black align-self-center">Sodium</span>
                                                           </div>
                                                           <span class="text-black fw-bolder fs-5 ">${selectedMeal.nutrition.sodium}</span>
                                                      </div>
                                                        </div>
                                                    </div>
                                                 </div>  `



for(var q=0 ;q<selectedMeal.chefsTips.length;q++) {
  part7+=`   <div class="d-flex rounded-4 bg-99 p-4 text-center gap-2 mb-3">
                                                     <div class="icon-div-11 d-flex justify-content-center align-items-center">
                                                        <i class="fas fa-check text-white" ></i>
                                                     </div>
                                                     <span class="align-self-start">${selectedMeal.chefsTips[q]}</span>
                                                 </div>`
}


document.getElementById("demo1").innerHTML = part1;


document.getElementById("demo2").innerHTML = part2;


document.getElementById("demo3").innerHTML = part3;
document.getElementById("demo4").innerHTML = part4;
document.getElementById("demo5").innerHTML = part5;
document.getElementById("demo6").innerHTML = part6;
document.getElementById("demo7").innerHTML = part7;
}


showRandomMeal();


