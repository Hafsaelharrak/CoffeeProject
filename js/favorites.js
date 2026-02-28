document.addEventListener('DOMContentLoaded', () => {
    const favoritesContainer = document.querySelector('.favorites-container');
  
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
  
    if (favorites.length === 0) {
      favoritesContainer.innerHTML = '<p>No favorite products added.</p>';
    } else {
      favorites.forEach(product => {
        const productCard =     
        `
          <div class="card mb-3">
            <div class="img-container">
              <img src="${product.imgSrc}" class="card-img-top" alt="${product.name}">
            </div>
            <div class="card-body">
              <h5 class="card-title">${product.name}</h5>
              <p class="card-text">${product.description}</p>
              <div class="price">
                <p>${product.price}</p>
                <div class="price-tag">
                  <a class="btn remove-from-favorites" data-id="${product.id}">Remove from Favorites</a>
                </div>
              </div>
            </div>
          </div>
        `;
        favoritesContainer.innerHTML += productCard;
      });
  
      document.querySelectorAll('.remove-from-favorites').forEach(button => {
        button.addEventListener('click', function() {
          const productId = this.dataset.id;
          removeFromFavorites(productId);
          this.closest('.card').remove();
        });
      });
    }
  
    function removeFromFavorites(productId) {
      let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
      favorites = favorites.filter(item => item.id !== productId);
      localStorage.setItem('favorites', JSON.stringify(favorites));
    }
  });
  