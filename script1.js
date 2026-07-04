let h1 = document.querySelector("h1");

h1.addEventListener("click", function (e) {
    console.log(e);
});

function carDetails(carName, cb) {
    setTimeout(() => {
        console.log(carName);
        cb({ carName, qtn: 10, price: 2000000 });
    }, 4000);
}

function ModalDetails(carName, cb) {
    setTimeout(() => {
        console.log(carName);
        cb(["Thar", "XUV 700", "XUV 500", "XUV 300"]);
    }, 2000);
}

function price(cName, cb) {
    setTimeout(() => {
        console.log(cName);
        cb({ thar: 200000, Xuv: 200000 });
    }, 2000);
}

carDetails("Mahindra", function (main) {
    console.log(main);

    ModalDetails(main.carName, function (modal) {
        console.log(modal);

        price(modal[0], function (p) {
            console.log(p);
        });
    });
});