export default function IngredientsList(props) {
    return (
        <section>
            <div className="list-header">
                <h2>Ingredients on hand:</h2>
                {/* The Clear button we added */}
                <button className="clear-btn" onClick={props.clear}>Clear List</button>
            </div>
            
            <ul className="ingredients-list" aria-live="polite">
                {props.ingredients.map(ingredient => (
                    <li key={ingredient}>{ingredient}</li>
                ))}
            </ul>

            {/* Changed from > 3 to > 0 so the button stays visible */}
            {props.ingredients.length > 0 && (
                <div className="get-recipe-container">
                    <div>
                        <h3>Ready for a recipe?</h3>
                        <p>Generate a recipe from your list of ingredients.</p>
                    </div>
                    <button onClick={props.getRecipe}>Get a recipe</button>
                </div>
            )}
        </section>
    )
}