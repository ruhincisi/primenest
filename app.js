/*==========================================
PRIMENEST APP
==========================================*/


const propertyContainer = document.getElementById("propertyContainer");



function formatPrice(price){

    return new Intl.NumberFormat("tr-TR").format(price);

}






function createPropertyCard(property){

return `

<article class="property-card">



    <div class="property-image">


        <a href="property-detail.html?id=${property.id}">


            <img 
            src="${property.image}" 
            alt="${property.title}">


        </a>



        ${
            property.featured
            ? `<span class="badge premium">Premium</span>`
            : ``
        }




        <button
        class="favorite-btn"
        data-id="${property.id}">


            <i class="fa-regular fa-heart"></i>


        </button>



    </div>






    <div class="property-body">



        <div class="property-price">

            ₺${formatPrice(property.price)}

        </div>





        <h3>

            ${property.title}

        </h3>






        <div class="location">


            <i class="fa-solid fa-location-dot"></i>


            ${property.city} / ${property.district}



        </div>








        <div class="property-features">



            <span>

                <i class="fa-solid fa-bed"></i>

                ${property.bedrooms}+1


            </span>





            <span>

                <i class="fa-solid fa-bath"></i>

                ${property.bathrooms}


            </span>





            <span>

                <i class="fa-solid fa-expand"></i>

                ${property.area} m²


            </span>





            <span>

                <i class="fa-solid fa-car"></i>

                ${property.garage}


            </span>




        </div>








        <a

        href="property-detail.html?id=${property.id}"

        class="detail-btn">


            Detayları İncele


        </a>






    </div>





</article>

`;

}








function renderProperties(list){


    if(!propertyContainer) return;



    propertyContainer.innerHTML = "";



    list.forEach(property=>{


        propertyContainer.innerHTML += createPropertyCard(property);


    });


}







renderProperties(properties);