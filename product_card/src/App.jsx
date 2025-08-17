import ProductCard  from "./Components/ProductCard";

const myProducts = [
  { 
    id: 1,
    image: "https://www.mobiledokan.com/media/vivo-v40-nebula-purple-lotus-purple-official-image.webp",
    name: "VIVO V40",
    price: "$299.99",
    description: "Strong RAM, long battery, fast charging, IP68/69"
  },

    { 
    id: 2,
    image: "https://www.mobiledokan.com/media/vivo-v50-starry-blue-official-image_1.webp",
    name: "VIVO V50",
    price: "$399.99",
    description: "ZEISS camera, 6,000 mAh, OIS, fast charging, IP68/69"
  },

    { 
    id: 3,
    image: "https://www.mobiledokan.com/media/vivo-x200-natural-green-aurora-green-official-image.webp",
    name: "VIVO X200",
    price: "$899.99",
    description: "Dimensity 9400, triple ZEISS camera, 90 W charging"
  },

    { 
    id: 4,
    image: "https://www.mobiledokan.com/media/vivo-v40-lite-emerald-green-official-image_1.webp",
    name: "VIVO V40 Lite",
    price: "$249.99",
    description: "5,000 mAh battery with 44 W fast charging, triple-camera setup"
  },

    { 
    id: 5,
    image: "https://www.mobiledokan.com/media/vivo-x200-pro-blue-official-image.webp",
    name: "VIVO X200 Pro",
    price: "$999.99",
    description: "Dimensity 9400, flagship cameras, wired & wireless charging, Armor Glass"
  },

    { 
    id: 6,
    image: "https://www.mobiledokan.com/media/vivo-x200-ultra-silver-official-image.webp",
    name: "VIVO X200 Ultra",
    price: "$1199.99",
    description: "Snapdragon 8 Elite, 200 MP camera, Photographer Kit, premium photography features"
  },

] 

function App() {
  return (
    <div className="myContainer">
      {myProducts.map((product) => (
        <ProductCard 
        key = {product.id}
        image = {product.image}
        name = {product.name}
        price = {product.price}
        description = {product.description}
        />

      ) )}

    </div>

    )
}



export default App;