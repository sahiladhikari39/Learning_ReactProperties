function Card(props){
    return (
        <div className="cardDetail">
            <h2>{props.name}</h2>
            <img src={props.img} />
            <p>{props.num}</p>
            <p>{props.email}</p>
        </div>
    );
}

export default Card;