import GoodsCard from "./components/GoodsCard";
import "./styles.css";

const goods = [
  { id: 1, name: "Leonardo Da Vinci - Salvator Mundi", price: 400000000, image: process.env.PUBLIC_URL + "davinci.jpg" },
  { id: 2, name: "Vincent van Gogh - Irises", price: 53900000, image: process.env.PUBLIC_URL + "vangogh.jpg" },
  { id: 3, name: "Claude Monet - Meules", price: 139400000, image: process.env.PUBLIC_URL + "monet.jpg" },
  { id: 4, name: "Jackson Pollack - Number 31, 1950", price: 250000000, image: process.env.PUBLIC_URL + "pollack.jpg" },
  { id: 5, name: "Mark Rothko - Orange, red, yellow", price: 121800000, image: process.env.PUBLIC_URL + "rothko.jpg" },
  { id: 6, name: "Paul Cezanne - The card players", price: 357800000, image: process.env.PUBLIC_URL + "cezanne.jpg" },
  { id: 7, name: "Pierre-Auguste Renoir - Bal du moulin de la Galette", price: 192100000, image: process.env.PUBLIC_URL + "renoir.jpg" },
  { id: 8, name: "Pablo Picasso - Les Noces de Pierrette", price: 128100000, image: process.env.PUBLIC_URL + "picasso.jpg" },
  { id: 9, name: "Titian - Diana and Callisto", price: 100600000, image: process.env.PUBLIC_URL + "titian.jpg" },
  { id: 10, name: "Gustav Klimt - Adele Bloch-Bauer I", price: 215600000, image: process.env.PUBLIC_URL + "klimt.jpg" },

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