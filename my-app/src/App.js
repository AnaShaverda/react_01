import "./App.css";
import List from "./Components/List/List";
import MyComponent from "./MyComponent/MyComponent";
import ProfilePicture from "./ProfilePicture/ProfilePicture";

function App() {
  const suvs = [
    {
      id: 1,
      name: "Toyota RAV4",
      year: 2021,
      color: "red",
      price: 80000,
      img: "https://cdn-imgix.headout.com/media/images/c9db3cea62133b6a6bb70597326b4a34-388-dubai-img-worlds-of-adventure-tickets-01.jpg?auto=format&w=1222.3999999999999&h=687.6&q=90&ar=16%3A9&crop=faces&fit=crop",
    },
    { id: 2, name: "Honda CR-V", year: 2020, price: 3250000 },
    { id: 3, name: "Ford Escape", year: 2022, price: 8325320000 },
    { id: 4, name: "Hyundai Tucson", year: 2023, price: 8033000 },
    { id: 5, name: "Nissan Rogue", year: 2021, price: 8003300 },
    { id: 6, name: "Mazda CX-5", year: 2022, price: 8000330 },
    { id: 7, name: "Kia Sportage", year: 2023, price: 803000 },
  ];

  const sedans = [
    { id: 1, name: "Toyota Camry", year: 2021 },
    { id: 2, name: "Honda Accord", year: 2020 },
    { id: 3, name: "Hyundai Sonata", year: 2022 },
    { id: 4, name: "Nissan Altima", year: 2023 },
    { id: 5, name: "Kia K5", year: 2022 },
    { id: 6, name: "Mazda 6", year: 2021 },
  ];

  return (
    <div>
      {/* <ProfilePicture />
      <List listItems={suvs} category="suv" /> */}
      <MyComponent />
      {/* <List listItems={sedans} category="sedan" /> */}
    </div>
  );
}

export default App;
