
const products = [
    {
        image: "images/frame 30894.png",
        title: "Teak Dining Table",
        desc: "A sleek dining table designed for modern homes with a natural woods finish",
    },
    {
        image: "images/frame 30886.png",
        title: "TeakDining Table",
        desc: "A sleak teak chest draws designed for modern homes ith a natural wood finish.",

    },
    {
        image: "images/f9c563df-66c8-44a4-81a2-db64037a65cf-removebg-preview 1.png",
        title: "Teak Dressers & Mirrors",
        desc: "Crafted from solid teak woods,this coffee table adds timeless charm for your living room.",

    }
];

let index = 0;

function updateProduct() {
    document.getElementById("pImage").src = products[index].image;
    document.getElementById("pTitle").innerText = products[index].title;
    document.getElementById("pDesc").innerText = products[index].desc;

    index = (index + 1) % products.length;
}

updateProduct();                // show the first product
setInterval(updateProduct, 3000);   // change every 3 seconds


const product = [
    {
        image: "images/frame 30894.png",
        title: "Teak Dining Table",
        desc: "A sleek dining table designed for modern homes with a natural woods finish",
    },
    {
        image: "images/f9c563df-66c8-44a4-81a2-db64037a65cf-removebg-preview 1.png",
        title: "Teak Dressers & Mirrors",
        desc: "Crafted from solid teak woods,this coffee table adds timeless charm for your living room.",

    },
    {
        image: "images/frame 30886.png",
        title: "TeakDining Table",
        desc: "A sleak teak chest draws designed for modern homes ith a natural wood finish.",

    },
];

let indexes = 0;

function updateProducts() {
    document.getElementById("pimage").src = product[indexes].image;
    document.getElementById("ptitle").innerText = product[indexes].title;
    document.getElementById("pdesc").innerText = product[indexes].desc;

    indexes = (indexes + 1) % product.length;
}

updateProducts();                // show the first product
setInterval(updateProducts, 3000);   // change every 3 seconds

const Product = [
    {
        image: "images/frame 30886.png",
        title: "TeakDining Table",
        desc: "A sleak teak chest draws designed for modern homes ith a natural wood finish.",

    },
    {
        image: "images/frame 30894.png",
        title: "Teak Dining Table",
        desc: "A sleek dining table designed for modern homes with a natural woods finish",
    },
    {
        image: "images/f9c563df-66c8-44a4-81a2-db64037a65cf-removebg-preview 1.png",
        title: "Teak Dressers & Mirrors",
        desc: "Crafted from solid teak woods,this coffee table adds timeless charm for your living room.",

    }
];

let num = 0;

function updateProductes() {
    document.getElementById("pImages").src = Product[num].image;
    document.getElementById("pTitles").innerText = Product[num].title;
    document.getElementById("pDescrip").innerText = Product[num].desc;

    num = (num + 1) % Product.length;
}

updateProductes();                // show the first product
setInterval(updateProductes, 3000);   // change every 3 seconds

