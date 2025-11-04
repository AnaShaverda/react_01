import styles from "./List.module.css";

const List = ({ listItems, category }) => {
  const sortedByName = [...listItems].sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  const sortedByNameReverse = [...listItems].sort((a, b) =>
    b.name.localeCompare(a.name)
  );

  const sortedByYearAsc = [...listItems].sort((ac, bc) => ac.year - bc.year);

  const sortedByYearDesc = [...listItems].sort((ac, bc) => bc.year - ac.year);

  const sortBuyPriceAsc = [...listItems].sort((a, b) => b.price - a.price);

  const listItem = sortBuyPriceAsc.map((listItem) => (
    <li key={listItem.id}>
      {listItem.name}-{listItem.year}-{listItem.price}
      {/* <img src={listItem.img} alt={listItem.name} className={styles.img} /> */}
    </li>
  ));

  return (
    <>
      <h1>{category}</h1>
      <ol>{listItem}</ol>
    </>
  );
};

export default List;
