export default function Section(props) {
  return (
    <>
      {props.item.length > 0 && (
        <section className="section">
          <h2>Ingredients on hand:</h2>
          <ul className="ls">{props.listed}</ul>
          {props.item.length >= 4 ? (
            <div className="popup">
              <div ref={props.ref}>
                <h2>Ready for a recipe?</h2>
                <p>Generate a recipe from your list of ingredients</p>
              </div>
              <button className="getrec" onClick={props.getrecipe}>Get a recipe</button>
            </div>
          ) : null}
        </section>
      )}
    </>
  );
}
