import {uselocation} from 'react-router-dom'

function Product(){
    const {state} = uselocatio()

    if (!state) {
        return <h2>Товапне найден</h2>
    }

    return(
        <>
        <div className='product'>
            <img scr={state.image} alt="" />

            <h1>{state.name}</h1>
            <h2>{state.price}</h2>
        </div>
        </>
    )
}


export default Product