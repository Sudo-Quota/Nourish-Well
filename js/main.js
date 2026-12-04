const $=id=>document.getElementById(id);
// BMI
$('bmiForm')?.addEventListener('submit',e=>{e.preventDefault();
 const h=$('bmiH').value/100,w=+$('bmiW').value,b=w/(h*h);
 const c=b<18.5?'Underweight':b<25?'Healthy range':b<30?'Overweight':'Obese';
 $('bmiOut').textContent=`Your BMI is ${b.toFixed(1)} (${c}). BMI is a screening tool, not a diagnosis.`;});
// Calories (Mifflin-St Jeor)
$('calForm')?.addEventListener('submit',e=>{e.preventDefault();
 const a=+$('age').value,h=+$('calH').value,w=+$('calW').value,s=$('sex').value==='m'?5:-161,f=+$('act').value;
 const bmr=10*w+6.25*h-5*a+s,t=Math.round(bmr*f);
 $('calOut').textContent=`Estimated maintenance energy: about ${t.toLocaleString()} kcal/day. This is a rough educational estimate, not a personalized nutrition target.`;});
// Recipes
const recipes=[
  {n:'Veggie Omelette',c:'Breakfast',d:'Eggs, spinach, tomato, onion.',
   ingredients:'2 eggs, a handful of spinach, 1 small tomato, a little onion, and cooking oil.',steps:'Sauté the onion and tomato until softened. Add spinach, pour in beaten eggs, and cook over low heat until set. Fold and serve.',
   img:'images/veggie-omelette.jpg',alt:'Folded omelette with spinach, tomato and onion on a plate'},
  {n:'Overnight Oats',c:'Breakfast',d:'Oats, milk, banana, chia seeds.',
   ingredients:'½ cup rolled oats, ½ cup milk or fortified alternative, ½ banana, and 1 teaspoon chia seeds.',steps:'Combine oats, milk, and chia seeds in a covered container. Refrigerate overnight. Add sliced banana before serving.',
   img:'images/overnight-oats.jpg',alt:'Jar of overnight oats with chia seeds topped with banana slices'},
  {n:'Chicken Adobo Bowl',c:'Lunch',d:'Chicken, rice, garlic, vinegar, and steamed greens.',
   ingredients:'A small chicken portion, garlic, vinegar, low-sodium soy sauce if available, bay leaf, cooked rice, and vegetables.',steps:'Simmer chicken with garlic, vinegar, soy sauce, bay leaf, and water until fully cooked and tender. Serve with rice and steamed vegetables. Adjust salty seasonings to taste.',
   img:'images/chicken-adobo-bowl.jpg',alt:'Bowl of chicken adobo with garlic and bay leaves beside steamed rice'},
  {n:'Tuna Salad Wrap',c:'Lunch',d:'Tuna, lettuce, tomato, and a whole-wheat wrap.',
   ingredients:'1 whole-wheat wrap, drained tuna, lettuce, chopped tomato, and plain yogurt or a little mayonnaise.',steps:'Mix tuna with yogurt or mayonnaise. Add lettuce and tomato to the wrap, spoon in the tuna mixture, fold, and serve.',
   img:'images/tuna-salad-wrap.jpg',alt:'Whole wheat wrap cut in half showing tuna salad and lettuce'},
  {n:'Grilled Fish with Veggies',c:'Dinner',d:'Fish, ampalaya, sweet potato, and calamansi.',
   ingredients:'1 fish fillet, calamansi or lemon, pepper, a little oil, ampalaya, and cooked sweet potato.',steps:'Season the fish with citrus and pepper. Grill or pan-cook until opaque and cooked through. Serve with cooked ampalaya and sweet potato.',
   img:'images/grilled-fish-with-veggies.jpg',alt:'Grilled tilapia with bitter melon rings and roasted sweet potato'},
  {n:'Tofu Stir Fry',c:'Dinner',d:'Tofu, broccoli, carrots, and garlic.',
   ingredients:'Firm tofu, broccoli florets, sliced carrots, garlic, a little oil, and a small amount of soy sauce.',steps:'Pat tofu dry and cube it. Cook in a pan until lightly golden, add garlic and vegetables, then stir-fry until vegetables are tender-crisp. Season lightly.',
   img:'images/tofu-stir-fry.jpg',alt:'Bowl of tofu stir fry with broccoli and carrots and chopsticks'},
  {n:'Banana Yogurt Cup',c:'Snack',d:'Plain yogurt, banana, and optional oats or nuts.',
   ingredients:'½–1 cup plain yogurt, 1 banana, and optional oats or chopped nuts.',steps:'Spoon yogurt into a bowl. Add sliced banana and sprinkle with oats or nuts. Sweeten only if desired.',
   img:'images/banana-yogurt-cup.jpg',alt:'Small bowl of yogurt topped with banana slices, granola and honey'},
  {n:'Boiled Corn & Peanuts',c:'Snack',d:'Boiled corn and peanuts.',
   ingredients:'1 ear of corn or a small bowl of corn kernels and a small handful of unsalted peanuts.',steps:'Boil corn until tender. Let it cool slightly, then serve with peanuts. Check for peanut allergies before serving.',
   img:'images/boiled-corn-peanuts.jpg',alt:'Bowl of boiled corn pieces and peanuts in their shells'}
];
function draw(){const g=$('recipeGrid');if(!g)return;
 const q=$('search').value.toLowerCase(),c=$('cat').value,s=$('sort').value;
 let l=recipes.filter(r=>(c==='All'||r.c===c)&&(r.n+r.d+r.ingredients+r.steps).toLowerCase().includes(q));
 if(s==='category')l.sort((a,b)=>a.c.localeCompare(b.c)||a.n.localeCompare(b.n));else l.sort((a,b)=>a.n.localeCompare(b.n));
 g.innerHTML=l.length?l.map((r,i)=>`<div class="col-md-6 col-lg-3"><article class="card h-100"><img src="${r.img}" alt="${r.alt}" class="recipe-img" loading="lazy"><div class="p-3 d-flex flex-column"><span class="badge text-bg-success align-self-start">${r.c}</span><h3 class="h5 mt-2">${r.n}</h3><p>${r.d}</p><details class="recipe-details mt-auto"><summary>Ingredients and method</summary><p class="mt-3 mb-1"><strong>Ingredients</strong></p><p>${r.ingredients}</p><p class="mb-1"><strong>Method</strong></p><p>${r.steps}</p></details></div></article></div>`).join(''):'<p>No recipes found. Try another word or category.</p>';}
['search','cat','sort'].forEach(i=>$(i)?.addEventListener('input',draw));draw();
