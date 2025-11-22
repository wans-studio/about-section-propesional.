// Sample news data
const newsData = [
    {
        id: 1,
        title: "Teknologi AI Terbaru Mengubah Industri Healthcare",
        category: "Teknologi",
        date: "2024-01-15",
        summary: "Artificial Intelligence kini membantu dokter mendiagnosis penyakit dengan akurasi lebih tinggi dan mempercepat proses pengobatan pasien di seluruh dunia.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80"
    },
    {
        id: 2,
        title: "Tips Memulai Bisnis Online dari Nol",
        category: "Bisnis",
        date: "2024-01-14",
        summary: "Panduan lengkap untuk entrepreneur pemula yang ingin membangun bisnis online sukses dengan modal minimal dan strategi marketing yang efektif.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
    },
    {
        id: 3,
        title: "Destinasi Wisata Tersembunyi di Indonesia",
        category: "Travel",
        date: "2024-01-13",
        summary: "Jelajahi keindahan alam Indonesia yang masih tersembunyi, dari pantai eksotis hingga pegunungan menakjubkan yang belum banyak dikunjungi wisatawan.",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80"
    },
    {
        id: 4,
        title: "Resep Sehat untuk Gaya Hidup Modern",
        category: "Kesehatan",
        date: "2024-01-12",
        summary: "Kumpulan resep makanan bergizi tinggi yang mudah dibuat untuk mendukung gaya hidup sehat dan produktif di tengah kesibukan sehari-hari.",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80"
    },
    {
        id: 5,
        title: "Tren Fashion 2024 yang Wajib Kamu Tahu",
        category: "Fashion",
        date: "2024-01-11",
        summary: "Simak tren fashion terkini yang akan mendominasi tahun 2024, dari warna-warna bold hingga style minimalis yang tetap elegan dan timeless.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80"
    },
    {
        id: 6,
        title: "Cara Meningkatkan Produktivitas Kerja",
        category: "Produktivitas",
        date: "2024-01-10",
        summary: "Strategi dan tips praktis untuk meningkatkan efisiensi kerja, mengelola waktu dengan baik, dan mencapai work-life balance yang ideal.",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80"
    },
    {
        id: 7,
        title: "Investasi Cryptocurrency untuk Pemula",
        category: "Keuangan",
        date: "2024-01-09",
        summary: "Panduan dasar berinvestasi di cryptocurrency dengan aman, memahami risiko, dan strategi diversifikasi portfolio untuk investor pemula.",
        image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&q=80"
    },
    {
        id: 8,
        title: "Olahraga Ringan untuk Kesehatan Jantung",
        category: "Kesehatan",
        date: "2024-01-08",
        summary: "Berbagai jenis olahraga ringan yang dapat dilakukan setiap hari untuk menjaga kesehatan jantung dan meningkatkan stamina tubuh secara alami.",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80"
    },
    {
        id: 9,
        title: "Aplikasi Mobile Terbaik untuk Produktivitas",
        category: "Teknologi",
        date: "2024-01-07",
        summary: "Rekomendasi aplikasi mobile terbaik yang dapat membantu meningkatkan produktivitas, mengatur jadwal, dan mengelola tugas dengan lebih efisien.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80"
    },
    {
        id: 10,
        title: "Strategi Marketing Digital yang Efektif",
        category: "Bisnis",
        date: "2024-01-06",
        summary: "Pelajari strategi marketing digital terkini yang terbukti efektif meningkatkan brand awareness dan konversi penjualan di era digital.",
        image: "/images/DigitalMarketing.jpg"
    },
    {
        id: 11,
        title: "Kuliner Nusantara yang Mendunia",
        category: "Kuliner",
        date: "2024-01-05",
        summary: "Mengenal berbagai kuliner khas Indonesia yang telah dikenal dan digemari di mancanegara, dari rendang hingga sate yang menggugah selera.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
    },
    {
        id: 12,
        title: "Tips Fotografi untuk Pemula",
        category: "Fotografi",
        date: "2024-01-04",
        summary: "Panduan lengkap belajar fotografi dari dasar, mulai dari komposisi, pencahayaan, hingga editing foto untuk menghasilkan karya yang memukau.",
        image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80"
    },
    {
        id: 13,
        title: "Perkembangan E-Commerce di Indonesia",
        category: "Bisnis",
        date: "2024-01-03",
        summary: "Analisis mendalam tentang pertumbuhan industri e-commerce di Indonesia dan peluang bisnis yang dapat dimanfaatkan oleh pelaku usaha.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
    },
    {
        id: 14,
        title: "Meditasi dan Manfaatnya untuk Mental Health",
        category: "Kesehatan",
        date: "2024-01-02",
        summary: "Temukan berbagai teknik meditasi yang dapat membantu mengurangi stress, meningkatkan fokus, dan menjaga kesehatan mental di era modern.",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80"
    },
    {
        id: 15,
        title: "Tren Desain Interior Minimalis Modern",
        category: "Desain",
        date: "2024-01-01",
        summary: "Inspirasi desain interior minimalis yang modern dan fungsional untuk menciptakan ruang hunian yang nyaman, estetik, dan efisien.",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80"
    }
];

// Pagination settings
const itemsPerPage = 9;
let currentPage = 1;
let filteredNews = [...newsData];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const newsGrid = document.getElementById('newsGrid');
const noResults = document.getElementById('noResults');
const resultsInfo = document.getElementById('resultsInfo');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const pageNumbers = document.getElementById('pageNumbers');

// Format date to Indonesian format
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', options);
}

// Create news card HTML
function createNewsCard(news) {
    return `
        <article class="news-card">
            <div class="card-image-wrapper">
                <img src="${news.image}" alt="${news.title}" class="card-image" loading="lazy">
                <span class="card-category">${news.category}</span>
            </div>
            <div class="card-content">
                <div class="card-date">
                    <i class="far fa-calendar-alt"></i>
                    <span>${formatDate(news.date)}</span>
                </div>
                <h2 class="card-title">${news.title}</h2>
                <p class="card-summary">${news.summary}</p>
                <button class="card-button" onclick="readMore(${news.id})">
                    <span>Baca Selengkapnya</span>
                    <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        </article>
    `;
}

// Render news cards
function renderNews() {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const newsToShow = filteredNews.slice(startIndex, endIndex);

    if (newsToShow.length === 0) {
        newsGrid.style.display = 'none';
        noResults.style.display = 'block';
        resultsInfo.textContent = '';
        document.getElementById('pagination').style.display = 'none';
        return;
    }

    newsGrid.style.display = 'grid';
    noResults.style.display = 'none';
    document.getElementById('pagination').style.display = 'flex';

    newsGrid.innerHTML = newsToShow.map(news => createNewsCard(news)).join('');

    // Update results info
    const totalResults = filteredNews.length;
    const showingFrom = startIndex + 1;
    const showingTo = Math.min(endIndex, totalResults);
    resultsInfo.textContent = `Menampilkan ${showingFrom}-${showingTo} dari ${totalResults} artikel`;

    // Update pagination
    updatePagination();
}

// Update pagination controls
function updatePagination() {
    const totalPages = Math.ceil(filteredNews.length / itemsPerPage);

    // Update prev/next buttons
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages;

    // Generate page numbers
    pageNumbers.innerHTML = '';
    
    // Show max 5 page numbers
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + 4);
    
    if (endPage - startPage < 4) {
        startPage = Math.max(1, endPage - 4);
    }

    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', () => goToPage(i));
        pageNumbers.appendChild(pageBtn);
    }
}

// Go to specific page
function goToPage(page) {
    currentPage = page;
    renderNews();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Search functionality
function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredNews = [...newsData];
        clearSearch.style.display = 'none';
    } else {
        filteredNews = newsData.filter(news => {
            return (
                news.title.toLowerCase().includes(searchTerm) ||
                news.category.toLowerCase().includes(searchTerm) ||
                news.summary.toLowerCase().includes(searchTerm)
            );
        });
        clearSearch.style.display = 'block';
    }
    
    currentPage = 1;
    renderNews();
}

// Clear search
function clearSearchInput() {
    searchInput.value = '';
    clearSearch.style.display = 'none';
    filteredNews = [...newsData];
    currentPage = 1;
    renderNews();
}

// Read more function (placeholder)
window.readMore = function(newsId) {
    const news = newsData.find(n => n.id === newsId);
    alert(`Membuka artikel: ${news.title}\n\nFitur ini dapat dihubungkan ke halaman detail artikel.`);
};

// Event listeners
searchInput.addEventListener('input', performSearch);
clearSearch.addEventListener('click', clearSearchInput);

prevPageBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        goToPage(currentPage - 1);
    }
});

nextPageBtn.addEventListener('click', () => {
    const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
    if (currentPage < totalPages) {
        goToPage(currentPage + 1);
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderNews();
});