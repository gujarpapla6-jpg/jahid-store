function sendOrder() {
    var name = document.getElementById("name").value;
    var phone = document.getElementById("phone").value;
    var product = document.getElementById("product").value;
    var quantity = document.getElementById("quantity").value;
    var address = document.getElementById("address").value;

    if(name === "" || phone === "" || product === "" || quantity === "" || address === "") {
        alert("Please fill all fields");
        return;
    }

    var message = "New Order%0A%0A" +
                  "Name: " + name + "%0A" +
                  "Phone: " + phone + "%0A" +
                  "Product: " + product + "%0A" +
                  "Quantity: " + quantity + "%0A" +
                  "Address: " + address;

    var whatsappNumber = "917690045587"; // apna number likho

    window.open("https://wa.me/" + whatsappNumber + "?text=" + message);
}
