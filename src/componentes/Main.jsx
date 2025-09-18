import "../css/main.css";
import RestaurantList from "./RestaurantList.jsx";

function Main() {
  return (
    <main>
      <div className="h1main">
        <h1>
          <span>Escolha um restaurante</span>
        </h1>
      </div>

      <RestaurantList />
    </main>
  )
}

export default Main;
