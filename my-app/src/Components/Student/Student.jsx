// const Student = (props) => {
//   return (
//     <>
//       <div>
//         <p>name:{props.name}</p>
//         <p>age:{props.age}</p>
//         <p>isStudent:{props.isStudent ? "Yes" : "NO"}</p>
//       </div>
//     </>
//   );
// };

// export default Student;

const Student = ({ name, age, isStudent }) => {
  return (
    <>
      <div>
        <p>name:{name}</p>
        <p>age:{age}</p>
        <p>isStudent:{isStudent ? "Yes" : "NO"}</p>
      </div>
    </>
  );
};

export default Student;
