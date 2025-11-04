import { useState } from "react";

const MyComponent = () => {
  const [name, setName] = useState("guest");
  const [age, setAge] = useState(0);
  const [isStudent, setIsStudent] = useState(false);

  const [count, setCount] = useState(0);
  const updateName = () => {
    setName("Aniko");
  };

  const updateAge = () => {
    setAge(age + 1);
  };

  const toggleStudentStatus = () => {
    setIsStudent(!isStudent);
  };

  const increase = () => {
    setCount(count + 1);
  };

  const descrese = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };
  return (
    <>
      <h1>{count}</h1>

      <button onClick={increase}>+</button>
      <button onClick={reset}>reset</button>
      <button onClick={descrese}>-</button>

      {/* <p>name : {name}</p>

      <button onClick={updateName}>set name </button>

      <p>age : {age}</p>

      <button onClick={updateAge}>increase age </button>

      <p>is student : {isStudent ? "yes" : "no"}</p>

      <button onClick={toggleStudentStatus}>toggle Student Status </button>
    </> */}
    </>
  );
};

export default MyComponent;
