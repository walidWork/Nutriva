const productsPerPage = 9;
let currentPage = 0;
let pages = [];

// وظيفة لجلب جميع المنتجات من API
function fetchProducts() {
    fetch('http://localhost:3000/api/products')
        .then(response => {
            if (!response.ok) {
                throw new Error('Error fetching products: ' + response.status);
            }
            return response.json();
        })
        .then(data => {
            console.log('Fetched data:', data);
            createPages(data);
            showPage(currentPage);
        })
        .catch(error => console.error('Fetch error:', error));
}

function createPages(products) {
    pages = [];
    for (let i = 0; i < products.length; i += productsPerPage) {
        pages.push(products.slice(i, i + productsPerPage));
    }
}

function generateProductCard(product) {
    return `
        <div class="col-md-4 mb-4 product-grid" id="product${product.id}-card" onclick="showDetails(${product.id})">
            <div class="card h-100">
                <img src="http://localhost:3000/${product.mainImage}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.details}</p>
                    <button class="btn btn-light border border-primary">View Details</button>
                </div>
            </div>
        </div>
    `;
}

function generateProductDetail(product) {
    if (!product.features || !Array.isArray(product.features)) {
        console.error('Invalid product data:', product);
        return '';
    }
    return `
        <div class="detail-view mt-3" id="product${product.id}-details" style="display: none;">
            <div class="d-flex justify-content-between">
                <img src="http://localhost:3000/${product.secondaryImage}" class="detail-image" alt="${product.name}">
            </div>
            <h2>${product.name}</h2>
            <br>
            <br>
          <ul class="detail-features list-unstyled">
            ${product.features.map(feature => `
                <li class="mb-4">
                    <div class="row">
                        <div class="col-md-6">
                     <img src="http://localhost:3000/${feature.image}" class="feature-image img-fluid" alt="${feature.title}">

                        </div>
                        ${feature.image ? `
                        <div class="col-md-6">
                         <h4 class="feature-title">${feature.title}</h4>
                            <p class="feature-text">${feature.text}</p>
                        </div>
                        ` : ''}
                    </div>
                </li>
            `).join('')}
        </ul>
            <button class="btn btn-primary close-detail-view" onclick="hideDetails(${product.id})">×</button>
        </div>
    `;
}

function showPage(pageIndex) {
    const productList = document.getElementById('productList');
    productList.innerHTML = '';

    let productHTML = '';
    pages[pageIndex].forEach(product => {
        productHTML += generateProductCard(product);
    });
    pages[pageIndex].forEach(product => {
        productHTML += generateProductDetail(product);
    });
    productList.innerHTML = productHTML;

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    createPaginationControls(pageIndex);
}

function createPaginationControls(activePage) {
    const paginationContainer = document.querySelector('.pagination');
    paginationContainer.innerHTML = '';

    pages.forEach((_, i) => {
        let button = document.createElement('button');
        button.textContent = i + 1;
        if (i === activePage) {
            button.classList.add('active');
            button.disabled = true;
        }
        button.addEventListener('click', () => showPage(i));
        paginationContainer.appendChild(button);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    fetchProducts();
});
   // Function to show the product details
   function showDetails(id) {
    // Hide all existing active detail views
    document.querySelectorAll('.detail-view').forEach(detailView => {
        detailView.classList.remove('active');
        detailView.style.display = 'none';
    });


    const detailElement = document.getElementById(`product${id}-details`);

    // Make the detail view active and display it
    detailElement.classList.add('active');
    detailElement.style.display = 'block';

    // Prepend the detail view to the product list
    const productList = document.getElementById('productList');
    productList.insertBefore(detailElement, productList.firstChild);

    // Get the position of the detail element and scroll to it
    const detailElementPosition = detailElement.getBoundingClientRect().top + window.scrollY;

    // Scroll to the detail view into view
    window.scrollTo({
        top: detailElementPosition,
        behavior: 'smooth'
    });
}

// Function to hide the product details
function hideDetails(id) {
    const detailElement = document.getElementById(`product${id}-details`);
    detailElement.classList.remove('active');
    detailElement.style.display = 'none';

    // Move the detail view back to the end of the product list to maintain DOM structure if needed
    const productList = document.getElementById('productList');
    productList.appendChild(detailElement);
}



// Initialize the product display when the DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    createPages();
    showPage(currentPage);
});
        

document.addEventListener('DOMContentLoaded', function() {
    let currentModal = null;

    document.body.addEventListener('click', function(e) {
        if (e.target && e.target.classList.contains('detail-image')) {
            openModal(e.target.src);
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && currentModal) {
            closeModal();
        }
    });

    function openModal(src) {
        const modal = document.createElement('div');
        modal.classList.add('image-modal');
        modal.innerHTML = `
            <div class="modal-content">
                <img src="${src}" alt="Enlarged Image">
                <span class="close">&times;</span>
            </div>
        `;
        document.body.appendChild(modal);
        currentModal = modal;

        modal.querySelector('.close').addEventListener('click', closeModal);
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeModal();
            }
        });
    }

    function closeModal() {
        if (currentModal) {
            currentModal.remove();
            currentModal = null;
        }
    }
});


document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('#carouselExampleCaptions');
    const indicators = carousel.querySelectorAll('.carousel-indicators [data-bs-target]');
    let currentSlide = 0;
    let timer;

    function startProgress() {
        const indicator = indicators[currentSlide];
        const progress = document.createElement('div');
        progress.className = 'progress';
        indicator.appendChild(progress);

        setTimeout(() => {
            progress.style.width = '100%';
        }, 50);

        timer = setTimeout(() => {
            carousel.querySelector('.carousel-control-next').click();
        }, 5000);
    }

    function resetProgress() {
        indicators.forEach(indicator => {
            const progress = indicator.querySelector('.progress');
            if (progress) {
                progress.remove();
            }
        });
        clearTimeout(timer);
    }

    carousel.addEventListener('slid.bs.carousel', function(event) {
        resetProgress();
        currentSlide = event.to;
        startProgress();
    });

    startProgress();
});



document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');

    const cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const img = card.querySelector('.card-img-top');
                if (!img.classList.contains('revealed')) {
                    img.style.opacity = '0';
                    img.style.transform = 'translateY(50px)';
                    setTimeout(() => {
                        img.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
                        img.style.opacity = '1';
                        img.style.transform = 'translateY(0)';
                        img.classList.add('revealed');
                    }, 100);
                }
                cardObserver.unobserve(card);
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    });

    cards.forEach(card => {
        const img = card.querySelector('.card-img-top');
        img.style.opacity = '0';
        cardObserver.observe(card);
    });
});




//search button or icon


















//search

  function searchProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const productCards = document.querySelectorAll('.product-grid');
  
    productCards.forEach(card => {
      const productName = card.querySelector('.card-title').textContent.toLowerCase();
      if (productName.includes(searchInput)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  }

























  


     // Function to generate testimonial cards
     document.addEventListener('DOMContentLoaded', function() {
        const testimonialContainer = document.getElementById('testimonial-container');

        // Fetch testimonials from the backend
        axios.get('http://127.0.0.1:3000/api/testimonials')
            .then(function(response) {
                const testimonials = response.data;
                testimonials.forEach(function(testimonial) {
                    const card = `
                        <div class="col-md-4 mb-4">
                            <div class="testimonial-card">
                                <img src="${testimonial.beforeImage}" class="before-after-img" alt="Before Image: ${testimonial.beforeText}" data-bs-toggle="modal" data-bs-target="#imageModal" data-img-src="${testimonial.beforeImage}">
                                <img src="${testimonial.afterImage}" class="before-after-img mt-2" alt="After Image: ${testimonial.afterText}" data-bs-toggle="modal" data-bs-target="#imageModal" data-img-src="${testimonial.afterImage}">
                                <div class="testimonial-card-body">
                                    <h5 class="testimonial-card-title">${testimonial.name}</h5>
                                    <p>${testimonial.beforeText} ⇒ ${testimonial.afterText}</p>
                                    <blockquote class="blockquote"><p>"${testimonial.quote}"</p></blockquote>
                                </div>
                            </div>
                        </div>
                    `;
                    testimonialContainer.innerHTML += card;
                });
            })
            .catch(function(error) {
                console.error('Error fetching testimonials:', error);
            });

        // JavaScript to handle image click and update the modal image source
        document.addEventListener('click', function(event) {
            if (event.target.matches('.before-after-img')) {
                const src = event.target.getAttribute('data-img-src');
                document.getElementById('modalImage').setAttribute('src', src);
            }
        });
    });



