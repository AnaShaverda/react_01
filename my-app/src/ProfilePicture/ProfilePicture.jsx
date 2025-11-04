import myPicture from "../assets/react.png";

const ProfilePicture = () => {
  const handleClick = (event) => {
    event.target.style.display = "none";
  };

  const handleBtnClick = (e) => {
    e.target.textContent = "CLICKED BTN";
  };
  return (
    <>
      <img src={myPicture} alt="" onClick={(event) => handleClick(event)} />

      <button onClick={(e) => handleBtnClick(e)}>click me</button>
    </>
  );
};

export default ProfilePicture;
