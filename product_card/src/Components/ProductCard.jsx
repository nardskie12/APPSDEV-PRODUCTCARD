const ProductCard = ({ image, name, price, description}) => {
    const handleBuyNow = () => {
        console.log(`Buying ${name} for $${price}`);
    };

    return (
        <div className="myProduct">
            <img src={image} alt={name} className="myImage"/>
            <h2 className="myName">{name}</h2>
            <p className="myPrice">{price}</p>
            <p className="myDesc">{description}</p>
            <button className="myButton" onClick={handleBuyNow}>Buy</button>
        </div>
    )
}

export default ProductCard;