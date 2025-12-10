function Card({img,h2,phone}) {
  return (
    <>
      <div className="container">
        <div className="image-container">
            <img src={img} alt="Kilimanjaro mountain" />
        </div>        
        <h2>{h2}</h2>
        <div className="age">
            <img className="icon" src="../src/images/phone-call.png" alt="Phone icon" />
            <span>{phone}</span>
        </div>
      </div>
        <hr />
    </>
  );
}

export default Card;
