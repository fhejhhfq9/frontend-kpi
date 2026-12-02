import GoodsCard from "./components/GoodsCard";
import "./styles.css";

import davinci from "./images/davinci.jpg";
import vangogh from "./images/vangogh.jpg";
import monet from "./images/monet.jpg";
import pollack from "./images/pollack.jpg";
import rothko from "./images/rothko.jpg";
import cezanne from "./images/cezanne.jpg";
import renoir from "./images/renoir.jpg";
import picasso from "./images/picasso.jpg";
import titian from "./images/titian.jpg";
import klimt from "./images/klimt.jpg";

const goods = [
  { id: 1, name: "Leonardo Da Vinci - Salvator Mundi", price: 400000000, image: davinci },
  { id: 2, name: "Vincent van Gogh - Irises", price: 53900000, image: vangogh },
  { id: 3, name: "Claude Monet - Meules", price: 139400000, image: monet },
  { id: 4, name: "Jackson Pollack - Number 31, 1950", price: 250000000, image: pollack },
  { id: 5, name: "Mark Rothko - Orange, red, yellow", price: 121800000, image: rothko },
  { id: 6, name: "Paul Cezanne - The card players", price: 357800000, image: cezanne },
  { id: 7, name: "Pierre-Auguste Renoir - Bal du moulin de la Galette", price: 192100000, image: renoir },
  { id: 8, name: "Pablo Picasso - Les Noces de Pierrette", price: 128100000, image: picasso },
  { id: 9, name: "Titian - Diana and Callisto", price: 100600000, image: titian },
  { id: 10, name: "Gustav Klimt - Adele Bloch-Bauer I", price: 215600000, image: klimt },
];

function App() {
  return (
    <>
      <h1>Art Gallery</h1>
      <div className="gallery">
        {goods.map((item) => (
          <GoodsCard
            key={item.id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </>
  );
}

export default App;