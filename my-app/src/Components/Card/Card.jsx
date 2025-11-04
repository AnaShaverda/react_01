import style from "./Card.module.css";

const Card = () => {
  const myStyle = {
    backgroundColor: "blue",
    color: "white",
  };

  return (
    <>
      <>
        <div className={style.card}>
          <img src="" alt="" />
          <h2 className={style.title}>NAME</h2>
          <h2 style={{ backgroundColor: "yellow" }}>LASTNAME</h2>
          <h2 style={myStyle}>AGE</h2>
        </div>
      </>
    </>
  );
};

export default Card;
