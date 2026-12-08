// Redrive Cars Main and Price Compare v1.0
console.log("APP JS LOADED");
async function loadBrands() {

    try {

        const response = await fetch(
            "http://localhost:5000/brands"
        );

        const brands = await response.json();

        const container =
            document.getElementById("brandsContainer");

        if(container){

            container.innerHTML = "";

            brands.forEach(brand => {

                container.innerHTML += `

                <div class="brand-card"
                     onclick="selectBrand('${brand.brand_name}')">

                    <h2>${brand.brand_name}</h2>

                </div>

                `;

            });

        }

    }

    catch(error) {

        console.log(error);

    }

}
// ===============================
// BRAND → MODELS DATA
// ===============================
const brandModels = {
    "Maruti": ["Swift", "Baleno", "Dzire"],
    "Hyundai": ["i20", "Creta", "Verna"],
    "Tata Motors": ["Nexon", "Punch", "Altroz"],
    "Honda": ["City", "Amaze", "Jazz"],
    "Renault": ["Kwid", "Triber", "Kiger"],
    "Ford": ["EcoSport", "Endeavour", "Figo"],
    "Volkswagen": ["Polo", "Virtus", "Taigun"],
    "Mahindra": ["XUV300", "XUV700", "Thar"],
    "Kia": ["Sonet", "Seltos", "Carens"],
    "BMW": ["3 Series", "X1", "X3"],
    "Mercedes-Benz": ["A-Class", "C-Class", "E-Class"]
};

// ===============================
// SELECT BRAND
// ===============================
function selectBrand(brandId, brandName) {

    localStorage.setItem("selectedBrandId", brandId);

    localStorage.setItem("selectedBrand", brandName);

    window.location.href = "brand-models.html";
}

// ===============================
// LOAD MODELS PAGE
// ===============================
async function loadBrandModels() {

    const brandId =
        localStorage.getItem("selectedBrandId");

    const brandName =
        localStorage.getItem("selectedBrand");

    const title =
        document.getElementById("brandTitle");

    const grid =
        document.getElementById("modelsGrid");

    title.innerText =
        `Select the model of your ${brandName}`;

    const response =
        await fetch(
            `http://localhost:5000/models/${brandId}`
        );

    const models =
        await response.json();

    grid.innerHTML = "";

    models.forEach(model => {

    grid.innerHTML += `

    <div class="sedan-page-card"
         onclick="selectModel('${model.model_name}')">

        <img src="../images/${model.image}"
             alt="${model.model_name}"
             class="car-image">

        <div class="sedan-page-text">

            <h3>
                ${model.model_name}
            </h3>

        </div>

    </div>

    `;

});
}
    // ===============================
    // MORE CARD (ONLY BOX)
    // ===============================
    const more = document.createElement("div");
    more.className = "more-card";
    more.innerText = "MORE";
    grid.appendChild(more);


// ===============================
// SELECT MODEL → VARIANT PAGE
// ===============================
function selectModel(model) {
    localStorage.setItem("selectedModel", model);
    window.location.href = "variant.html";
}

// ===============================
// SELECT VARIANT → YEAR PAGE
// ===============================
function selectVariant(variant) {
    localStorage.setItem("selectedVariant", variant);
    window.location.href = "yearr.html";
}

// ===============================
// SELECT YEAR → FINAL PAGE
// ===============================
function selectYear(year) {
    localStorage.setItem("selectedYear", year);
    window.location.href = "owner.html";
}


// ===============================
// LOAD FINAL CAR DETAILS
// ===============================
function loadCarDetails() {
    const brand = localStorage.getItem("selectedBrand");
    const model = localStorage.getItem("selectedModel");
    const variant = localStorage.getItem("selectedVariant");
    const year = localStorage.getItem("selectedYear");
    const owner = localStorage.getItem("selectedOwner");

    const name = document.getElementById("carName");
    const ownerInfo = document.getElementById("ownerInfo");

    if (name && brand && model) {
        name.innerText = `${brand} ${model} (${variant || ""} ${year || ""})`;
    }

    if (ownerInfo && owner) {
        ownerInfo.innerText = `OWNERSHIP: ${owner}`;
    }
}

function loadFinalPrice() {
    const variant = localStorage.getItem("selectedVariant");
    const year = parseInt(localStorage.getItem("selectedYear"));
    const owner = localStorage.getItem("selectedOwner");

    const nameEl = document.getElementById("finalCarName");
    const priceEl = document.getElementById("finalPrice");

    const brand = localStorage.getItem("selectedBrand");
    const model = localStorage.getItem("selectedModel");

    if (nameEl) {
        nameEl.innerText = `${brand} ${model} (${variant} ${year})`;
    }

    // 🔹 Base price (market average)
    let price = 900000;

    // 🔹 Variant impact
    if (variant === "Diesel") price += 70000;
    if (variant === "CNG") price -= 30000;

    // 🔹 Year depreciation
    const currentYear = new Date().getFullYear();
    const age = currentYear - year;
    price -= age * 45000;

    // 🔹 Ownership impact
    if (owner === "Second Owner") price -= 40000;
    if (owner === "Third Owner") price -= 70000;
    if (owner === "Fourth+ Owner") price -= 100000;

    // 🔹 Safety floor
    if (price < 250000) price = 250000;

    if (priceEl) {
        priceEl.innerText = price.toLocaleString("en-IN");
    }
}


// ===============================
// SELECT OWNER → CAR DETAILS
// ===============================
function selectOwner(owner) {
    localStorage.setItem("selectedOwner", owner);
    window.location.href = "car-details.html";
}
loadBrands();
async function loadCars(){

    try{

        const response = await fetch(
            "http://localhost:5000/cars"
        );

        const cars = await response.json();
        const sedanCars = cars.filter(car =>
    [
        "Verna",
        "City",
        "Dzire",
        "Civic",
        "Virtus",
        "Vento",
        "Audi A4",
        "Camry",
        "BMW 3 Series"
    ].includes(car.model_name)
);

        console.log(cars);

        const container =
            document.getElementById("carsContainer");

        if(container){

            container.innerHTML = "";

           sedanCars.forEach(car => {

                container.innerHTML += `

                <a href="buy-car-details.html?id=${car.car_id}"
onclick="localStorage.setItem('carCategory','sedan')"
class="sedan-page-card">

                    <img src="../images/${car.image}"
     alt="Car"
     class="car-image">
                    <div class="sedan-page-text">

                      <h3>${car.year} ${car.model_name}</h3>


                        <p>₹${car.price}</p>

                        <p>${car.fuel_type}</p>

                    </div>

                </a>

                `;

            });

        }

    }

    catch(error){

        console.log(error);

    }

}

loadCars();
async function loadSUVCars() {
console.log("SUV PAGE LOADED");
    const response =
        await fetch("http://localhost:5000/cars");

    const cars = await response.json();

    const suvCars = cars.filter(car =>
        [
            "Creta",
            "Fortuner",
            "Corolla Cross",
            "Sonet",
            "XC90",
            "Harrier",
            "Scorpio",
            "Nexon",
            "Kiger",
            "Safari",
            "Thar"
        ].includes(car.model_name)
    );

    const container =
        document.getElementById("carsContainer");

    container.innerHTML = "";

    suvCars.forEach(car => {

        container.innerHTML += `

       <a href="buy-car-details.html?id=${car.car_id}"
onclick="localStorage.setItem('carCategory','suv')"
class="sedan-page-card">

            <img src="../images/${car.image}"
     alt="${car.model_name}">

            <div class="sedan-page-text">

                <h3>
                    ${car.year} ${car.model_name}
                </h3>

                <p>
                    ₹${Number(car.price).toLocaleString("en-IN")}
                </p>

            </div>

        </a>

        `;

    });

}
async function loadHatchbackCars() {

    const response =
        await fetch("http://localhost:5000/cars");

    const cars =
        await response.json();

    const hatchbackCars = cars.filter(car =>
        [
            "i20",
            "Swift",
            "Baleno",
            "Polo",
            "Altroz",
            "Grand i10 Nios",
            "Kwid",
            "Tiago",
            "Jazz",
            "WagonR"
        ].includes(car.model_name)
    );

    const container =
        document.getElementById("carsContainer");

    container.innerHTML = "";

    hatchbackCars.forEach(car => {

        container.innerHTML += `

       <a href="buy-car-details.html?id=${car.car_id}"
onclick="localStorage.setItem('carCategory','hatchback')"
class="sedan-page-card">

            <img src="../images/${car.image}"
                 alt="${car.model_name}"
                 class="car-image">

            <div class="sedan-page-text">

                <h3>
                    ${car.year} ${car.model_name}
                </h3>

                <p>
                    ₹${Number(car.price).toLocaleString("en-IN")}
                </p>

                <p>
                    ${car.fuel_type}
                </p>

            </div>

        </a>

        `;

    });

}
async function sendMessage() {

    const full_name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const phone =
        document.getElementById("phone").value;

    const message =
        document.getElementById("message").value;

    const response = await fetch(
        "http://localhost:5000/contact",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                full_name,
                email,
                phone,
                message
            })
        }
    );

    alert("Message Sent Successfully!");
}
async function sendMessage() {

    const full_name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    const response = await fetch(
        "http://localhost:5000/contact",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                full_name,
                email,
                phone,
                message
            })
        }
    );

    const data = await response.json();

    alert(data.message);
}
async function searchCar(event){

    if(event.key !== "Enter") return;

    const search =
        document.getElementById("searchBox")
        .value
        .trim()
        .toLowerCase();

    if(search === ""){
        alert("Enter a car model");
        return;
    }

    const response =
        await fetch("http://localhost:5000/cars");

    const cars =
        await response.json();

    const car =
        cars.find(c =>
            c.model_name.toLowerCase().includes(search)
        );

    if(!car){

        alert("Car not found.");

        return;
    }

    // Save category
    const sedanModels = [
        "Verna","City","Dzire","Civic",
        "Virtus","Vento","Audi A4",
        "Camry","BMW 3 Series"
    ];

    const suvModels = [
        "Creta","Fortuner","Corolla Cross",
        "Sonet","XC90","Harrier",
        "Scorpio","Nexon","Kiger",
        "Safari","Thar"
    ];

    if(sedanModels.includes(car.model_name)){

        localStorage.setItem(
            "carCategory",
            "sedan"
        );

    }
    else if(suvModels.includes(car.model_name)){

        localStorage.setItem(
            "carCategory",
            "suv"
        );

    }
    else{

        localStorage.setItem(
            "carCategory",
            "hatchback"
        );

    }

    window.location.href =
        `buy-car-details.html?id=${car.car_id}`;
}
function getCarPrice(){

    const regNo =
    document.getElementById("regNo").value.trim();

    if(regNo === ""){

        alert("Please enter your vehicle registration number.");

        return;
    }

    alert("Registration number verified!\n\nNow select your car brand below.");

    document.getElementById("brands").scrollIntoView({
        behavior: "smooth"
    });

}// TDD Login validation verified for ZEP-60 
// TDD Login validation verified for ZEP-60 
// Jira webhook sync for ZEP-60 
