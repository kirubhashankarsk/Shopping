import React from 'react';
const [value,setValue]=useState([]);
function Expense(){
    return(
        <div>
            <h1>Expense tracker</h1>
            Id:<input type="text" placeholder='Enter the Expense Id' />
            Expense:<input type="text" placeholder='Enter the Expenses' />
            Category:<input type="text" placeholder='Enter the category' />
            Price:<input type="text" placeholder='Enter the price' />
            <button onClick={value}>GET</button>
            <button onclick ={value}>PUT</button>
            <button onclick={value}>POST</button>
            <button onclick={value}>UPDATE</button>
        </div>
    )
}
export default Expense