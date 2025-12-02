const wisataData = [
            {
                id: 1,
                nama: "Raja Ampat",
                lokasi: "Kabupaten Raja Ampat, Papua Barat",
                kategori: "Pantai",
                gambar: "rajaampat.webp",
                deskripsi: "Raja Ampat merupakan surga tersembunyi dengan keindahan bawah laut terbaik di dunia. Kepulauan ini memiliki 1.500 pulau kecil dengan keanekaragaman hayati laut mencapai 75% spesies karang dunia. Destinasi diving dan snorkeling kelas dunia dengan pemandangan karst yang eksotis."
            },
            {
                id: 2,
                nama: "Danau Framu",
                lokasi: "Kaimana, Papua Barat",
                kategori: "Alam",
                gambar: "danauframu.webp",
                deskripsi: "Danau Framu adalah danau cantik dengan air jernih berwarna biru kehijauan yang dikelilingi hutan tropis. Danau ini menjadi habitat berbagai spesies burung endemik Papua dan tempat yang sempurna untuk menikmati ketenangan alam."
            },
            {
                id: 3,
                nama: "Teluk Cenderawasih",
                lokasi: "Teluk Cenderawasih, Papua Barat",
                kategori: "Pantai",
                gambar: "telukcendrawasih.jpg",
                deskripsi: "Taman Nasional Teluk Cenderawasih adalah taman laut terbesar di Indonesia dengan luas 1,45 juta hektar. Terkenal sebagai tempat migrasi hiu paus (whale shark) dan memiliki keanekaragaman terumbu karang yang luar biasa indah."
            },
            {
                id: 4,
                nama: "Air Terjun Wafsarak",
                lokasi: "Sorong, Papua Barat",
                kategori: "Alam",
                gambar: "airterjun.webp",
                deskripsi: "Air Terjun Wafsarak merupakan air terjun spektakuler dengan ketinggian sekitar 50 meter yang dikelilingi hutan hujan tropis. Air terjun ini memiliki kolam alami yang jernih di bawahnya, cocok untuk berenang dan menikmati kesegaran alam Papua."
            },
            {
                id: 5,
                nama: "Pulau Misool",
                lokasi: "Raja Ampat, Papua Barat",
                kategori: "Pantai",
                gambar: "pulaumisool.webp",
                deskripsi: "Pulau Misool adalah permata tersembunyi di Raja Ampat dengan laguna biru yang memesona dan formasi karst yang unik. Pulau ini terkenal dengan spot diving terbaik dan menjadi rumah bagi berbagai spesies laut langka termasuk penyu dan manta ray."
            },
            {
                id: 6,
                nama: "Kampung Adat Sauwandarek",
                lokasi: "Raja Ampat, Papua Barat",
                kategori: "Budaya",
                gambar: "sauwandarek.webp",
                deskripsi: "Kampung Adat Sauwandarek adalah desa wisata yang mempertahankan budaya asli Papua. Di sini wisatawan dapat berinteraksi dengan masyarakat lokal, melihat tarian tradisional, kerajinan tangan khas Papua, dan menikmati pemandangan laut yang indah dari dermaga desa."
            }
        ];

        let currentUser = null;
        let favorites = [];
        let currentCategory = 'Semua';
        let currentPage = 'home';

        // Page Navigation
        function showPage(page) {
            const pages = document.querySelectorAll('.page-section');
            pages.forEach(p => p.classList.remove('active'));
            
            currentPage = page;
            
            if (page === 'home') {
                document.getElementById('homePage').classList.add('active');
            } else if (page === 'kategori') {
                document.getElementById('kategoriPage').classList.add('active');
            } else if (page === 'contact') {
                document.getElementById('contactPage').classList.add('active');
            }
        }

        function filterCategoryAndGoHome(category) {
            currentCategory = category;
            showPage('home');
            filterCategory(category);
        }

        function renderWisata(data) {
            const grid = document.getElementById('wisataGrid');
            const noResults = document.getElementById('noResults');
            
            if (data.length === 0) {
                grid.innerHTML = '';
                noResults.classList.remove('hidden');
                return;
            }
            
            noResults.classList.add('hidden');
            grid.innerHTML = data.map(wisata => `
                <div class="wisata-card">
                    <img src="${wisata.gambar}" alt="${wisata.nama}" class="wisata-image">
                    <div class="wisata-content">
                        <h3 class="wisata-title">${wisata.nama}</h3>
                        <p class="wisata-location">📍 ${wisata.lokasi}</p>
                        <span class="wisata-category">${wisata.kategori}</span>
                        <div class="wisata-buttons">
                            <button class="btn btn-detail" onclick="showDetail(${wisata.id})">Detail</button>
                            <button class="btn btn-favorite ${isFavorite(wisata.id) ? 'active' : ''}" 
                                    onclick="toggleFavorite(${wisata.id})">
                                ${isFavorite(wisata.id) ? '❤️ Favorite' : '🤍 Favorite'}
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function renderFavorites() {
            const favSection = document.getElementById('favoritesSection');
            const favGrid = document.getElementById('favoritesGrid');
            
            if (!currentUser || favorites.length === 0) {
                favSection.style.display = 'none';
                return;
            }
            
            favSection.style.display = 'block';
            const favData = wisataData.filter(w => favorites.includes(w.id));
            
            favGrid.innerHTML = favData.map(wisata => `
                <div class="wisata-card">
                    <img src="${wisata.gambar}" alt="${wisata.nama}" class="wisata-image">
                    <div class="wisata-content">
                        <h3 class="wisata-title">${wisata.nama}</h3>
                        <p class="wisata-location">📍 ${wisata.lokasi}</p>
                        <span class="wisata-category">${wisata.kategori}</span>
                        <div class="wisata-buttons">
                            <button class="btn btn-detail" onclick="showDetail(${wisata.id})">Detail</button>
                            <button class="btn btn-favorite active" onclick="toggleFavorite(${wisata.id})">
                                ❤️ Favorite
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function showDetail(id) {
            const wisata = wisataData.find(w => w.id === id);
            document.getElementById('modalImage').src = wisata.gambar;
            document.getElementById('modalTitle').textContent = wisata.nama;
            document.getElementById('modalLocation').textContent = wisata.lokasi;
            document.getElementById('modalCategory').textContent = wisata.kategori;
            document.getElementById('modalDescription').textContent = wisata.deskripsi;
            document.getElementById('detailModal').classList.add('show');
        }

        function closeModal() {
            document.getElementById('detailModal').classList.remove('show');
        }

        function showLogin() {
            if (currentUser) {
                if (confirm('Apakah Anda ingin logout?')) {
                    logout();
                }
            } else {
                document.getElementById('loginModal').classList.add('show');
            }
        }

        function login() {
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (username && password) {
                currentUser = username;
                document.getElementById('loginModal').classList.remove('show');
                document.getElementById('userInfo').innerHTML = `
                    <span style="color: #0ea5e9; font-weight: bold;">Selamat datang, ${username}!</span>
                    <button class="logout-btn" onclick="logout()" style="margin-left: 15px;">Logout</button>
                `;
                document.getElementById('userInitial').textContent = username.charAt(0).toUpperCase();
                showNotification('Login berhasil! Sekarang Anda bisa menambahkan favorite.');
            } else {
                alert('Mohon isi username dan password!');
            }
        }

        function logout() {
            currentUser = null;
            favorites = [];
            document.getElementById('userInfo').innerHTML = `
                <button class="login-btn" onclick="showLogin()">Login untuk Favorite</button>
            `;
            document.getElementById('userInitial').textContent = '?';
            renderWisata(filterData());
            renderFavorites();
            showNotification('Anda telah logout.');
        }

        function toggleFavorite(id) {
            if (!currentUser) {
                alert('Silakan login terlebih dahulu untuk menambahkan favorite!');
                showLogin();
                return;
            }
            
            const index = favorites.indexOf(id);
            if (index > -1) {
                favorites.splice(index, 1);
                showNotification('Dihapus dari favorite');
            } else {
                favorites.push(id);
                showNotification('Ditambahkan ke favorite');
            }
            
            renderWisata(filterData());
            renderFavorites();
        }

        function isFavorite(id) {
            return favorites.includes(id);
        }

        function filterCategory(category) {
            currentCategory = category;
            const buttons = document.querySelectorAll('#homePage .category-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            renderWisata(filterData());
        }

        function filterData() {
            const searchTerm = document.getElementById('searchBox').value.toLowerCase();
            let filtered = wisataData;
            
            if (currentCategory !== 'Semua') {
                filtered = filtered.filter(w => w.kategori === currentCategory);
            }
            
            if (searchTerm) {
                filtered = filtered.filter(w => 
                    w.nama.toLowerCase().includes(searchTerm) ||
                    w.lokasi.toLowerCase().includes(searchTerm)
                );
            }
            
            return filtered;
        }

        function submitContact(event) {
            event.preventDefault();
            
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const message = document.getElementById('contactMessage').value;
            
            // Simulasi pengiriman data
            console.log('Contact Form Data:', { name, email, message });
            
            showNotification('Terima kasih atas saran Anda!');
            
            // Reset form
            document.getElementById('contactForm').reset();
            
            // Kembali ke home setelah 2 detik
            setTimeout(() => {
                showPage('home');
            }, 2000);
        }

        function showNotification(message) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        document.getElementById('searchBox').addEventListener('input', () => {
            renderWisata(filterData());
        });

        document.getElementById('detailModal').addEventListener('click', (e) => {
            if (e.target.id === 'detailModal') {
                closeModal();
            }
        });

        document.getElementById('loginModal').addEventListener('click', (e) => {
            if (e.target.id === 'loginModal') {
                document.getElementById('loginModal').classList.remove('show');
            }
        });

        renderWisata(wisataData);