// LISTA COMPLETA EXTRAÍDA DO SEU TXT
const allItems = ["https://img.avatardecoration.com/avatars/lunar_new_year_2025.png","https://img.avatardecoration.com/avatars/steampunk.png","https://img.avatardecoration.com/avatars/fantasy_2.png","https://img.avatardecoration.com/avatars/winter_wonderland_2024.png","https://img.avatardecoration.com/avatars/lofi_girl.png","https://img.avatardecoration.com/avatars/kawaii_mode.png","https://img.avatardecoration.com/avatars/arcane.png","https://img.avatardecoration.com/avatars/dungeons_and_dragons.png","https://img.avatardecoration.com/avatars/spooky_night.png","https://img.avatardecoration.com/avatars/street_fighter.png","https://img.avatardecoration.com/avatars/autumn_equinox.png","https://img.avatardecoration.com/avatars/dojo.png","https://img.avatardecoration.com/avatars/palworld.png","https://img.avatardecoration.com/avatars/arcade.png","https://img.avatardecoration.com/avatars/retro.gif","https://img.avatardecoration.com/avatars/galaxy.png","https://img.avatardecoration.com/avatars/lofi.png","https://img.avatardecoration.com/avatars/valorant.png","https://img.avatardecoration.com/avatars/anime.png","https://img.avatardecoration.com/avatars/elements.png","https://img.avatardecoration.com/avatars/cyberpunk.png","https://img.avatardecoration.com/avatars/fantasy.png","https://img.avatardecoration.com/avatars/disenchantment.png","https://img.avatardecoration.com/avatars/monsters_university.png","https://img.avatardecoration.com/avatars/the_nightmare_before_christmas.png","https://img.avatardecoration.com/avatars/lunar_new_year.png","https://img.avatardecoration.com/avatars/tiana.png","https://img.avatardecoration.com/avatars/up.png","https://img.avatardecoration.com/avatars/winter_wonderland.png","https://img.avatardecoration.com/avatars/springtoons.png","https://img.avatardecoration.com/avatars/lunar_new_year_2024.png","https://img.avatardecoration.com/avatars/breaking_patter.png","https://img.avatardecoration.com/avatars/v-tuber.png","https://img.avatardecoration.com/decorations/im_a_clown.png","https://img.avatardecoration.com/decorations/new_year_2025.png","https://img.avatardecoration.com/decorations/santa_cat_ears.png","https://img.avatardecoration.com/decorations/cat_ears_and_lights.png","https://img.avatardecoration.com/decorations/mistletoe.png","https://img.avatardecoration.com/decorations/snow_hat_and_lights.png","https://img.avatardecoration.com/decorations/holly_branch.png","https://img.avatardecoration.com/decorations/winter_lights.png","https://img.avatardecoration.com/decorations/snow_shoveling.png","https://img.avatardecoration.com/decorations/snowfall.png","https://img.avatardecoration.com/decorations/lofi_headphones.png","https://img.avatardecoration.com/decorations/lofi_vinyl.png","https://img.avatardecoration.com/decorations/lofi_cat.png","https://img.avatardecoration.com/decorations/lofi_plants.png","https://img.avatardecoration.com/decorations/lofi_cup.png","https://img.avatardecoration.com/decorations/pixel_heart.png","https://img.avatardecoration.com/decorations/pixel_stars.png","https://img.avatardecoration.com/decorations/pixel_controller.png","https://img.avatardecoration.com/decorations/pixel_fireworks.png","https://img.avatardecoration.com/decorations/dog_1.png","https://img.avatardecoration.com/decorations/dog_2.png","https://img.avatardecoration.com/decorations/dog_3.png","https://img.avatardecoration.com/decorations/blanket_green.png","https://img.avatardecoration.com/decorations/blanket_orange.png","https://img.avatardecoration.com/decorations/blanket_pink.png","https://img.avatardecoration.com/decorations/blanket_purple.png","https://img.avatardecoration.com/decorations/box_white_blue.png","https://img.avatardecoration.com/decorations/box_blue_yellow.png","https://img.avatardecoration.com/decorations/box_green_red.png","https://img.avatardecoration.com/decorations/box_red_white.png","https://img.avatardecoration.com/decorations/box_red_white_blue.png","https://img.avatardecoration.com/decorations/confetti_festive.png","https://img.avatardecoration.com/decorations/confetti_fire.png","https://img.avatardecoration.com/decorations/confetti_ice.png","https://img.avatardecoration.com/decorations/confetti_mint.png","https://img.avatardecoration.com/decorations/confetti_star.png","https://img.avatardecoration.com/decorations/confetti_vaporwave.png","https://img.avatardecoration.com/decorations/ice_cube.png"];

const canvas = document.getElementById('mainCanvas');
const ctx = canvas.getContext('2d');
const gallery = document.getElementById('decorationGallery');
const searchInput = document.getElementById('search');

let userImg = null;
let decorationImg = null;

canvas.width = 600;
canvas.height = 600;

function init() {
  document.getElementById('count').innerText = allItems.length;
  renderGallery(allItems);
}

function renderGallery(list) {
  gallery.innerHTML = '';
  list.forEach(url => {
    const div = document.createElement('div');
    div.className = 'item';
    const img = document.createElement('img');
    img.src = url;
    img.loading = "lazy"; // Importante para performance com muitos itens
    div.onclick = () => selectDeco(url);
    div.appendChild(img);
    gallery.appendChild(div);
  });
}

function selectDeco(url) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    decorationImg = img;
    draw();
  };
  img.src = url;
}

document.getElementById('uploadInput').onchange = (e) => {
  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      userImg = img;
      document.getElementById('hint').style.display = 'none';
      draw();
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(e.target.files[0]);
};

function draw() {
  ctx.clearRect(0, 0, 600, 600);
  if (userImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 300, 260, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(userImg, 40, 40, 520, 520);
    ctx.restore();
  }
  if (decorationImg) {
    ctx.drawImage(decorationImg, 0, 0, 600, 600);
  }
}

function filterType(type) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  if(type === 'all') return renderGallery(allItems);
  const filtered = allItems.filter(url => url.includes(type));
  renderGallery(filtered);
}

function search() {
  const term = searchInput.value.toLowerCase();
  const filtered = allItems.filter(url => url.toLowerCase().includes(term));
  renderGallery(filtered);
}

document.getElementById('btnDownload').onclick = () => {
  const link = document.createElement('a');
  link.download = 'meu-avatar.png';
  link.href = canvas.toDataURL();
  link.click();
};

init();