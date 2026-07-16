/*==================================================
PRIMENEST DETAIL JS
CLEAN VERSION
==================================================*/


const params = new URLSearchParams(window.location.search);

const propertyId = Number(params.get("id"));



const property = properties.find(item => item.id === propertyId);



if(!property){

    window.location.href = "properties.html";

}






/*==============================
HELPERS
==============================*/


function setText(id,value){

    const element = document.getElementById(id);

    if(element){

        element.textContent = value ?? "";

    }

}




function formatPrice(price){

    return new Intl.NumberFormat("tr-TR").format(price);

}







/*==============================
PAGE INFO
==============================*/


document.title = 
`${property.title} | PrimeNest`;



setText(
"propertyTitle",
property.title
);



setText(
"propertyLocation",
`${property.city} / ${property.district}`
);



setText(
"propertyPrice",
"₺" + formatPrice(property.price)
);



setText(
"propertyCategory",
property.category
);



setText(
"propertyDescription",
property.description
);








/*==============================
FEATURES
==============================*/


setText(
"propertyBedrooms",
property.bedrooms
);



setText(
"propertyBathrooms",
property.bathrooms
);



setText(
"propertyGarage",
property.garage
);



setText(
"propertyArea",
property.area + " m²"
);








/*==============================
INFO
==============================*/


setText(
"propertyType",
property.type
);



setText(
"propertyYear",
property.year
);



setText(
"propertyCity",
property.city
);



setText(
"propertyDistrict",
property.district
);








/*==============================
RATING
==============================*/


setText(
"propertyRating",
property.rating
);



setText(
"propertyReview",
"(248 değerlendirme)"
);









/*==============================
MAIN IMAGE
==============================*/


const mainImage =
document.getElementById("mainImage");



if(mainImage){

    mainImage.src = property.image;

}









/*==============================
GALLERY
==============================*/


const gallery =
document.getElementById("thumbnailGallery");



if(gallery){


    gallery.innerHTML="";



    const images =
    property.gallery || [property.image];



    images.forEach((image,index)=>{


        const img =
        document.createElement("img");



        img.src=image;

        img.className="thumb";



        if(index===0){

            img.classList.add("active");

        }




        img.onclick=()=>{


            document
            .querySelectorAll(".thumb")
            .forEach(item=>{

                item.classList.remove("active");

            });



            img.classList.add("active");


            if(mainImage){

                mainImage.src=image;

            }


        };



        gallery.appendChild(img);



    });


}









/*==============================
AGENT
==============================*/


const agentImage =
document.getElementById("agentImage");



if(agentImage){

    agentImage.src =
    "https://randomuser.me/api/portraits/men/32.jpg";

}



setText(
"agentName",
"Ahmet Yılmaz"
);



setText(
"agentTitle",
"Luxury Gayrimenkul Danışmanı"
);










/*==============================
MAP
==============================*/


const map =
document.querySelector(".map-box iframe");



if(map){

    map.src =
    `https://www.google.com/maps?q=${property.city}&output=embed`;

}









/*==============================
WHATSAPP
==============================*/


const whatsapp =
document.querySelector(".secondary-btn");



if(whatsapp){


    whatsapp.href =
    `https://wa.me/905555555555?text=${encodeURIComponent(
    property.title + " ilanı hakkında bilgi almak istiyorum."
    )}`;


}










/*==============================
SIMILAR
==============================*/


const similar =
document.getElementById("similarProperties");



if(similar){



const list =
properties
.filter(item =>
item.id !== property.id &&
item.type === property.type
)
.slice(0,3);





list.forEach(item=>{


similar.innerHTML += `

<article class="property-card">


<div class="property-image">


<img src="${item.image}">


</div>



<div class="property-body">


<div class="property-price">

₺${formatPrice(item.price)}

</div>



<h3>

${item.title}

</h3>



<div class="location">

<i class="fa-solid fa-location-dot"></i>

${item.city} / ${item.district}

</div>



<a href="property-detail.html?id=${item.id}"

class="detail-btn">

Detayları İncele

</a>



</div>


</article>


`;

});


}








/*==============================
PAGE READY
==============================*/


console.log(
"PrimeNest Detail Loaded",
property
);