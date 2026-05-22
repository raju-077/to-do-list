import { useState, useEffect } from 'react';
import Card from './component2child';
export default function Main() {
    const [typetext,settype] = useState("");
    const [count,setcount] = useState([]);
    function handleSubmit(event) {
        event.preventDefault();
        setcount([...count, typetext]);    
        settype("");
    }
    function textChange(event){
        settype(event.target.value);
    }
    function handleDelete(id){
        const newCount = count.filter((item, index) => index !== id);
        setcount(newCount);
    }
    return (
       <main className="main-first">
            <section className="main-part">
                <h1>Welcome to TO-DO-LIST</h1>
                <form onSubmit={handleSubmit}>
                <div className="main-container">
                    <div className='main-subpart1'>
                        <input type="text"  onChange={textChange} value={typetext}   placeholder="enter here..." required/>
                    </div>
                    <div className="main-subpart2">
                        <button className='btn-first' type="submit">Add</button>
                    </div>
                </div>
                </form>
                <div className="main-content">
                    {count.map((item,index) => <Card key={index} value={item} id={index} onRemove={handleDelete}/>)}
                </div>
            </section>
       </main>
    );
}