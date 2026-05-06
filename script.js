




const products = [
  {
    name: "maggi",
    image: "https://5.imimg.com/data5/SELLER/Default/2025/3/492593444/HQ/QQ/UL/240238439/nestle-maggi-masala-noodles-500x500.png",
    category: "Instant Food",
    safety: "Moderate",
    safeAdditives: ["E100", "E160a"],
    watchAdditives: ["E621"],
    harmfulAdditives: ["E250"]
  },
  {
    name: "biskit",
    category: "Snack",
    safety: "Safe",
    image: "https://st.depositphotos.com/1875851/1968/i/450/depositphotos_19682003-stock-photo-chocolate-cookies.jpg",
    safeAdditives: ["E300"],
    watchAdditives: [],
    harmfulAdditives: []
  },
  {
    name: "namkeen",
    category: "Snack",
    safety: "Moderate",
    image: "https://narayanjigajakwale.in/cdn/shop/files/MixNamkeen_1024x1024.jpg?v=1727509592",
    safeAdditives: ["E160c"],
    watchAdditives: ["E621"],
    harmfulAdditives: []
  },
  {
    name: "toffey",
    category: "Chocolate",
    safety: "Moderate",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTI8ki-pgxTu8tMJDt-Gt2MgYQqom_gna8Gg&s",
    safeAdditives: ["E322"],
    watchAdditives: ["E476"],
    harmfulAdditives: []
  },
  {
    name: "cold drink",
    category: "Beverage",
    safety: "Harmful",
    image: "https://thumbs.dreamstime.com/b/poznan-poland-apr-bottles-global-soft-drink-brands-including-products-coca-cola-company-pepsico-bottles-global-soft-114614636.jpg",
    safeAdditives: [],
    watchAdditives: ["E150d"],
    harmfulAdditives: ["E211"]
  },
  {
    name: "cake",
    category: "Bakery",
    safety: "Moderate",
    image: "https://cdn.giftlaya.com/images/59/907a0fe4-2560-4d87-94e2-ed4b22308702.webp",
    safeAdditives: ["E300"],
    watchAdditives: ["E471"],
    harmfulAdditives: []
  },
  {
    name: "chocolate",
    category: "Sweet",
    safety: "Moderate",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB0mi8fhLcqse4MTMGGXWgg6RqhiNsM1MvFw&s",
    safeAdditives: ["E322"],
    watchAdditives: ["E476"],
    harmfulAdditives: []
  },
  {
    name: "centa fresh",
    category: "Chewing Gum",
    safety: "Moderate",
    image: "https://5.imimg.com/data5/SELLER/Default/2023/1/DI/OF/RA/10942680/center-fresh-spear-mint.jpg",
    safeAdditives: ["E420"],
    watchAdditives: ["E951"],
    harmfulAdditives: []
  },
  {
    name: "kurkure ",
    category: "Snack",
    safety: "Harmful",
    image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/NI_CATALOG/IMAGES/CIW/2026/2/10/5de0159a-ad62-4e69-85d2-7d7ed34ab228_27692_1.png",
    safeAdditives: [],
    watchAdditives: ["E621"],
    harmfulAdditives: ["E627", "E631"]
  },
  {
    name: "colgate",
    category: "Personal Care",
    safety: "Safe",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlTjS1NS8aG3n1G3Bxu0-ocHcsf2Rby9BSCg&s",
    safeAdditives: ["Fluoride"],
    watchAdditives: [],
    harmfulAdditives: []
  },
  {
    name: "sprite",
    category: "Beverage",
    safety: "Harmful",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy-pU9gt0Gehz7a_Busfs_ITJ2Olb8N1sFIg&s",
    safeAdditives: [],
    watchAdditives: ["E330"],
    harmfulAdditives: ["E211"]
  },
  {
    name: "honey",
    category: "Natural",
    safety: "Safe",
    image: "https://www.mahakaalprasad.com/cdn/shop/files/jungleehoney5.jpg?v=1710578030",
    safeAdditives: [],
    watchAdditives: [],
    harmfulAdditives: []
  },
  {
    name: "milk",
    category: "Dairy",
    safety: "Safe",
    image: "https://horizon.com/wp-content/uploads/horizon-organic-reduced-milk-lockup-v2.png",
    safeAdditives: [],
    watchAdditives: [],
    harmfulAdditives: []
  },
  {
    name: "butter",
    category: "Dairy",
    safety: "Moderate",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2RWAWD_PNrmcvlWg5YgT9igufh1EkSdeojw&s",
    safeAdditives: [],
    watchAdditives: ["Saturated Fat"],
    harmfulAdditives: []
  },
  {
    name: "bread",
    category: "Bakery",
    safety: "Moderate",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvSMx5azVyK1Av5jK0JMtBEuGkgtQUNHU0zg&s",
    safeAdditives: ["E300"],
    watchAdditives: ["E282"],
    harmfulAdditives: []
  },
  {
    name: "soda",
    category: "Beverage",
    safety: "Harmful",
    image: "https://shop.jivo.in/wp-content/uploads/Club-soda-1000x1000.jpg",
    safeAdditives: [],
    watchAdditives: [],
    harmfulAdditives: ["High Sugar"]
  },
  {
    name: "energy drink",
    category: "Beverage",
    safety: "Harmful",
    image: "https://cdn.hercampus.com/SH6M70M3/as/995w7c98rck99g2hrrbp5rbw/bestenergydrinks?width=1024&height=1024&fit=cover&auto=webp&dpr=4",
    safeAdditives: [],
    watchAdditives: ["Caffeine"],
    harmfulAdditives: ["High Sugar", "E211"]
  },
  {
    name: "jam",
    category: "Spread",
    safety: "Moderate",
    image: "https://www.quickpantry.in/products/kissan-mixed-fruit-jam-200-g-bottle?srsltid=AfmBOopoyEMfLZqbkynFc5lA2I9Xj-WJjztDkE8luPkhnlB0k5bMUuvj",
    safeAdditives: ["E440"],
    watchAdditives: ["High Sugar"],
    harmfulAdditives: []
  },
  {
    name: "jelly",
    category: "Dessert",
    safety: "Moderate",
    image: "https://shadanigroup.com/cdn/shop/files/Main_Jelly_Jelly-12.jpg?v=1741753515",
    safeAdditives: ["E406"],
    watchAdditives: ["Artificial Color"],
    harmfulAdditives: []
  },
  {
    name: "protein powder",
    category: "Health Snack",
    safety: "Moderate",
    image: "https://www.bbassets.com/media/uploads/p/l/40237463_1-optimum-nutrition-performance-whey-protein-powder-chocolate-milkshake-flavour.jpg",
    safeAdditives: ["E322"],
    watchAdditives: ["Artificial Sweetener"],
    harmfulAdditives: []
  }
];





function searchProduct(){
 let value = document.getElementById("searchbox").value.toLowerCase();

 if (value === "") {
  alert("Type Your Product Name");
  return;
 }

 localStorage.setItem("search", value);
 window.location.href = "result.html";
}


function showResult(){
  let search = localStorage.getItem("search");

  if (search) {
    search = search.toLowerCase();

    let result = products.find(p =>
      p.name.toLowerCase().includes(search)
    );

    if (result) {
      document.getElementById("product-img").src = result.image;
      document.getElementById("product-name").innerText = result.name;
      document.getElementById("category").innerText = "Category: " + result.category;
      document.getElementById("safety").innerText = "Safety: " + result.safety;

      document.getElementById("safeData").innerText =
        result.safeAdditives.join(", ");

      document.getElementById("watchData").innerText =
        result.watchAdditives.join(", ");

      document.getElementById("harmData").innerText =
        result.harmfulAdditives.join(", ");
    } else {
      document.getElementById("product-name").innerText = "Product Not Found";
    }
  }
}