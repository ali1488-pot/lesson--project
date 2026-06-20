function Card ({product}) {
    return (
        <>
        <div className="card">
            <img scr={product.image} alt="" />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
        </div>
        </>
    )
}

export default Card;