/* ============================================================
   script.js — CineZone
   Features: Dark Mode Toggle, Modal Popup, Back to Top,
             Hamburger Menu
   ============================================================ */

/* ===== REVIEW DATA ===== */
const reviewData = {
  dune: {
    type: '🎬 หนัง',
    title: 'Dune: Part Two',
    img: 'https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_FMjpg_UY4096_.jpg',
    score: '8.8',
    meta: '📅 2024 &nbsp;&nbsp; ⏱ 166 นาที &nbsp;&nbsp; 🎭 Sci-Fi / Epic',
    desc: 'Denis Villeneuve พาเราดื่มด่ำกับโลก Arrakis อีกครั้ง ในภาคนี้ Timothée Chalamet รับบทเป็น Paul Atreides ได้อย่างทรงพลัง ฉากสู้รบในทะเลทรายอลังการมาก งานดนตรีของ Hans Zimmer ขนลุก ไม่ควรพลาดดูบนจอใหญ่',
  },
  eldenring: {
    type: '🎮 เกม',
    title: 'Elden Ring',
    img: 'https://image.api.playstation.com/vulcan/ap/rnd/202108/0410/UAnLUUMdxA9cow8TEe8IfhuC.png',
    score: '9.5',
    meta: '📅 2022 &nbsp;&nbsp; 🖥 PC / PS5 / Xbox &nbsp;&nbsp; 🎮 Action RPG',
    desc: 'ผลงานร่วมของ FromSoftware และ George R.R. Martin โลกเปิด The Lands Between กว้างใหญ่และสวยงามอย่างน่าเหลือเชื่อ การออกแบบ Boss ทุกตัวจัดกับจินตนาการสูงมาก แม้จะยากแต่ความรู้สึกเมื่อชนะ Boss ได้คือสิ่งที่หาจากเกมอื่นไม่ได้',
  },
  oppenheimer: {
    type: '🎬 หนัง',
    title: 'Oppenheimer',
    img: 'https://m.media-amazon.com/images/M/MV5BNTQ3MjFkNjgtODc4Ny00MWMxLTg4YmEtZTRjZjVhYzAyMDVkXkEyXkFqcGc@._V1_FMjpg_UX947_.jpg',
    score: '8.9',
    meta: '📅 2023 &nbsp;&nbsp; ⏱ 180 นาที &nbsp;&nbsp; 🎭 Biography / Drama',
    desc: 'Christopher Nolan ทำหนังชีวประวัติ J. Robert Oppenheimer บิดาแห่งระเบิดปรมาณู ออกมาได้ดีเกินคาด Cillian Murphy แสดงได้อย่างหมดจด ฉาก Trinity Test เป็นหนึ่งในฉากที่น่าจดจำที่สุดในประวัติศาสตร์ภาพยนตร์ คว้า 7 รางวัล Oscar',
  },
  botw: {
    type: '🎮 เกม',
    title: 'The Legend of Zelda: Breath of the Wild',
    img: 'https://upload.wikimedia.org/wikipedia/en/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg',
    score: '9.7',
    meta: '📅 2017 &nbsp;&nbsp; 🖥 Nintendo Switch / Wii U &nbsp;&nbsp; 🎮 Adventure',
    desc: 'เกมที่นิยามความหมายของ Open World ใหม่ทั้งหมด ทุกมุมของแผนที่ Hyrule น่าสำรวจ ระบบ physics และ chemistry ของเกมทำให้ผู้เล่นสร้างวิธีแก้ปัญหาได้ไม่จำกัด ยังสนุกและสดใหม่อยู่เสมอแม้จะผ่านมาหลายปี',
  },
  avatar: {
    type: '🎬 หนัง',
    title: 'Avatar: The Way of Water',
    img: 'https://m.media-amazon.com/images/S/pv-target-images/f0535dd61f56bddd6ee7f3bfb765645e45d78f373418ae37ee5103cf6eebbff0.jpg',
    score: '7.6',
    meta: '📅 2022 &nbsp;&nbsp; ⏱ 192 นาที &nbsp;&nbsp; 🎭 Sci-Fi / Action',
    desc: 'James Cameron กลับมาพร้อมภาพที่สวยงามเหนือจินตนาการ โลกใต้ทะเลของ Pandora ดูแล้วตะลึง อย่างไรก็ตามเนื้อเรื่องค่อนข้างยืดและคาดเดาได้ แต่ถ้าดูเพื่อประสบการณ์ภาพ ไม่มีใครทำได้ดีกว่านี้',
  },
};

/* ===== MODAL ===== */
function openModal(key) {
  const d = reviewData[key];
  if (!d) return;

  document.getElementById('modalImg').src       = d.img;
  document.getElementById('modalImg').alt       = d.title;
  document.getElementById('modalType').textContent  = d.type;
  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalScore').textContent = d.score;
  document.getElementById('modalMeta').innerHTML    = d.meta;
  document.getElementById('modalDesc').textContent  = d.desc;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ปิด modal เมื่อคลิก overlay ด้านนอก
document.getElementById('modalOverlay').addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});

// ปิด modal ด้วย Escape
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});

// ปุ่ม X
document.getElementById('modalClose').addEventListener('click', closeModal);

/* ===== DARK MODE TOGGLE ===== */
document.getElementById('themeToggle').addEventListener('click', function () {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
});

/* ===== BACK TO TOP ===== */
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', function () {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
});

backToTopBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== HAMBURGER MENU ===== */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', function () {
  mobileMenu.classList.toggle('open');
});

// ปิดเมนูเมื่อคลิกลิงก์ใน mobile menu
mobileMenu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    mobileMenu.classList.remove('open');
  });
});
