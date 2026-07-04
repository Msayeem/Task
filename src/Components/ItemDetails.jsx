import React from 'react';

const ItemDetails = ({items}) => {

const totalPrice=items.reduce((sum, item)=> sum+Number(item.price), 0)

  const mostExpensive = items.reduce((max, item) =>
        Number(item.price) > Number(max.price) ? item : max
    , items[0]);
    return (
        <div>
             <div className=" font-semibold ml-2 my-2">
                Total Price: ${totalPrice}
            </div>

  <div className="p-2 my-4 border rounded font-semibold">
                    Most expensive: {mostExpensive.name} — ${mostExpensive.price}
                </div>
        </div>
    );
};

export default ItemDetails;