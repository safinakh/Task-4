// ===========================
// WANDERLUST — app.js
// Task 4 Features:
// 1. Multi-page SPA (About, Destinations, Notes, Contact)
// 2. LocalStorage Travel Notes App
// 3. Product Listing with Filter, Sort & Price Range
// ===========================

/* ===================== DATA ===================== */
const destinations = [
  {
    id: 1, name: "Swiss Alps", location: "Switzerland, Europe",
    category: "mountain", price: 3200, rating: 4.9,
    duration: "7 Days",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    desc: "Majestic peaks, pristine snow, and charming villages await in the heart of Europe."
  },
  {
    id: 2, name: "Maldives", location: "South Asia, Indian Ocean",
    category: "beach", price: 4500, rating: 4.8,
    duration: "5 Days",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80",
    desc: "Crystal lagoons, overwater bungalows, and vibrant coral reefs."
  },
  {
    id: 3, name: "Kyoto", location: "Japan, Asia",
    category: "city", price: 2800, rating: 4.7,
    duration: "6 Days",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
    desc: "Ancient temples, blooming cherry blossoms, and serene zen gardens."
  },
  {
    id: 4, name: "Amazon Rainforest", location: "Brazil, South America",
    category: "jungle", price: 2200, rating: 4.6,
    duration: "8 Days",
    img: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&q=80",
    desc: "Dive into the world's largest tropical rainforest with guided wildlife tours."
  },
  {
    id: 5, name: "Santorini", location: "Greece, Europe",
    category: "beach", price: 3800, rating: 4.9,
    duration: "5 Days",
    img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
    desc: "Iconic white-domed churches, volcanic beaches, and breathtaking sunsets."
  },
  {
    id: 6, name: "Patagonia", location: "Argentina, South America",
    category: "mountain", price: 3500, rating: 4.8,
    duration: "10 Days",
    img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80",
    desc: "End-of-the-world wilderness with dramatic glaciers and rugged landscapes."
  },
  {
    id: 7, name: "Bali", location: "Indonesia, Asia",
    category: "jungle", price: 1800, rating: 4.7,
    duration: "7 Days",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
    desc: "Lush rice terraces, sacred temples, and a vibrant arts and spiritual culture."
  },
  {
    id: 8, name: "Tokyo", location: "Japan, Asia",
    category: "city", price: 3100, rating: 4.8,
    duration: "8 Days",
    img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80",
    desc: "A neon-lit metropolis where futuristic tech meets timeless tradition."
  },
  {
    id: 9, name: "Himalayas Trek", location: "Nepal, South Asia",
    category: "mountain", price: 1500, rating: 4.9,
    duration: "14 Days",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
    desc: "The ultimate trekking challenge through the world's highest peaks."
  },
  {
    id: 10, name: "Paris", location: "France, Europe",
    category: "city", price: 3400, rating: 4.8,
    duration: "6 Days",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
    desc: "The City of Light — Eiffel Tower, world-class cuisine, and timeless romance."
  },
  {
    id: 11, name: "Amalfi Coast", location: "Italy, Europe",
    category: "beach", price: 4100, rating: 4.8,
    duration: "6 Days",
    img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600&q=80",
    desc: "Dramatic clifftop villages, turquoise waters, and Italian coastal perfection."
  },
  {
    id: 12, name: "New York City", location: "USA, North America",
    category: "city", price: 3600, rating: 4.7,
    duration: "7 Days",
    img: "https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?w=600&q=80",
    desc: "The city that never sleeps — iconic skyline, Central Park, and world culture."
  },
  {
    id: 13, name: "Serengeti Safari", location: "Tanzania, Africa",
    category: "jungle", price: 5000, rating: 4.9,
    duration: "9 Days",
    img: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80",
    desc: "Witness the Great Migration across golden savanna with majestic wildlife."
  },
  {
    id: 14, name: "Banff National Park", location: "Canada, North America",
    category: "mountain", price: 2700, rating: 4.8,
    duration: "8 Days",
    img: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=600&q=80",
    desc: "Turquoise glacier lakes, towering Rockies, and untamed wilderness."
  },
  {
    id: 15, name: "Phuket", location: "Thailand, Asia",
    category: "beach", price: 1900, rating: 4.6,
    duration: "7 Days",
    img: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600&q=80",
    desc: "Tropical paradise with white sandy beaches, limestone cliffs, and vibrant nightlife."
  },
  {
    id: 16, name: "Machu Picchu", location: "Peru, South America",
    category: "mountain", price: 2900, rating: 4.9,
    duration: "10 Days",
    img: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600&q=80",
    desc: "The legendary Incan citadel perched high in the Andes — truly unmissable."
  },
  {
    id: 17, name: "Dubai", location: "UAE, Middle East",
    category: "city", price: 4200, rating: 4.7,
    duration: "5 Days",
    img: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=600&q=80",
    desc: "Futuristic skyline, golden deserts, and extraordinary luxury in the desert."
  },
  {
    id: 18, name: "Costa Rica", location: "Central America",
    category: "jungle", price: 2400, rating: 4.7,
    duration: "9 Days",
    img: "https://images.unsplash.com/photo-1552068751-34cb5cf055b3?w=600&q=80",
    desc: "Volcanic hot springs, zip-lining through cloud forests, and exotic wildlife."
  }
];

/* ===================== STATE ===================== */
let activeFilter = 'all';
let activeSort = 'default';
let maxPrice = 5000;
let selectedStars = 0;
let editingNoteId = null;

/* ===================== NAVBAR ===================== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  updateActiveNav();
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

function updateActiveNav() {
  const sections = ['home', 'about', 'destinations', 'notes', 'contact'];
  const scrollY = window.scrollY + 100;

  for (let i = sections.length - 1; i >= 0; i--) {
    const el = document.getElementById(sections[i]);
    if (el && el.offsetTop <= scrollY) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[data-section="${sections[i]}"]`);
      if (activeLink) activeLink.classList.add('active');
      break;
    }
  }
}

/* ===================== REVEAL ANIMATION ===================== */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

/* ===================== DESTINATIONS — FILTER & SORT ===================== */
function renderDestinations() {
  const grid = document.getElementById('destinationsGrid');
  const noResults = document.getElementById('noResults');

  let filtered = destinations.filter(d => {
    const catMatch = activeFilter === 'all' || d.category === activeFilter;
    const priceMatch = d.price <= maxPrice;
    return catMatch && priceMatch;
  });

  if (activeSort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (activeSort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (activeSort === 'rating') filtered.sort((a, b) => b.rating - a.rating);

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noResults.classList.remove('hidden');
    return;
  }

  noResults.classList.add('hidden');

  grid.innerHTML = filtered.map((d, i) => `
    <div class="dest-card" style="animation-delay: ${i * 0.07}s">
      <div class="dest-card-img">
        <img
          src="${d.img}"
          alt="${d.name}"
          class="card-photo"
          loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        />
        <div class="card-img-fallback" style="display:none; background: linear-gradient(135deg,#1a3a5c,#2d6a9f); width:100%; height:100%; align-items:center; justify-content:center; font-size:3rem;">🌍</div>
        <div class="dest-card-badge">${d.category}</div>
        <div class="dest-card-price">$${d.price.toLocaleString()}</div>
      </div>
      <div class="dest-card-body">
        <div class="dest-card-name">${d.name}</div>
        <div class="dest-card-loc">📍 ${d.location}</div>
        <div class="dest-card-desc">${d.desc}</div>
        <div class="dest-card-footer">
          <div class="dest-rating">
            <span class="dest-stars">${'★'.repeat(Math.round(d.rating))}${'☆'.repeat(5 - Math.round(d.rating))}</span>
            <span class="dest-rating-num">${d.rating}</span>
          </div>
          <span class="dest-duration">⏱ ${d.duration}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Filter pills
document.getElementById('filterPills').addEventListener('click', e => {
  if (e.target.classList.contains('pill')) {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    e.target.classList.add('active');
    activeFilter = e.target.dataset.filter;
    renderDestinations();
  }
});

// Sort select
document.getElementById('sortSelect').addEventListener('change', e => {
  activeSort = e.target.value;
  renderDestinations();
});

// Price range
const priceRange = document.getElementById('priceRange');
const priceVal = document.getElementById('priceVal');

priceRange.addEventListener('input', e => {
  maxPrice = parseInt(e.target.value);
  priceVal.textContent = `$${maxPrice.toLocaleString()}`;
  renderDestinations();
});

// Initial render
renderDestinations();

/* ===================== NOTES — LOCALSTORAGE ===================== */
const NOTES_KEY = 'wanderlust_travel_notes';

function getNotes() {
  try {
    return JSON.parse(localStorage.getItem(NOTES_KEY)) || [];
  } catch { return []; }
}

function saveNotes(notes) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

// Star rating
document.getElementById('starRating').addEventListener('click', e => {
  if (e.target.classList.contains('star')) {
    selectedStars = parseInt(e.target.dataset.val);
    document.querySelectorAll('.star').forEach(s => {
      s.classList.toggle('active', parseInt(s.dataset.val) <= selectedStars);
    });
  }
});

// Save note
document.getElementById('saveNote').addEventListener('click', () => {
  const title = document.getElementById('noteTitle').value.trim();
  const category = document.getElementById('noteCategory').value;
  const content = document.getElementById('noteContent').value.trim();

  if (!title || !content) {
    alert('Please fill in the destination and note fields!');
    return;
  }

  const notes = getNotes();
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  if (editingNoteId) {
    const idx = notes.findIndex(n => n.id === editingNoteId);
    if (idx !== -1) {
      notes[idx] = { ...notes[idx], title, category, content, rating: selectedStars };
    }
    editingNoteId = null;
    document.getElementById('saveNote').textContent = 'Save Note';
  } else {
    const note = {
      id: Date.now(),
      title, category, content,
      rating: selectedStars,
      date: dateStr
    };
    notes.unshift(note);
  }

  saveNotes(notes);
  clearNoteForm();
  renderNotes();
  showFeedback('noteFeedback');
});

// Clear form
document.getElementById('clearForm').addEventListener('click', () => {
  clearNoteForm();
  editingNoteId = null;
  document.getElementById('saveNote').textContent = 'Save Note';
});

function clearNoteForm() {
  document.getElementById('noteTitle').value = '';
  document.getElementById('noteContent').value = '';
  document.getElementById('noteCategory').selectedIndex = 0;
  selectedStars = 0;
  document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
}

// Search notes
document.getElementById('notesSearch').addEventListener('input', e => {
  renderNotes(e.target.value.toLowerCase());
});

function renderNotes(search = '') {
  const notes = getNotes();
  const list = document.getElementById('notesList');
  const empty = document.getElementById('emptyNotes');
  const count = document.getElementById('notesCount');

  const filtered = search
    ? notes.filter(n =>
        n.title.toLowerCase().includes(search) ||
        n.content.toLowerCase().includes(search) ||
        n.category.toLowerCase().includes(search)
      )
    : notes;

  count.textContent = notes.length;

  // Remove only note cards — never destroy #emptyNotes with innerHTML
  list.querySelectorAll('.note-item').forEach(el => el.remove());

  if (filtered.length === 0) {
    empty.style.display = 'block';
    const msg = empty.querySelector('p');
    if (msg) msg.textContent = search
      ? `No notes found for "${search}". Try a different keyword!`
      : 'No notes yet. Start documenting your adventures!';
    return;
  }

  empty.style.display = 'none';

  // Build and insert cards before #emptyNotes so DOM order is stable
  const fragment = document.createDocumentFragment();
  filtered.forEach(note => {
    const div = document.createElement('div');
    div.className = 'note-item';
    div.dataset.id = note.id;
    div.innerHTML = `
      <div class="note-item-header">
        <div class="note-item-title">${escapeHtml(note.title)}</div>
        <div class="note-item-cat">${note.category}</div>
      </div>
      <div class="note-item-content">${escapeHtml(note.content)}</div>
      <div class="note-item-footer">
        <div class="note-item-stars">${'★'.repeat(note.rating || 0)}${'☆'.repeat(5 - (note.rating || 0))}</div>
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <span class="note-item-date">${note.date}</span>
          <button class="note-delete edit-note-btn" data-id="${note.id}" title="Edit">✏️</button>
          <button class="note-delete delete-note-btn" data-id="${note.id}" title="Delete">🗑️</button>
        </div>
      </div>
    `;
    // Delete
    div.querySelector('.delete-note-btn').addEventListener('click', () => {
      const remaining = getNotes().filter(n => n.id !== note.id);
      saveNotes(remaining);
      renderNotes(document.getElementById('notesSearch').value.toLowerCase());
    });
    // Edit
    div.querySelector('.edit-note-btn').addEventListener('click', () => {
      const fresh = getNotes().find(n => n.id === note.id);
      if (!fresh) return;
      document.getElementById('noteTitle').value = fresh.title;
      document.getElementById('noteContent').value = fresh.content;
      document.getElementById('noteCategory').value = fresh.category;
      selectedStars = fresh.rating || 0;
      document.querySelectorAll('.star').forEach(s => {
        s.classList.toggle('active', parseInt(s.dataset.val) <= selectedStars);
      });
      editingNoteId = fresh.id;
      document.getElementById('saveNote').textContent = 'Update Note';
      document.querySelector('.notes-form-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    fragment.appendChild(div);
  });
  list.insertBefore(fragment, empty);
}


function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

function showFeedback(id) {
  const el = document.getElementById(id);
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 3000);
}

// Initial render of notes
renderNotes();

/* ===================== CONTACT FORM ===================== */
document.getElementById('contactSubmit').addEventListener('click', () => {
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const message = document.getElementById('cMessage').value.trim();

  if (!name || !email || !message) {
    alert('Please fill in your name, email, and message!');
    return;
  }

  // Save to localStorage as contact submissions
  const submissions = JSON.parse(localStorage.getItem('wanderlust_contacts') || '[]');
  submissions.push({
    name, email,
    dest: document.getElementById('cDest').value.trim(),
    dates: document.getElementById('cDates').value.trim(),
    message,
    time: new Date().toISOString()
  });
  localStorage.setItem('wanderlust_contacts', JSON.stringify(submissions));

  // Clear form
  ['cName','cEmail','cDest','cDates','cMessage'].forEach(id => {
    document.getElementById(id).value = '';
  });

  showFeedback('contactFeedback');
});

/* ===================== SMOOTH SCROLL FOR ANCHORS ===================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ===================== INIT ===================== */
console.log('%c🌍 WANDERLUST', 'font-size:20px;color:#e8b86d;font-weight:bold;');
console.log('%cTask 4 Features Active: Multi-page Portfolio | LocalStorage Notes | Product Filter & Sort', 'color:#2d9b72;');