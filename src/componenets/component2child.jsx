

export default function Card(props) {
    function removeItem(removeid){
        props.onRemove(removeid);
    }
    return(
        <div className="Content-part">
            <div>
                <p>{props.id + 1}. {props.value}</p>
            </div>
            <button className="btn-second" onClick={() => {removeItem(props.id)}}>
                remove
            </button>
        </div>
    );
}