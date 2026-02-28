
$(document).ready(function() {
    var cart = localStorage.getItem('cart');
    cart = cart ? JSON.parse(cart) : [];

    var cartItemsContainer = $("#cart-items");
    var totalPayment = 0;

    cart.forEach(function(item, index) {
        var itemTotal = item.price * item.quantity;
        totalPayment += itemTotal;

        var cartItemHtml = `
            <div class="box">
              <div class="coffee">
                <i class='bx bxs-coffee-bean'></i>
                <i class='bx bxs-coffee-bean'></i>
                <i class='bx bxs-coffee-bean'></i>
                <i class='bx bxs-coffee-bean'></i>
                <i class='bx bxs-coffee-bean'></i>
              </div>
              <p><strong>${item.name}</strong></p>
              <p>Price: ${item.price} dh</p>
              <p>Quantity: ${item.quantity}</p>
              <p>Total: ${itemTotal} dh</p>
              <button class="btn btn-delete delete-item" data-index="${index}"><i class='bx bx-trash'></i> Delete</button>
            </div>
        `;
        
        cartItemsContainer.append(cartItemHtml);
    });

    $("#total-payment").text(totalPayment + " dh");

    $(".delete-item").click(function() {
        var itemIndex = $(this).data("index");
        cart.splice(itemIndex, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        location.reload();
    });

    updateCartCount();

    function updateCartCount() {
        var itemCount = cart.reduce((total, item) => total + item.quantity, 0);
        $("#cart-count").text(itemCount);
        $("#cart-count").css({
            "border-radius": "40%",
            "background-color": "#C9A46F",
            "color": "black",
            "font-size": "1rem",
            "font-weight": "600",
            "padding-right": "0.3rem",
            "padding-left": "0.3rem",
        }).hover(
            function() {
                $(this).css("background-color", "#5E3B2C");
                $(this).css("color", "#C9A46F");
            },
            function() {
                $(this).css("background-color", "#C9A46F");
                $(this).css("color", "black");
            }
        );
    }
    $("#checkout-button").click(function() {
        if (cart.length === 0) {
            alert("Your cart is empty. Please add items to your cart before checking out.");
        } else {
            
            alert("Proceeding to checkout...");
            
        }
    });
    $("#cancel-button").click(function() {
        if (confirm("Are you sure you want to cancel the order and clear the cart?")) {
            localStorage.removeItem('cart');
            location.reload();
        }
    });
});
