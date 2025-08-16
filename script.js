   
        // Enhanced product data with colors, sizes, and availability
        const products = [
            // Men's Products
            {
                id: 1,
                name: "قميص رجالي كلاسيكي فاخر",
                description: "قميص من القطن المصري الفاخر بتصميم كلاسيكي أنيق مناسب للمناسبات الرسمية والمهنية",
                price: 299,
                images: {
                    "أبيض": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop&q=80",
                    "أزرق فاتح": "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=400&fit=crop&q=80",
                    "رمادي": "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=400&h=400&fit=crop&q=80",
                    "أسود": "https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=400&h=400&fit=crop&q=80"
                },
                category: "men",
                hasOptions: true,
                colors: [
                    { name: "أبيض", value: "#ffffff", extraPrice: 0, available: true },
                    { name: "أزرق فاتح", value: "#87ceeb", extraPrice: 20, available: true },
                    { name: "رمادي", value: "#808080", extraPrice: 15, available: true },
                    { name: "أسود", value: "#000000", extraPrice: 25, available: false }
                ],
                sizes: [
                    { name: "S", available: true, extraPrice: 0 },
                    { name: "M", available: true, extraPrice: 0 },
                    { name: "L", available: true, extraPrice: 10 },
                    { name: "XL", available: true, extraPrice: 20 },
                    { name: "XXL", available: false, extraPrice: 30 }
                ]
            },
            {
                id: 2,
                name: "بنطلون جينز رجالي متميز",
                description: "جينز بتصميم عصري من أجود أنواع الدنيم مع قصة مريحة وأنيقة للاستخدام اليومي",
                price: 249,
                images: {
                    "أزرق داكن": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop&q=80",
                    "أزرق فاتح": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&fit=crop&q=80",
                    "أسود": "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=400&h=400&fit=crop&q=80"
                },
                category: "men",
                hasOptions: true,
                colors: [
                    { name: "أزرق داكن", value: "#1e3a8a", extraPrice: 0, available: true },
                    { name: "أزرق فاتح", value: "#3b82f6", extraPrice: 15, available: true },
                    { name: "أسود", value: "#000000", extraPrice: 25, available: true }
                ],
                sizes: [
                    { name: "30", available: true, extraPrice: 0 },
                    { name: "32", available: true, extraPrice: 0 },
                    { name: "34", available: true, extraPrice: 0 },
                    { name: "36", available: true, extraPrice: 10 },
                    { name: "38", available: false, extraPrice: 15 }
                ]
            },
            {
                id: 3,
                name: "جاكيت رجالي شتوي راقي",
                description: "جاكيت من الصوف الطبيعي بتصميم عصري وأنيق، مثالي للطقس البارد مع لمسة من الفخامة",
                price: 599,
                images: {
                    "رمادي داكن": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop&q=80",
                    "أسود": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "بني": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "أزرق داكن": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80"
                },
                category: "men",
                hasOptions: true,
                colors: [
                    { name: "رمادي داكن", value: "#374151", extraPrice: 0, available: true },
                    { name: "أسود", value: "#000000", extraPrice: 30, available: true },
                    { name: "بني", value: "#8b4513", extraPrice: 25, available: true },
                    { name: "أزرق داكن", value: "#1e3a8a", extraPrice: 35, available: false }
                ],
                sizes: [
                    { name: "M", available: true, extraPrice: 0 },
                    { name: "L", available: true, extraPrice: 20 },
                    { name: "XL", available: true, extraPrice: 40 },
                    { name: "XXL", available: false, extraPrice: 60 }
                ]
            },
            
            // Women's Products
            {
                id: 4,
                name: "فستان نسائي أنيق ومتميز",
                description: "فستان بتصميم راقي من أقمشة فاخرة، مناسب للمناسبات الخاصة والسهرات الراقية",
                price: 449,
                images: {
                    "أحمر": "https://images.unsplash.com/photo-1566479179817-c0f5b7b0a33b?w=400&h=400&fit=crop&q=80",
                    "أسود": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=400&fit=crop&q=80",
                    "أزرق داكن": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "وردي": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "ذهبي": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80"
                },
                category: "women",
                hasOptions: true,
                colors: [
                    { name: "أحمر", value: "#dc2626", extraPrice: 0, available: true },
                    { name: "أسود", value: "#000000", extraPrice: 25, available: true },
                    { name: "أزرق داكن", value: "#1e3a8a", extraPrice: 20, available: true },
                    { name: "وردي", value: "#ec4899", extraPrice: 30, available: true },
                    { name: "ذهبي", value: "#d4af37", extraPrice: 50, available: false }
                ],
                sizes: [
                    { name: "XS", available: true, extraPrice: 0 },
                    { name: "S", available: true, extraPrice: 0 },
                    { name: "M", available: true, extraPrice: 10 },
                    { name: "L", available: true, extraPrice: 20 },
                    { name: "XL", available: false, extraPrice: 30 }
                ]
            },
            {
                id: 5,
                name: "بلوزة نسائية حريرية فاخرة",
                description: "بلوزة ناعمة من الحرير الطبيعي الخالص بتصميم أنيق يناسب الإطلالات المهنية والكاجوال",
                price: 399,
                images: {
                    "أبيض": "https://images.unsplash.com/photo-1564257577633-0ed51cffdaaf?w=400&h=400&fit=crop&q=80",
                    "كريمي": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "وردي فاتح": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "أزرق فاتح": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80"
                },
                category: "women",
                hasOptions: true,
                colors: [
                    { name: "أبيض", value: "#ffffff", extraPrice: 0, available: true },
                    { name: "كريمي", value: "#f5f5dc", extraPrice: 15, available: true },
                    { name: "وردي فاتح", value: "#ffc0cb", extraPrice: 20, available: true },
                    { name: "أزرق فاتح", value: "#87ceeb", extraPrice: 25, available: true }
                ],
                sizes: [
                    { name: "XS", available: true, extraPrice: 0 },
                    { name: "S", available: true, extraPrice: 0 },
                    { name: "M", available: true, extraPrice: 0 },
                    { name: "L", available: true, extraPrice: 10 },
                    { name: "XL", available: true, extraPrice: 20 }
                ]
            },
            {
                id: 6,
                name: "تنورة كاجوال عصرية",
                description: "تنورة مريحة بتصميم عصري من أقمشة عالية الجودة، مثالية للإطلالات اليومية الأنيقة",
                price: 199,
                images: {
                    "أسود": "https://images.unsplash.com/photo-1583496661160-fb5886a13d27?w=400&h=400&fit=crop&q=80",
                    "رمادي": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "بني": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "أزرق داكن": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80"
                },
                category: "women",
                hasOptions: true,
                colors: [
                    { name: "أسود", value: "#000000", extraPrice: 0, available: true },
                    { name: "رمادي", value: "#808080", extraPrice: 10, available: true },
                    { name: "بني", value: "#8b4513", extraPrice: 15, available: true },
                    { name: "أزرق داكن", value: "#1e3a8a", extraPrice: 20, available: false }
                ],
                sizes: [
                    { name: "XS", available: true, extraPrice: 0 },
                    { name: "S", available: true, extraPrice: 0 },
                    { name: "M", available: true, extraPrice: 0 },
                    { name: "L", available: true, extraPrice: 5 },
                    { name: "XL", available: true, extraPrice: 10 }
                ]
            },
            
            // Accessories
            {
                id: 7,
                name: "ساعة يد كلاسيكية راقية",
                description: "ساعة أنيقة بتصميم كلاسيكي خالد من مواد عالية الجودة مع حركة دقيقة وموثوقة",
                price: 799,
                images: {
                    "ذهبي": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop&q=80",
                    "فضي": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "أسود": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "ذهبي وردي": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80"
                },
                category: "accessories",
                hasOptions: true,
                colors: [
                    { name: "ذهبي", value: "#d4af37", extraPrice: 0, available: true },
                    { name: "فضي", value: "#c0c0c0", extraPrice: 50, available: true },
                    { name: "أسود", value: "#000000", extraPrice: 75, available: true },
                    { name: "ذهبي وردي", value: "#e91e63", extraPrice: 100, available: false }
                ],
                sizes: [
                    { name: "صغير", available: true, extraPrice: 0 },
                    { name: "متوسط", available: true, extraPrice: 0 },
                    { name: "كبير", available: true, extraPrice: 25 }
                ]
            },
            {
                id: 8,
                name: "حقيبة يد جلدية فاخرة",
                description: "حقيبة يد من الجلد الطبيعي الإيطالي عالي الجودة بتصميم أنيق ووظائف عملية متميزة",
                price: 899,
                images: {
                    "أسود": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&q=80",
                    "بني": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "أحمر": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80",
                    "أبيض": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop&q=80"
                },
                category: "accessories",
                hasOptions: true,
                colors: [
                    { name: "أسود", value: "#000000", extraPrice: 0, available: true },
                    { name: "بني", value: "#8b4513", extraPrice: 30, available: true },
                    { name: "أحمر", value: "#dc2626", extraPrice: 50, available: true },
                    { name: "أبيض", value: "#ffffff", extraPrice: 75, available: false }
                ],
                sizes: [
                    { name: "صغيرة", available: true, extraPrice: 0 },
                    { name: "متوسطة", available: true, extraPrice: 50 },
                    { name: "كبيرة", available: true, extraPrice: 100 }
                ]
            }
        ];

        let cart = [];
        let currentCategory = 'all';
        let currentSection = 'products';
        let searchQuery = '';
        let isMenuOpen = false;
        let currentProduct = null;
        let selectedOptions = {
            color: null,
            size: null,
            quantity: 1
        };

        // Initialize the store
        function initStore() {
            displayProducts(products);
            updateCartCount();
            setupSearchInputs();
            loadTheme();
        }

        // Setup search functionality for both inputs
        function setupSearchInputs() {
            const menuSearchInput = document.getElementById('menuSearchInput');
            const menuClearBtn = document.getElementById('menuClearSearch');

            menuSearchInput.addEventListener('input', function(e) {
                searchQuery = e.target.value.trim().toLowerCase();
                if (searchQuery) {
                    menuClearBtn.classList.add('show');
                } else {
                    menuClearBtn.classList.remove('show');
                }
                performSearch();
            });

            menuSearchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    performSearch();
                }
            });
        }

        // Toggle menu sidebar
        function toggleMenu() {
            const menuSidebar = document.getElementById('menuSidebar');
            const menuOverlay = document.getElementById('menuOverlay');
            const toggleBtn = document.querySelector('.menu-toggle-btn');
            const icon = document.getElementById('menuToggleIcon');

            isMenuOpen = !isMenuOpen;

            if (isMenuOpen) {
                menuSidebar.classList.add('active');
                menuOverlay.classList.add('active');
                toggleBtn.classList.add('active');
                icon.innerHTML = '<i class="fas fa-times"></i>';
                document.body.style.overflow = 'hidden';
            } else {
                menuSidebar.classList.remove('active');
                menuOverlay.classList.remove('active');
                toggleBtn.classList.remove('active');
                icon.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = 'auto';
            }
        }

        // Toggle theme (Dark/Light mode)
        function toggleTheme() {
            const root = document.documentElement;
            const themeIcon = document.getElementById('themeToggleIcon');
            const currentTheme = root.getAttribute('data-theme');

            if (currentTheme === 'light') {
                root.setAttribute('data-theme', 'dark');
                themeIcon.innerHTML = '<i class="fas fa-moon"></i>';
                localStorage.setItem('theme', 'dark');
            } else {
                root.setAttribute('data-theme', 'light');
                themeIcon.innerHTML = '<i class="fas fa-sun"></i>';
                localStorage.setItem('theme', 'light');
            }
        }

        // Load saved theme
        function loadTheme() {
            const savedTheme = localStorage.getItem('theme') || 'dark';
            const root = document.documentElement;
            const themeIcon = document.getElementById('themeToggleIcon');

            root.setAttribute('data-theme', savedTheme);
            themeIcon.innerHTML = savedTheme === 'light' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        }

        // Perform search
        function performSearch() {
            let filteredProducts = products;

            // Filter by category
            if (currentCategory !== 'all') {
                filteredProducts = filteredProducts.filter(product => product.category === currentCategory);
            }

            // Filter by search query
            if (searchQuery) {
                filteredProducts = filteredProducts.filter(product => 
                    product.name.toLowerCase().includes(searchQuery) ||
                    product.description.toLowerCase().includes(searchQuery)
                );
            }

            displayProducts(filteredProducts);
        }

        // Clear menu search
        function clearMenuSearch() {
            const menuSearchInput = document.getElementById('menuSearchInput');
            const menuClearBtn = document.getElementById('menuClearSearch');
            
            menuSearchInput.value = '';
            searchQuery = '';
            menuClearBtn.classList.remove('show');
            performSearch();
            menuSearchInput.focus();
        }

        // Filter products from menu
        function filterProductsFromMenu(category) {
            currentCategory = category;
            
            // Update active button in menu
            document.querySelectorAll('.menu-category-item').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.classList.add('active');

            // Filter and display products
            const grid = document.getElementById('productsGrid');
            grid.style.opacity = '0.5';
            
            setTimeout(() => {
                performSearch();
                grid.style.opacity = '1';
            }, 200);

            // Close menu and show products section if not already active
            if (currentSection !== 'products') {
                showSection('products');
            }
            if (isMenuOpen) {
                toggleMenu();
            }
        }

        // Open cart from menu
        function openCartFromMenu() {
            if (isMenuOpen) {
                toggleMenu();
            }
            setTimeout(() => {
                openCart();
            }, 300);
        }

        // Show different sections
        function showSection(sectionName) {
            // Hide all sections
            document.querySelectorAll('.page-section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Show selected section
            document.getElementById(sectionName + '-section').classList.add('active');
            currentSection = sectionName;

            // Update navigation active states
            document.querySelectorAll('.nav-links a, .mobile-nav-item').forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to current section links
            document.querySelectorAll(`[onclick="showSection('${sectionName}')"]`).forEach(link => {
                link.classList.add('active');
            });

            // Close menu if open
            if (isMenuOpen) {
                toggleMenu();
            }

            // Smooth scroll to top on section change
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Enhanced product display
        function displayProducts(productsToShow) {
            const grid = document.getElementById('productsGrid');
            const noResults = document.getElementById('noResults');
            
            grid.innerHTML = '';
            
            if (productsToShow.length === 0) {
                grid.style.display = 'none';
                noResults.classList.add('show');
                return;
            } else {
                grid.style.display = 'grid';
                noResults.classList.remove('show');
            }

            productsToShow.forEach((product, index) => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.style.animationDelay = `${index * 0.1}s`;
                
                // Get default image (first available color)
                const defaultColor = product.colors.find(c => c.available);
                const defaultImage = product.images[defaultColor.name];
                
                productCard.innerHTML = `
                    <img src="${defaultImage}" alt="${product.name}" class="product-image" loading="lazy">
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-price">${product.price}</div>
                        <button class="add-to-cart-btn" onclick="openProductOptions(${product.id})" 
                                data-product-id="${product.id}"
                                aria-label="اختيار خصائص ${product.name}">
                            <i class="fas fa-cog"></i> اختر الخصائص والكمية
                        </button>
                    </div>
                `;
                grid.appendChild(productCard);
            });
        }

        // Open product options modal
        function openProductOptions(productId) {
            currentProduct = products.find(p => p.id === productId);
            if (!currentProduct) return;

            // Reset selected options
            selectedOptions = {
                color: null,
                size: null,
                quantity: 1
            };

            // Update modal content
            document.getElementById('optionsProductTitle').textContent = currentProduct.name;
            document.getElementById('optionsProductPrice').textContent = `${currentProduct.price} درهم`;
            document.getElementById('quantityDisplay').textContent = '1';

            // Populate color options
            const colorSection = document.getElementById('colorSection');
            const colorOptions = document.getElementById('colorOptions');
            
            if (currentProduct.colors && currentProduct.colors.length > 0) {
                colorSection.style.display = 'block';
                colorOptions.innerHTML = '';
                
                currentProduct.colors.forEach(color => {
                    const colorCard = document.createElement('div');
                    colorCard.className = `option-card ${!color.available ? 'unavailable' : ''}`;
                    colorCard.onclick = () => selectColor(color);
                    
                    colorCard.innerHTML = `
                        <div style="width: 40px; height: 40px; background-color: ${color.value}; border-radius: 50%; margin: 0 auto 0.5rem; border: 2px solid #ccc;"></div>
                        <div class="option-name">${color.name}</div>
                        ${color.extraPrice > 0 ? `<div class="option-extra-price">+${color.extraPrice} درهم</div>` : ''}
                    `;
                    
                    colorOptions.appendChild(colorCard);
                });
            } else {
                colorSection.style.display = 'none';
            }

            // Populate size options
            const sizeSection = document.getElementById('sizeSection');
            const sizeOptions = document.getElementById('sizeOptions');
            
            if (currentProduct.sizes && currentProduct.sizes.length > 0) {
                sizeSection.style.display = 'block';
                sizeOptions.innerHTML = '';
                
                currentProduct.sizes.forEach(size => {
                    const sizeCard = document.createElement('div');
                    sizeCard.className = `option-card ${!size.available ? 'unavailable' : ''}`;
                    sizeCard.onclick = () => selectSize(size);
                    
                    sizeCard.innerHTML = `
                        <div class="option-name">${size.name}</div>
                        ${size.extraPrice > 0 ? `<div class="option-extra-price">+${size.extraPrice} درهم</div>` : ''}
                    `;
                    
                    sizeOptions.appendChild(sizeCard);
                });
            } else {
                sizeSection.style.display = 'none';
            }

            updateSelectionSummary();
            updateTotalPrice();

            // Show modal
            const modal = document.getElementById('productOptionsModal');
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
        }

        // Close product options modal
        function closeProductOptions() {
            const modal = document.getElementById('productOptionsModal');
            modal.classList.remove('show');
            
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 300);
        }

        // Select color option
        function selectColor(color) {
            if (!color.available) return;
            
            selectedOptions.color = color;
            
            // Update UI
            document.querySelectorAll('#colorOptions .option-card').forEach(card => {
                card.classList.remove('selected');
            });
            event.currentTarget.classList.add('selected');
            
            updateSelectionSummary();
            updateTotalPrice();
            checkConfirmButtonState();
        }

        // Select size option
        function selectSize(size) {
            if (!size.available) return;
            
            selectedOptions.size = size;
            
            // Update UI
            document.querySelectorAll('#sizeOptions .option-card').forEach(card => {
                card.classList.remove('selected');
            });
            event.currentTarget.classList.add('selected');
            
            updateSelectionSummary();
            updateTotalPrice();
            checkConfirmButtonState();
        }

        // Change quantity
        function changeQuantity(delta) {
            const newQuantity = selectedOptions.quantity + delta;
            if (newQuantity >= 1 && newQuantity <= 10) {
                selectedOptions.quantity = newQuantity;
                document.getElementById('quantityDisplay').textContent = newQuantity;
                updateSelectionSummary();
                updateTotalPrice();
            }
        }

        // Update selection summary
        function updateSelectionSummary() {
            const summary = document.getElementById('selectionSummary');
            const hasSelections = selectedOptions.color || selectedOptions.size || selectedOptions.quantity > 1;
            
            if (hasSelections) {
                summary.classList.add('show');
                document.getElementById('selectedColorName').textContent = selectedOptions.color ? selectedOptions.color.name : 'غير محدد';
                document.getElementById('selectedSizeName').textContent = selectedOptions.size ? selectedOptions.size.name : 'غير محدد';
                document.getElementById('selectedQuantity').textContent = selectedOptions.quantity;
            } else {
                summary.classList.remove('show');
            }
        }

        // Update total price
        function updateTotalPrice() {
            if (!currentProduct) return;

            let totalPrice = currentProduct.price;
            
            if (selectedOptions.color && selectedOptions.color.extraPrice) {
                totalPrice += selectedOptions.color.extraPrice;
            }
            
            if (selectedOptions.size && selectedOptions.size.extraPrice) {
                totalPrice += selectedOptions.size.extraPrice;
            }
            
            totalPrice *= selectedOptions.quantity;
            
            document.getElementById('totalPriceDisplay').textContent = `${totalPrice} درهم`;
        }

        // Check if confirm button should be enabled
        function checkConfirmButtonState() {
            const confirmBtn = document.getElementById('confirmOrderBtn');
            const hasRequiredSelections = (!currentProduct.colors || selectedOptions.color) && 
                                          (!currentProduct.sizes || selectedOptions.size);
            
            confirmBtn.disabled = !hasRequiredSelections;
            confirmBtn.innerHTML = hasRequiredSelections ? '<i class="fas fa-cart-plus"></i> إضافة إلى السلة' : 'يرجى اختيار جميع الخصائص';
        }

        // Confirm product selection and add to cart
        function confirmProductSelection() {
            if (!currentProduct) return;

            const cartItemKey = `${currentProduct.id}-${selectedOptions.color?.name || 'default'}-${selectedOptions.size?.name || 'default'}`;
            const existingItem = cart.find(item => item.cartKey === cartItemKey);

            let totalPrice = currentProduct.price;
            if (selectedOptions.color?.extraPrice) totalPrice += selectedOptions.color.extraPrice;
            if (selectedOptions.size?.extraPrice) totalPrice += selectedOptions.size.extraPrice;

            const cartItem = {
                ...currentProduct,
                cartKey: cartItemKey,
                selectedColor: selectedOptions.color,
                selectedSize: selectedOptions.size,
                unitPrice: totalPrice,
                quantity: selectedOptions.quantity,
                totalPrice: totalPrice * selectedOptions.quantity,
                image: currentProduct.images[selectedOptions.color?.name || Object.keys(currentProduct.images)[0]]
            };

            if (existingItem) {
                existingItem.quantity += selectedOptions.quantity;
                existingItem.totalPrice = existingItem.unitPrice * existingItem.quantity;
            } else {
                cart.push(cartItem);
            }

            updateCartCount();
            closeProductOptions();
            
            showNotification(`تم إضافة ${currentProduct.name} إلى السلة بنجاح!`, 'success');
        }

        // Enhanced cart count update
        function updateCartCount() {
            const count = cart.reduce((total, item) => total + item.quantity, 0);
            const cartCountEl = document.getElementById('cartCount');
            const mobileCartCountEl = document.getElementById('mobileCartCount');
            const menuCartCountEl = document.getElementById('menuCartCount');
            
            if (cartCountEl) cartCountEl.textContent = count;
            if (mobileCartCountEl) mobileCartCountEl.textContent = count;
            if (menuCartCountEl) menuCartCountEl.textContent = count;
            
            if (count > 0) {
                if (cartCountEl) cartCountEl.style.display = 'flex';
                if (mobileCartCountEl) mobileCartCountEl.style.display = 'flex';
                if (menuCartCountEl) menuCartCountEl.style.display = 'flex';
            } else {
                if (cartCountEl) cartCountEl.style.display = 'none';
                if (mobileCartCountEl) mobileCartCountEl.style.display = 'none';
                if (menuCartCountEl) menuCartCountEl.style.display = 'none';
            }
        }

        // Enhanced cart modal
        function openCart() {
            displayCartItems();
            const modal = document.getElementById('cartModal');
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
        }

        function closeCart() {
            const modal = document.getElementById('cartModal');
            modal.classList.remove('show');
            
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 300);
            
            document.getElementById('orderForm').style.display = 'none';
            document.getElementById('successMessage').style.display = 'none';
        }

        // Enhanced cart items display with color and size information
        function displayCartItems() {
            const cartItemsContainer = document.getElementById('cartItems');
            cartItemsContainer.innerHTML = '';

            if (cart.length === 0) {
                cartItemsContainer.innerHTML = `
                    <div style="text-align: center; padding: 3rem; color: var(--mid-gray);">
                        <div style="font-size: 4rem; margin-bottom: 1rem; opacity: 0.5;"><i class="fas fa-shopping-cart"></i></div>
                        <p style="font-size: 1.125rem;">السلة فارغة</p>
                        <p style="font-size: 0.9rem; margin-top: 0.5rem;">ابدأ بإضافة بعض المنتجات الرائعة</p>
                    </div>
                `;
                document.getElementById('totalPrice').textContent = '0';
                return;
            }

            cart.forEach((item, index) => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.style.animationDelay = `${index * 0.1}s`;
                
                const optionsInfo = [];
                if (item.selectedColor) optionsInfo.push(`اللون: ${item.selectedColor.name}`);
                if (item.selectedSize) optionsInfo.push(`المقاس: ${item.selectedSize.name}`);
                
                const optionsDisplay = optionsInfo.length > 0 ? `
                    <div class="item-options">${optionsInfo.join(' | ')}</div>
                ` : '';
                
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <div class="item-details">
                        <div class="item-name">${item.name}</div>
                        ${optionsDisplay}
                        <div class="item-price">${item.unitPrice} درهم للقطعة</div>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="decreaseQuantity('${item.cartKey}')" aria-label="تقليل الكمية"><i class="fas fa-minus"></i></button>
                            <span class="quantity-display">الكمية: ${item.quantity}</span>
                            <button class="quantity-btn" onclick="increaseQuantity('${item.cartKey}')" aria-label="زيادة الكمية"><i class="fas fa-plus"></i></button>
                        </div>
                        <div style="font-weight: 700; color: var(--accent-gold); margin-top: 0.5rem;">
                            المجموع: ${item.totalPrice} درهم
                        </div>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart('${item.cartKey}')" aria-label="حذف ${item.name}"><i class="fas fa-trash"></i> حذف</button>
                `;
                cartItemsContainer.appendChild(cartItem);
            });

            updateTotalCartPrice();
        }

        // Enhanced total price calculation
        function updateTotalCartPrice() {
            const total = cart.reduce((sum, item) => sum + item.totalPrice, 0);
            const totalEl = document.getElementById('totalPrice');
            
            totalEl.style.transform = 'scale(0.8)';
            setTimeout(() => {
                totalEl.textContent = total.toLocaleString();
                totalEl.style.transform = 'scale(1)';
            }, 150);
        }

        // Quantity management functions
        function increaseQuantity(cartKey) {
            const item = cart.find(item => item.cartKey === cartKey);
            if (item) {
                item.quantity += 1;
                item.totalPrice = item.unitPrice * item.quantity;
                displayCartItems();
                updateCartCount();
            }
        }

        function decreaseQuantity(cartKey) {
            const item = cart.find(item => item.cartKey === cartKey);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
                item.totalPrice = item.unitPrice * item.quantity;
                displayCartItems();
                updateCartCount();
            }
        }

        function removeFromCart(cartKey) {
            const itemIndex = cart.findIndex(item => item.cartKey === cartKey);
            if (itemIndex > -1) {
                const cartItem = document.querySelectorAll('.cart-item')[itemIndex];
                cartItem.style.transform = 'translateX(100%)';
                cartItem.style.opacity = '0';
                
                setTimeout(() => {
                    cart.splice(itemIndex, 1);
                    displayCartItems();
                    updateCartCount();
                }, 300);
            }
        }

        // Enhanced checkout process
        function proceedToCheckout() {
            if (cart.length === 0) {
                showNotification('السلة فارغة! يرجى إضافة بعض المنتجات أولاً.', 'warning');
                return;
            }
            
            const orderForm = document.getElementById('orderForm');
            orderForm.style.display = 'block';
            orderForm.scrollIntoView({ behavior: 'smooth' });
        }

        // Enhanced form submissions
        document.getElementById('customerForm').addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitButton = document.querySelector('.submit-btn');
            const submitText = document.getElementById('submitText');
            const loadingSpinner = document.getElementById('loadingSpinner');
            
            submitText.style.display = 'none';
            loadingSpinner.style.display = 'inline-block';
            submitButton.disabled = true;

            const formData = new FormData(e.target);
            const customerInfo = {
                firstName: formData.get('firstName'),
                lastName: formData.get('lastName'),
                phone: formData.get('phone'),
                city: formData.get('city'),
                address: formData.get('address')
            };

            const orderData = {
                customer: customerInfo,
                items: cart.map(item => ({
                    id: item.id,
                    name: item.name,
                    color: item.selectedColor ? item.selectedColor.name : null,
                    size: item.selectedSize ? item.selectedSize.name : null,
                    unitPrice: item.unitPrice,
                    quantity: item.quantity,
                    totalPrice: item.totalPrice
                })),
                total: cart.reduce((sum, item) => sum + item.totalPrice, 0),
                orderDate: new Date().toISOString(),
                orderId: 'FSO_' + Date.now(),
                status: 'pending'
            };

            try {
                await new Promise(resolve => setTimeout(resolve, 2500));
                
                console.log('✅ Order submitted successfully:', orderData);
                
                document.getElementById('orderForm').style.display = 'none';
                document.getElementById('successMessage').style.display = 'block';
                document.getElementById('successMessage').scrollIntoView({ behavior: 'smooth' });
                
                cart = [];
                updateCartCount();
                e.target.reset();
                
                setTimeout(() => {
                    closeCart();
                }, 3000);
                
            } catch (error) {
                console.error('❌ Order submission failed:', error);
                showNotification('حدث خطأ في إرسال الطلب. يرجى المحاولة مرة أخرى.', 'error');
            } finally {
                submitText.style.display = 'inline';
                loadingSpinner.style.display = 'none';
                submitButton.disabled = false;
            }
        });

        // Enhanced contact form
        document.getElementById('contactForm').addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitButton = e.target.querySelector('.submit-btn');
            const originalText = submitButton.textContent;
            
            submitButton.innerHTML = '<span class="loading"></span> جاري الإرسال...';
            submitButton.disabled = true;

            const formData = new FormData(e.target);
            const contactData = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                message: formData.get('message'),
                date: new Date().toISOString(),
                id: 'MSG_' + Date.now()
            };

            try {
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                console.log('📧 Contact message sent:', contactData);
                
                showNotification('شكراً لك! تم إرسال رسالتك بنجاح. سنتواصل معك خلال 24 ساعة.', 'success');
                e.target.reset();
                
            } catch (error) {
                console.error('❌ Message sending failed:', error);
                showNotification('حدث خطأ في إرسال الرسالة. يرجى المحاولة مرة أخرى.', 'error');
            } finally {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        });

        // Enhanced notification system
        function showNotification(message, type = 'info') {
            const existingNotification = document.querySelector('.notification');
            if (existingNotification) {
                existingNotification.remove();
            }

            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                background: ${type === 'success' ? 'var(--accent-green)' : 
                           type === 'error' ? 'var(--accent-red)' : 
                           type === 'warning' ? 'var(--accent-gold)' : 'var(--accent-silver)'};
                color: ${type === 'warning' || type === 'info' ? 'var(--primary-black)' : 'var(--pure-white)'};
                border-radius: 8px;
                box-shadow: 0 8px 24px var(--shadow-dark);
                z-index: 3000;
                font-weight: 600;
                max-width: 400px;
                transform: translateX(100%);
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            `;
            
            notification.textContent = message;
            document.body.appendChild(notification);

            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);

            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }, 5000);
        }

        // Enhanced modal interactions
        window.onclick = function(event) {
            const cartModal = document.getElementById('cartModal');
            const optionsModal = document.getElementById('productOptionsModal');
            
            if (event.target === cartModal) {
                closeCart();
            }
            
            if (event.target === optionsModal) {
                closeProductOptions();
            }
        };

        // Enhanced keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                if (isMenuOpen) {
                    toggleMenu();
                } else if (document.getElementById('productOptionsModal').style.display === 'block') {
                    closeProductOptions();
                } else {
                    closeCart();
                }
            }
            
            // Quick search shortcut
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                if (!isMenuOpen) {
                    toggleMenu();
                }
                setTimeout(() => {
                    document.getElementById('menuSearchInput').focus();
                }, 100);
            }

            // Theme toggle shortcut
            if ((e.ctrlKey || e.metaKey) && e.key === 'j') {
                e.preventDefault();
                toggleTheme();
            }
        });

        // Initialize store with enhanced features
        document.addEventListener('DOMContentLoaded', function() {
            initStore();
            
            // Add loading animation to body
            document.body.style.opacity = '0';
            setTimeout(() => {
                document.body.style.transition = 'opacity 0.5s ease';
                document.body.style.opacity = '1';
            }, 100);
            
            console.log('🎉 Enhanced Fashion Store with Product Options - Ready!');
            console.log('✨ New Features:');
            console.log('   - 🎨 Color selection with visual preview');
            console.log('   - 📏 Size selection with pricing');
            console.log('   - 🔢 Advanced quantity controls');
            console.log('   - 💰 Dynamic pricing calculation');
            console.log('   - 📋 Selection summary display');
            console.log('   - 🛒 Enhanced cart with full details');
        });
