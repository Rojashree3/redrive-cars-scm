const params = new URLSearchParams(window.location.search);

const carId = params.get("id");

fetch(`http://localhost:5000/cars/${carId}`)
.then(res => res.json())
.then(car => {

    document.getElementById("carTitle").innerText =
        `${car.year} ${car.model_name.toUpperCase()}`;

    document.getElementById("fuel").innerText =
        `FUEL TYPE: ${car.fuel_type.toUpperCase()}`;

    document.getElementById("transmission").innerText =
        `TRANSMISSION: ${car.transmission.toUpperCase()}`;

    document.getElementById("km").innerText =
        `KILOMETERS DRIVEN: ${Number(car.km_driven).toLocaleString()} KM`;

    document.getElementById("owner").innerText =
        `OWNERSHIP: ${car.owner_type.toUpperCase()}`;

    document.getElementById("price").innerText =
        `₹${Number(car.price).toLocaleString("en-IN")}`;

    document.getElementById("carImage").src =
        `../images/${car.image}`;

    document.getElementById("carImage").alt =
        car.model_name;

})
.catch(err => {
    console.error(err);
});