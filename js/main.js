document.querySelector('#search-icon').onclick = () => {
  document.querySelector('.search-box').classList.toggle('active');
};

document.getElementById('search-input').addEventListener('input', function(event) {
  searchCoffees(event.target.value);
});

document.querySelector('.search-box button').addEventListener('click', function() {
  var searchTerm = document.getElementById('search-input').value;
  searchCoffees(searchTerm);
});

function searchCoffees(searchTerm) {
  var coffeeCards = document.getElementsByClassName('card');
  for (var i = 0; i < coffeeCards.length; i++) {
      var coffeeName = coffeeCards[i].getElementsByClassName('card-title')[0].innerText;
      if (coffeeName.toLowerCase().indexOf(searchTerm.toLowerCase()) !== -1) {
          coffeeCards[i].classList.remove('hidden');
      } else {
          coffeeCards[i].classList.add('hidden');
      }
  }
}

$(document).ready(function() {
  $('.add-to-cart').off('click').on('click', function(event) {
      event.preventDefault();

      var item = {
          id: $(this).data('id'),
          name: $(this).data('name'),
          price: parseFloat($(this).data('price')),
          quantity: 1
      };

      var cart = localStorage.getItem('cart');
      cart = cart ? JSON.parse(cart) : [];

      var existingItemIndex = cart.findIndex(cartItem => cartItem.id === item.id);
      if (existingItemIndex !== -1) {
          cart[existingItemIndex].quantity += 1;
      } else {
          cart.push(item);
      }

      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
  });

  function updateCartCount() {
      var cart = localStorage.getItem('cart');
      cart = cart ? JSON.parse(cart) : [];
      var itemCount = cart.reduce((total, item) => total + item.quantity, 0);
      $("#cart-count").text(itemCount);
  }

  updateCartCount();
  
  const favoriteCheckboxes = document.querySelectorAll('input[name="favorite-checkbox"]');
  favoriteCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', function() {
          const productCard = this.closest('.card');
          const product = {
              id: this.id,
              name: productCard.querySelector('.card-title').innerText,
              description: productCard.querySelector('.card-text').innerText,
              price: productCard.querySelector('.price p').innerText,
              imgSrc: productCard.querySelector('img').src
          };

          if (this.checked) {
              addToFavorites(product);
          } else {
              removeFromFavorites(product.id);
          }
      });
  });

  function addToFavorites(product) {
      let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
      favorites.push(product);
      localStorage.setItem('favorites', JSON.stringify(favorites));
  }

  function removeFromFavorites(productId) {
      let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
      favorites = favorites.filter(item => item.id !== productId);
      localStorage.setItem('favorites', JSON.stringify(favorites));
  }
});

// Category filter
document.addEventListener('DOMContentLoaded', () => {
  const categoryButtons = document.querySelectorAll('#category-filter a');
  categoryButtons.forEach(button => {
      button.addEventListener('click', function() {
          const category = this.getAttribute('data-category');
          filterByCategory(category);
      });
  });

  function filterByCategory(category) {
      const coffeeCards = document.querySelectorAll('.card');
      coffeeCards.forEach(card => {
          if (category === 'all' || card.getAttribute('data-category') === category) {
              card.classList.remove('hidden');
          } else {
              card.classList.add('hidden');
          }
      });
  }
});
