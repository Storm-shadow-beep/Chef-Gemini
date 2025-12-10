import { useEffect, useState } from "react";
import Section from "./Section";
import { getrecipeFromGemini } from "../ai";
import Airec from "./Airec";
import { useRef } from "react";
import { Behavior } from "@google/genai";

function Main() {
  const [ingredients, setIngredients] = useState([])
  const [recipe, setRecipe]=useState("")

  const recipeSelect = useRef(null)
  console.log(recipeSelect)

  useEffect(()=>{
    if(recipe.length!==0 && recipeSelect.current!== null){
      recipeSelect.current.scrollIntoView({behavior:"smooth"})
    }
  },[recipe])
  const ingredientsList = ingredients.map((ingredient, index) => (
    <li key={index}>{ingredient}</li>
  ));
  
  function onSubmit(formdata) {
    const newIngredient = formdata.get("ingredient");
    setIngredients(prevIngredients => [...prevIngredients, newIngredient]);
  }
  async function getrecipe(){
    const recipeMarkdown=await getrecipeFromGemini(ingredients);
    setRecipe(recipeMarkdown)
  }

  return (
    <> 
      <main className="main-form">
        <form action={onSubmit}>
          <input
            type="text"
            placeholder="e.g.oregano"
            aria-label="add ingredient"
            id="box"
            name="ingredient"
          />
          <input type="submit" value="+ Add ingredients" id="add" />
        </form>
        {/*Adding heading*/}
        <Section 
          item={ingredients} 
          listed={ingredientsList} 
          getrecipe={getrecipe}
          ref={recipeSelect}
        />
         {recipe && <Airec recipe={recipe} />}
         {/* {  <h1>Loading...</h1>} */}
      </main>
    </>
  );
}

export default Main;
