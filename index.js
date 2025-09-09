

let API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/list"
let resault = document.querySelector(".resault")
async function getusers1() {
    try {
        const res = await fetch(API)
        const dada = await res.json()
        console.log(dada);
        resault.innerHTML = dada.map((item) => {
            return `
              <div class="fatima">       
<img src="${item.image}" alt="">
<div class="card  ">
             <h5>${item.title}</h5>
            <p>${item.price}</p>
            
</div>
<div class="card2">
            <button class="update">update</button>
<button class="delete">delete</button>

    </div>        

          </div> `
        }).join("")
    } catch (error) {
        console.log(error);
    }
}
getusers1()

let API1 = "https://dummyjson.com/products"
 let resault1 = document.querySelector(".resault1")
async function getusers2() {
    try {
        const res = await fetch(API1)
        const dada = await res.json()
        console.log(dada);
         resault1.innerHTML = ''
        resault1.innerHTML = dada.
products.map((item, index) => {
            return `
              <div class="fatima1">       
<img src="${item.thumbnail}" alt="">
<div class="card1  ">
             <h5>${item.title} </h5>
            <p>${item.price}</p>
             <div class="robia">
    <h4>12%</h4>
</div>
            
</div>
<div class="card4">
            <button class="update">update</button>


    </div>        

          </div> `
        }).join("")
    } catch (error) {
        console.log(error);
    }
}
getusers2()



// thumbnail
//<img src="${item.images[0].endsWith("3.webp") ? "https://png.pngtree.com/png-vector/20190820/ourmid/pngtree-no-image-vector-illustration-isolated-png-image_1694547.jpg" : item.images[0]}" alt="">
