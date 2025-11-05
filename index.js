let bagItem = [];

let displayBagItemCount = () => {
    let bagItemCount = document.querySelector('.bagItemCount');
    if (bagItem.length > 0) {
        bagItemCount.innerText = bagItem.length;
        bagItemCount.style.visibility = 'visible';
    } else {
        bagItemCount.style.visibility = 'hidden';
    }
}

let addToBag = (itemId) => {
    // console.log('added')
    bagItem.push(itemId)
    displayBagItemCount();

    localStorage.setItem('bagItem',JSON.stringify(bagItem));
}

let displayProductItem = () => {

    let itemsContainer = document.getElementsByClassName('itemsContainer')[0];

    if(!itemsContainer){
        return;
    }

    let innerHtml = '';

    items.map((item) => {
        innerHtml += `
        <div class="itemBox">
            <div class="itemImg">
                <img src="${item.image}" />
                <div class="itemRate_Sale">
                    <span class="itemRating">${item.rating.stars} <i
                            class="fa-solid fa-star"></i></span>
                    <span class="itemSale">${item.rating.count}k</span>
                </div>
            </div>
            <div class="itemDetails">
                <div class="companyName">${item.company}</div>
                <div class="itemDes">${item.item_name}
                </div>
                <div class="itemPrice">
                    <span class="currentPrice">₹ ${item.current_Price}</span>
                    <span class="originalPrice">₹ ${item.original_Price}</span>
                    <span class="discount">(${item.discount_Percentage} % OFF)</span>
                </div>
                <button onclick="addToBag(${item.id})">Add to Cart</button>
            </div>
        </div>
    `;
    })
    itemsContainer.innerHTML = innerHtml;
}
onLoad()

function onLoad(){
    let bagItemStr=localStorage.getItem('bagItem');
    bagItem=bagItemStr?JSON.parse(bagItemStr):[];
    displayBagItemCount()
    displayProductItem()
}



// let itemProduct={
//     itemImg:'images/product/1.avif',
//     itemRate_Sale:{
//         itemRating:4.1,
//         itemSale:1.3
//     },
//     companyName:'',
//     itemDes:'',
//     itemPrice:{
//         currentPrice:1345,
//         originalPrice:5599,
//         discount:76
//     }
// }

// itemsContainer.innerHTML=`
// <div class="container">
//                 <div class="itemBox">
//                     <div class="itemImg">
//                         <img src="${itemProduct.itemImg}" />
//                         <div class="itemRate_Sale">
//                             <span class="itemRating">${itemProduct.itemRate_Sale.itemRating} <i class="fa-solid fa-star"></i></span>
//                             <span class="itemSale">${itemProduct.itemRate_Sale.itemSale}k</span>
//                         </div>
//                     </div>
//                     <div class="itemDetails">
//                         <div class="companyName">${itemProduct.companyName}</div>
//                         <div class="itemDes">${itemProduct.itemDes}
//                         </div>
//                         <div class="itemPrice">
//                             <span class="currentPrice">₹ ${itemProduct.itemPrice.currentPrice}</span>
//                             <span class="originalPrice">₹ ${itemProduct.itemPrice.originalPrice}</span>
//                             <span class="discount">(${itemProduct.itemPrice.discount} % OFF)</span>
//                         </div>
//                         <button>Add to Cart</button>
//                     </div>
//                 </div>
//             </div>`;