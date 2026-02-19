import React, { useEffect, useState } from "react";
import test from "../assets/test.jpg";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function MealDetails() {
  const { mealId } = useParams();
  let [singleMeal, setSingleMeal] = useState({});

  function collectIngredients(meal) {
    const list = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.term !== "") {
        list.push({ingredient, measure});
      }
    }
    console.log(list);
    
    return list;
  }

  async function getMealDetails(mealId) {
    let { data } = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
    );
    console.log(data.meals[0]);
    setSingleMeal(data.meals[0]);
  }

  useEffect(() => {
    getMealDetails(mealId);
  }, []);

  return (
    <>
      <div className="bg-rose-50 min-h-screen p-5">
        <div className="">
          <h1 className="text-4xl font-extrabold ms-5">{singleMeal.strMeal}</h1>
          <div className="flex flex-col md:flex-row">
            <div className="flex-4">
              <div className="p-5">
                <img
                  src={singleMeal.strMealThumb}
                  className="w-full"
                  alt={singleMeal.strMeal}
                />
                <div className="flex justify-center mt-10 gap-3">
                  <a
                    href="https://www.youtube.com/watch?v=4aZr5hZXP_s"
                    target="_blank"
                    className="bg-red-600 text-white px-3 py-1 rounded-2xl"
                  >
                    {" "}
                    <i className="fa-brands fa-youtube me-2"></i>Youtube
                  </a>
                  <a
                    href="https://jennyisbaking.com/2019/12/20/uruguayan-flan-and-merry-christmas/"
                    target="_blank"
                    className="bg-green-600 text-white px-3 py-1 rounded-2xl"
                  >
                    {" "}
                    <i className="fa-solid fa-globe me-2"></i>Source
                  </a>
                </div>
              </div>
            </div>
            <div className="flex-4">
              <div className="p-5">
                <p>
                  For the caramel place 100 grams of sugar in a frying pan
                  without any fat and melt on medium heat. Try not to stir with
                  a spoon, but swirl the pan itself. Let melt until you have an
                  amber color and sugar is fully melted. Fill the bottom of four
                  flan containers with it. Caramel will harden immediately, so
                  you need to be fast. My containers yield about 120 milliliters
                  each. 2 Preheat oven to 150 degrees Celsius and look for a
                  casserole or container all your four flan containers fit into.
                  3 Heat milk with 45 grams of sugar and the cut and scraped out
                  vanilla pod. The milk does not need to boil, just needs to be
                  heated. Take out vanilla pod after a few minutes. Meanwhile
                  stir the egg yolks and eggs gently, try not to incorporate any
                  air in it. Them pour milk-mix into egg-mix and again only stir
                  very gently. Pour into prepared flan containers and place
                  these into your casserole or container. Boil water and pour
                  the water into the large casserole. Be sure not to touch the
                  flan mixture. Place on middle rack in the oven and let bake
                  for about 35-40 minutes. An inserted toothpick should come out
                  clean. 4 Let cool inside the container for an hour before
                  transferring to the fridge. Chill overnight. The next day
                  gently release the rim and then turn upside down on a plate.
                  Serve with some dulce de leche on the side.
                </p>
              </div>
            </div>
            <div className="flex-4">
              <div className="p-5 bg-white rounded-2xl">
                <h2 className="text-2xl mb-3 border-b-4 border-gray-400">
                  Ingredients
                </h2>
                <ul>
                  {collectIngredients(singleMeal).map((item, index) => (
                    <li
                      key={index}
                      className="flex justify-between items-center p-2 border-b-2 border-gray-300"
                    >
                      <span>{item.ingredient}</span>
                      <span>{item.measure}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
