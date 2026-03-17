// ============================================================
// SEED-DATA.JS — Data awal untuk diinisialisasi ke Firebase
// Jalankan dari admin panel via tombol "Inisialisasi Database"
// ============================================================

// Seluruh data anggota kelas (dari script.js)
const SEED_MEMBERS = [
  { name: "Dermawanda Lase",                  nim: "242301014", quote: "",                                                                  photo: "wanda.jpg" },
  { name: "Imjar Firlenta Jaya Zega",         nim: "242301034", quote: "Semua Role Bisa gw Lewatin",                                        photo: "imjar.jpg" },
  { name: "Jefrin Telaumbanua",               nim: "242301035", quote: "Jangan Takut Gagal, Takutlah Ketika Tidak Mencoba Sama Sekali.",   photo: "jefrin.jpg" },
  { name: "Joice Sritari Mendrofa",           nim: "242301036", quote: "",                                                                  photo: "" },
  { name: "Krisman Jaya Zendrato",            nim: "242301038", quote: "",                                                                  photo: "krisman.jpg" },
  { name: "Lena Lestari Lase",               nim: "242301039", quote: "",                                                                  photo: "foto/manjaya.jpg" },
  { name: "Manjaya Harefa",                   nim: "242301040", quote: "",                                                                  photo: "foto/selvin.jpg" },
  { name: "Meiman Hardiyanto Waruwu",         nim: "242301041", quote: "Selama ada semangat dan koneksi ke tujuan, tidak ada yang tidak bisa di-compile dalam hidup ini.", photo: "meiman.jpg" },
  { name: "Mercy Telaumbanua",                nim: "242301042", quote: "",                                                                  photo: "ecy.jpg" },
  { name: "Mikhael Oktoberyan S.Z. Daeli",   nim: "242301043", quote: "Per Aspera Ad Astra",                                               photo: "ian.jpg" },
  { name: "Mizael Fredrick E. Telaumbanua",  nim: "242301044", quote: "",                                                                  photo: "erick.jpg" },
  { name: "Nethania Nonifati Roselin Gea",   nim: "242301045", quote: "",                                                                  photo: "netha.jpg" },
  { name: "Nicholas Kurniawan Hia",           nim: "242301046", quote: "",                                                                  photo: "nicholas.jpg" },
  { name: "Niko demus Baru Zebua",            nim: "242301047", quote: "404 NOT FOUND!.",                                                   photo: "niko baru.jpg" },
  { name: "Operius Hulu",                     nim: "242301048", quote: "",                                                                  photo: "operius.jpg" },
  { name: "Rinto Kristian Zebua",             nim: "242301049", quote: "",                                                                  photo: "rinto.jpg" },
  { name: "Sabar April Aman Telaumbanua",     nim: "242301050", quote: "",                                                                  photo: "sabar.jpg" },
  { name: "Selfin Putra Zega",               nim: "242301051", quote: "",                                                                  photo: "" },
  { name: "Selfin Yulinda Gea",              nim: "242301052", quote: "",                                                                  photo: "selvin yulinda.jpg" },
  { name: "Septriani Zendrato",              nim: "242301053", quote: "",                                                                  photo: "septri.jpg" },
  { name: "Seven Hardiansyah Gulo",          nim: "242301054", quote: "",                                                                  photo: "foto/selvin.jpg" },
  { name: "Sini Siska Kristiani Lase",       nim: "242301055", quote: "",                                                                  photo: "foto/selvin.jpg" },
  { name: "Siska Natal Waruwu",              nim: "242301056", quote: "Hoby dan Skill Bersatu didalam Jiwaku",                             photo: "siska.jpg" },
  { name: "Suci Mawarni Telaumbanua",        nim: "242301057", quote: "Kebahagiaan terletak pada perspektif",                              photo: "suci.jpg" },
  { name: "Trini Alfania Zalukhu",           nim: "242301058", quote: "",                                                                  photo: "trinii.jpg" },
  { name: "Tulus Ceria Harefa",              nim: "242301059", quote: "Bukan yang paling pintar yang sukses, tapi yang paling tekun dan pantang menyerah!🔥", photo: "tulus.jpg" },
  { name: "Tulus Hati Berkat Zega",          nim: "242301060", quote: "",                                                                  photo: "komisaris.jpg" },
  { name: "Valen Kurnia Mendrofa",           nim: "242301061", quote: "",                                                                  photo: "foto/selvin.jpg" },
  { name: "Walfrid Zebua",                   nim: "242301062", quote: "",                                                                  photo: "walfrid.jpg" },
  { name: "Wensy Bu'ulolo",                  nim: "242301063", quote: "Jangan menyerah, karena setiap langkah kecil menuju tujuan adalah kemenangan.", photo: "wensy.jpg" },
];

// Data jadwal kuliah (sesuaikan dengan jadwal asli)
const SEED_SCHEDULE = [
  // SENIN
  { day: "senin",  time: "07:30 - 09:10", course: "Kalkulus",                   lecturer: "Dosen Kalkulus",     room: "Ruang 01" },
  { day: "senin",  time: "09:10 - 10:50", course: "Bahasa Inggris",             lecturer: "Dosen Bahasa",       room: "Ruang 01" },
  { day: "senin",  time: "10:50 - 12:30", course: "Algoritma & Pemrograman",    lecturer: "Ibu Morina",         room: "Lab Komputer" },
  // SELASA
  { day: "selasa", time: "07:30 - 09:10", course: "Fisika Dasar",               lecturer: "Dosen Fisika",       room: "Ruang 02" },
  { day: "selasa", time: "09:10 - 10:50", course: "Sistem Operasi",             lecturer: "Dosen SO",           room: "Ruang 02" },
  { day: "selasa", time: "13:00 - 14:40", course: "Logika Informatika",         lecturer: "Dosen Logika",       room: "Ruang 03" },
  // RABU
  { day: "rabu",   time: "07:30 - 09:10", course: "Arsitektur Komputer",        lecturer: "Dosen Arkom",        room: "Ruang 01" },
  { day: "rabu",   time: "09:10 - 10:50", course: "Matematika Diskrit",         lecturer: "Dosen Matdis",       room: "Ruang 04" },
  // JUMAT
  { day: "jumat",  time: "07:30 - 09:10", course: "Basis Data",                 lecturer: "Dosen Basis Data",   room: "Lab Komputer" },
  { day: "jumat",  time: "09:10 - 10:50", course: "Jaringan Komputer",          lecturer: "Dosen Jarkom",       room: "Ruang 05" },
  // SABTU
  { day: "sabtu",  time: "07:30 - 09:10", course: "Pemrograman Web",            lecturer: "Dosen Web",          room: "Lab Komputer" },
  { day: "sabtu",  time: "09:10 - 10:50", course: "Kecerdasan Buatan",          lecturer: "Dosen AI",           room: "Ruang 06" },
];

// Data galeri kegiatan
const SEED_GALLERY = [
  { title: "Foto Kelas TIF-B",              date: "2024",     category: "class",  photo: "foto/kelas.jpg" },
  { title: "Kegiatan Belajar Bersama",      date: "2024",     category: "study",  photo: "foto/belajar.jpg" },
  { title: "Acara Perkenalan Kelas",        date: "2024",     category: "event",  photo: "foto/event.jpg" },
  { title: "Sosial & Kebersamaan",          date: "2024",     category: "social", photo: "foto/sosial.jpg" },
];

// ─── FUNGSI INISIALISASI ──────────────────────────────────

async function seedDatabase() {
  if (!confirm('⚠️ Ini akan mengisi database dengan data awal.\n\nJika sudah ada data di database, data tersebut TIDAK akan dihapus (hanya menambahkan).\n\nLanjutkan?')) return;

  const statusEl = document.getElementById('seedStatus');
  const btnEl    = document.getElementById('seedBtn');

  function setStatus(text, type = 'info') {
    const colors = { info: 'var(--purple-light)', success: '#6ee7b7', error: '#fca5a5' };
    statusEl.style.color = colors[type];
    statusEl.textContent = text;
  }

  btnEl.disabled = true;
  btnEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengisi data...';

  try {
    // 1. Check database dulu — jangan overwrite jika sudah ada data
    const memberSnap = await db.ref('members').once('value');
    const hasMembers = memberSnap.exists();
    const schedSnap  = await db.ref('schedule').once('value');
    const hasSched   = schedSnap.exists();

    // 2. Seed members
    if (!hasMembers) {
      setStatus('Mengisi data anggota...');
      const membersRef = db.ref('members');
      for (const m of SEED_MEMBERS) {
        await membersRef.push(m);
      }
      setStatus(`✓ ${SEED_MEMBERS.length} anggota ditambahkan`, 'success');
    } else {
      setStatus(`ℹ️ Anggota sudah ada (${memberSnap.numChildren()} data), tidak di-overwrite`);
    }

    // 3. Seed schedule
    if (!hasSched) {
      setStatus('Mengisi jadwal kuliah...');
      const schedRef = db.ref('schedule');
      for (const s of SEED_SCHEDULE) {
        await schedRef.push(s);
      }
    }

    // 4. Seed gallery (hanya jika kosong)
    const gallerySnap = await db.ref('gallery').once('value');
    if (!gallerySnap.exists()) {
      setStatus('Mengisi data galeri...');
      const gallRef = db.ref('gallery');
      for (const g of SEED_GALLERY) {
        await gallRef.push(g);
      }
    }

    // 5. Seed siteContent (hero, about, contact, dll) dari DEFAULT_CONTENT
    const siteSnap = await db.ref('siteContent').once('value');
    if (!siteSnap.exists() && typeof DEFAULT_CONTENT !== 'undefined') {
      setStatus('Mengisi konten website...');
      await db.ref('siteContent').set(DEFAULT_CONTENT);
    }

    setStatus('✅ Database berhasil diinisialisasi! Silakan refresh halaman.', 'success');
    showToast('Database berhasil diisi! Data tampil di admin sekarang.', 'success');
    btnEl.innerHTML = '<i class="fas fa-check"></i> Selesai';

    // Auto reload panels
    setTimeout(() => {
      loadMembers();
      loadSchedule();
      loadGallery();
      loadAllData();
    }, 800);

  } catch(e) {
    setStatus('❌ Error: ' + e.message, 'error');
    showToast('Gagal: ' + e.message, 'error');
    btnEl.disabled = false;
    btnEl.innerHTML = '<i class="fas fa-database"></i> Inisialisasi Database';
  }
}
