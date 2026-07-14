let cart = [];
const buttons = document.querySelectorAll(".add-to-cart");
const count = document.getElementById("cart-count");
const finishOrder = document.getElementById("finish-order");

buttons.forEach(button => {
    button.addEventListener("click", function () {
        const product = {
            name: this.dataset.name,
            price: Number(this.dataset.price)
        };

        cart.push(product);
        count.textContent = cart.length;
        alert("تمت إضافة المنتج إلى سلة المشتريات");
    });

});

finishOrder.addEventListener("click", function () {
    if (cart.length === 0) {
        alert("السلة فارغة");

        return;

    }

    let invoiceNumber = "NF-" + Date.now();

    let message = "🧾 فاتورة رقم: " + invoiceNumber + "%0A%0A";

    let total = 0;

    cart.forEach(function(item, index){

        message += (index + 1) + "- " + item.name + "%0A";

        message += "السعر: " + item.price + " د.ل%0A%0A";

        total += item.price;

    });

    message += "💰 الإجمالي: " + total + " د.ل";

    window.open("https://wa.me/218925852000?text=" + message);

});
