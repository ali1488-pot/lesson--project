import {useState} from 'react'
import { products } from '../data'
import Card from '../components`/Card'

function Shop (){
    const [search,setSearch] = useState("")
    const [selected, setSelected] = useState(null)

    const filtered = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
    );

    return(
        <>
         <div className='page'>
            <h1>магазин</h1>
            <input
            placeholder='Поиск...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />

         <div className="grid">
            {filtered.map((item) =>(
                <div key={item.id} onClick={() => setSelected(item)}>
                <Card product={item}/>
                </div>
            ))}
         </div>

         {selected && (
            <div className='modal'>
                <div className="modal-content">
                    <img src={selected.image} alt=""/>
                    <h2>{selected.name}</h2>
                    <p>{selected.price}$</p>
                    
                <button onClick={() => setSelected(null)}>
                    Закрыть 
                </button>
                
               </div>
               
            </div>
         )}
    </div>

        </>
    )
}