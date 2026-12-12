const STORAGE_PRODUCTS = "ach_products_v2";
const STORAGE_WISHLIST = "ach_wishlist_v2";
const STORAGE_USER = "ach_user_v1", STORAGE_CART = "ach_cart_v1", STORAGE_ORDERS = "ach_orders_v1";
const starterProducts = [
  {
    "id": "sample-01",
    "category": "Digital Art",
    "title": "Moonlit Botanical Garden",
    "description": "A dreamy digital illustration of leaves and flowers beneath a glowing moon.",
    "price": 850,
    "creator": "Mira Studio",
    "image": "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999999000,
    "isSample": true
  },
  {
    "id": "sample-02",
    "category": "Digital Art",
    "title": "The Blue Hour",
    "description": "A calm abstract landscape in layered blue and violet tones.",
    "price": 720,
    "creator": "Nila Creates",
    "image": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999998000,
    "isSample": true
  },
  {
    "id": "sample-03",
    "category": "Digital Art",
    "title": "Wildflower Notes",
    "description": "A bright botanical art print inspired by a summer meadow.",
    "price": 640,
    "creator": "Paper Petals",
    "image": "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999997000,
    "isSample": true
  },
  {
    "id": "sample-04",
    "category": "Digital Art",
    "title": "Golden Abstract No. 1",
    "description": "Warm geometric shapes and expressive golden textures.",
    "price": 990,
    "creator": "Studio Aara",
    "image": "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999996000,
    "isSample": true
  },
  {
    "id": "sample-05",
    "category": "Digital Art",
    "title": "Dreamscape Portrait",
    "description": "A colourful contemporary portrait with playful shapes.",
    "price": 1100,
    "creator": "Aria Illustrates",
    "image": "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999995000,
    "isSample": true
  },
  {
    "id": "sample-06",
    "category": "Digital Art",
    "title": "Tiny Universe",
    "description": "A whimsical digital artwork imagining a tiny world among the stars.",
    "price": 780,
    "creator": "Kavi Artworks",
    "image": "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999994000,
    "isSample": true
  },
  {
    "id": "sample-07",
    "category": "Digital Art",
    "title": "Terracotta Forms",
    "description": "Minimal digital composition inspired by clay and earthy forms.",
    "price": 560,
    "creator": "Mira Studio",
    "image": "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999993000,
    "isSample": true
  },
  {
    "id": "sample-08",
    "category": "Digital Art",
    "title": "Ocean of Calm",
    "description": "Soft flowing forms inspired by the movement of the sea.",
    "price": 920,
    "creator": "Blue Fern Studio",
    "image": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999992000,
    "isSample": true
  },
  {
    "id": "sample-09",
    "category": "Digital Art",
    "title": "Colour Study: Joy",
    "description": "An energetic abstract colour study for a creative space.",
    "price": 680,
    "creator": "Studio Aara",
    "image": "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999991000,
    "isSample": true
  },
  {
    "id": "sample-10",
    "category": "Digital Art",
    "title": "Quiet Mountain Morning",
    "description": "A serene illustrated mountain scene in muted colours.",
    "price": 840,
    "creator": "Nila Creates",
    "image": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999990000,
    "isSample": true
  },
  {
    "id": "sample-11",
    "category": "Digital Art",
    "title": "Blooming Lines",
    "description": "A modern line-art botanical print with delicate details.",
    "price": 590,
    "creator": "Paper Petals",
    "image": "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999989000,
    "isSample": true
  },
  {
    "id": "sample-12",
    "category": "Digital Art",
    "title": "The Little Art Café",
    "description": "A cosy illustrated café scene for art and coffee lovers.",
    "price": 760,
    "creator": "Kavi Artworks",
    "image": "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999988000,
    "isSample": true
  },
  {
    "id": "sample-13",
    "category": "Digital Art",
    "title": "Sunset Shapes",
    "description": "A bold sunset-inspired abstract digital print.",
    "price": 880,
    "creator": "Aria Illustrates",
    "image": "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999987000,
    "isSample": true
  },
  {
    "id": "sample-14",
    "category": "Digital Art",
    "title": "Forest Whispers",
    "description": "Layered forest greens and delicate illustrated foliage.",
    "price": 950,
    "creator": "Blue Fern Studio",
    "image": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999986000,
    "isSample": true
  },
  {
    "id": "sample-15",
    "category": "Digital Art",
    "title": "Celestial Garden",
    "description": "A magical garden illustration with stars and botanical details.",
    "price": 1050,
    "creator": "Mira Studio",
    "image": "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999985000,
    "isSample": true
  },
  {
    "id": "sample-16",
    "category": "Digital Art",
    "title": "Modern Folk Flowers",
    "description": "A cheerful folk-art inspired floral composition.",
    "price": 620,
    "creator": "Paper Petals",
    "image": "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999984000,
    "isSample": true
  },
  {
    "id": "sample-17",
    "category": "Digital Art",
    "title": "Abstract Rhythm",
    "description": "A playful arrangement of shapes, lines and colour.",
    "price": 730,
    "creator": "Studio Aara",
    "image": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999983000,
    "isSample": true
  },
  {
    "id": "sample-18",
    "category": "Digital Art",
    "title": "Rainy Day Window",
    "description": "A nostalgic digital illustration of a rainy afternoon.",
    "price": 810,
    "creator": "Nila Creates",
    "image": "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999982000,
    "isSample": true
  },
  {
    "id": "sample-19",
    "category": "Digital Art",
    "title": "Garden of Small Things",
    "description": "A detailed collection of tiny illustrated plants and objects.",
    "price": 890,
    "creator": "Kavi Artworks",
    "image": "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999981000,
    "isSample": true
  },
  {
    "id": "sample-20",
    "category": "Digital Art",
    "title": "Peach Horizon",
    "description": "A soft peach-toned landscape print for a peaceful room.",
    "price": 670,
    "creator": "Aria Illustrates",
    "image": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999980000,
    "isSample": true
  },
  {
    "id": "sample-21",
    "category": "Handmade Craft",
    "title": "Earthbound Ceramic Vase",
    "description": "A hand-shaped ceramic vase with a warm, organic finish.",
    "price": 1200,
    "creator": "Clay & Soul",
    "image": "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999979000,
    "isSample": true
  },
  {
    "id": "sample-22",
    "category": "Handmade Craft",
    "title": "Sage Stoneware Cup",
    "description": "A tactile handmade cup finished in a soft sage glaze.",
    "price": 680,
    "creator": "Mitti Works",
    "image": "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999978000,
    "isSample": true
  },
  {
    "id": "sample-23",
    "category": "Handmade Craft",
    "title": "Sunrise Clay Planter",
    "description": "A small ceramic planter made for a favourite windowsill plant.",
    "price": 750,
    "creator": "Clay & Soul",
    "image": "https://images.unsplash.com/photo-1576021182211-9ea8dced3690?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999977000,
    "isSample": true
  },
  {
    "id": "sample-24",
    "category": "Handmade Craft",
    "title": "Woven Wall Bloom",
    "description": "A textured wall hanging woven by hand with natural fibres.",
    "price": 1450,
    "creator": "Thread Theory",
    "image": "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999976000,
    "isSample": true
  },
  {
    "id": "sample-25",
    "category": "Handmade Craft",
    "title": "Petal Drop Earrings",
    "description": "Lightweight handmade earrings inspired by flower petals.",
    "price": 520,
    "creator": "Little Loom Studio",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999975000,
    "isSample": true
  },
  {
    "id": "sample-26",
    "category": "Handmade Craft",
    "title": "Ocean Glass Pendant",
    "description": "A handmade pendant in sea-inspired colours and organic shapes.",
    "price": 890,
    "creator": "Bead & Branch",
    "image": "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999974000,
    "isSample": true
  },
  {
    "id": "sample-27",
    "category": "Handmade Craft",
    "title": "Miniature Clay Birds",
    "description": "A set of tiny hand-sculpted birds for a shelf or desk.",
    "price": 980,
    "creator": "Mitti Works",
    "image": "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999973000,
    "isSample": true
  },
  {
    "id": "sample-28",
    "category": "Handmade Craft",
    "title": "Natural Fibre Basket",
    "description": "A practical woven basket made slowly from natural fibres.",
    "price": 1150,
    "creator": "Thread Theory",
    "image": "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999972000,
    "isSample": true
  },
  {
    "id": "sample-29",
    "category": "Handmade Craft",
    "title": "Hand-painted Trinket Dish",
    "description": "A small ceramic dish with a one-of-a-kind painted pattern.",
    "price": 640,
    "creator": "Clay & Soul",
    "image": "https://images.unsplash.com/photo-1576021182211-9ea8dced3690?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999971000,
    "isSample": true
  },
  {
    "id": "sample-30",
    "category": "Handmade Craft",
    "title": "Beaded Garden Bracelet",
    "description": "A colourful bracelet assembled with carefully selected beads.",
    "price": 480,
    "creator": "Bead & Branch",
    "image": "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999970000,
    "isSample": true
  },
  {
    "id": "sample-31",
    "category": "Handmade Craft",
    "title": "Macramé Plant Hanger",
    "description": "A handmade knotted hanger to display a favourite indoor plant.",
    "price": 790,
    "creator": "Little Loom Studio",
    "image": "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999969000,
    "isSample": true
  },
  {
    "id": "sample-32",
    "category": "Handmade Craft",
    "title": "Carved Wooden Keepsake",
    "description": "A small hand-finished wooden keepsake with natural grain.",
    "price": 1350,
    "creator": "Wood & Wonder",
    "image": "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999968000,
    "isSample": true
  },
  {
    "id": "sample-33",
    "category": "Handmade Craft",
    "title": "Hand-thrown Tea Bowl",
    "description": "A rustic tea bowl shaped and glazed by hand.",
    "price": 920,
    "creator": "Mitti Works",
    "image": "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999967000,
    "isSample": true
  },
  {
    "id": "sample-34",
    "category": "Handmade Craft",
    "title": "Colour Pop Clay Studs",
    "description": "Small polymer-clay stud earrings in bright playful colours.",
    "price": 390,
    "creator": "Little Loom Studio",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999966000,
    "isSample": true
  },
  {
    "id": "sample-35",
    "category": "Handmade Craft",
    "title": "Handwoven Table Runner",
    "description": "A textured table runner woven in a warm neutral palette.",
    "price": 1680,
    "creator": "Thread Theory",
    "image": "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999965000,
    "isSample": true
  },
  {
    "id": "sample-36",
    "category": "Handmade Craft",
    "title": "Pressed Flower Frame",
    "description": "A delicate framed arrangement made with real pressed flowers.",
    "price": 1050,
    "creator": "Wild Fern Handmade",
    "image": "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999964000,
    "isSample": true
  },
  {
    "id": "sample-37",
    "category": "Handmade Craft",
    "title": "Ceramic Incense Holder",
    "description": "A minimal ceramic holder made for quiet everyday rituals.",
    "price": 570,
    "creator": "Clay & Soul",
    "image": "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999963000,
    "isSample": true
  },
  {
    "id": "sample-38",
    "category": "Handmade Craft",
    "title": "Hand-painted Mini Tray",
    "description": "A small decorative tray with a cheerful hand-painted finish.",
    "price": 720,
    "creator": "Wood & Wonder",
    "image": "https://images.unsplash.com/photo-1576021182211-9ea8dced3690?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999962000,
    "isSample": true
  },
  {
    "id": "sample-39",
    "category": "Handmade Craft",
    "title": "Textile Flower Brooch",
    "description": "A soft fabric flower brooch assembled by hand.",
    "price": 450,
    "creator": "Wild Fern Handmade",
    "image": "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999961000,
    "isSample": true
  },
  {
    "id": "sample-40",
    "category": "Handmade Craft",
    "title": "Sculpted Abstract Figurine",
    "description": "A one-of-a-kind small sculptural object for a creative shelf.",
    "price": 1550,
    "creator": "Mitti Works",
    "image": "https://images.unsplash.com/photo-1576021182211-9ea8dced3690?auto=format&fit=crop&w=900&q=85",
    "createdAt": 1759999960000,
    "isSample": true
  }
];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function readStorage(key, fallback) { try { const value=JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; } }
function getProducts() {
  const saved = readStorage(STORAGE_PRODUCTS, null);
  if (saved) return saved;
  localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(starterProducts));
  return [...starterProducts];
}
function saveProducts(items) { localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(items)); }
function getWishlist() { return readStorage(STORAGE_WISHLIST, []); }
function saveWishlist(items) { localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(items)); }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function money(amount) { return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(amount)||0); }
function toast(message) { const node=$("#toast"); node.textContent=message; node.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>node.classList.remove("show"),2300); }
let pendingAfterLogin = null;
function showView(name) {
  const allowed=["home","marketplace","sell","wishlist","about","cart","orders"]; if(!allowed.includes(name)) name="home";
  $$(".view").forEach(v=>v.classList.remove("active-view"));
  document.getElementById(name+"View").classList.add("active-view");
  $$(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.view===name));
  $("#mainNav").classList.remove("open");
  history.replaceState(null,"",name==="home"?location.pathname:"#"+name);
  window.scrollTo({top:0,behavior:"smooth"}); renderAll();
}
function productCard(p, owner=false) {
  const saved=getWishlist().includes(p.id);
  return `<article class="product-card"><div class="product-image">
    <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80'">
    <span class="product-tag">${escapeHTML(p.category)}</span>
    ${owner?"":`<button class="heart-button ${saved?"saved":""}" data-heart="${escapeHTML(p.id)}" aria-label="Toggle wishlist">${saved?"♥":"♡"}</button>`}
    </div><div class="product-info"><p class="creator">BY ${escapeHTML(p.creator).toUpperCase()}</p><h3>${escapeHTML(p.title)}</h3>
    <div class="product-bottom"><span class="price">${money(p.price)}</span><div class="product-actions">
    ${owner?`<button class="mini-action" data-view-image="${escapeHTML(p.id)}">View image</button><button class="mini-action" data-edit="${escapeHTML(p.id)}">Edit</button><button class="mini-action danger-action" data-delete="${escapeHTML(p.id)}">Delete</button>`:`<button class="mini-action" data-details="${escapeHTML(p.id)}">View</button><button class="mini-action buy-action" data-buy="${escapeHTML(p.id)}">Buy now</button><button class="mini-action" data-cart-add="${escapeHTML(p.id)}">Add to cart</button>`}
    </div></div></div></article>`;
}
function renderProducts(target,items,owner=false) { if(target) target.innerHTML=items.map(p=>productCard(p,owner)).join(""); }
function renderAll() {
  const products=getProducts();
  renderProducts($("#featuredGrid"),products.slice(0,8));
  renderMarketplace(); renderWishlist(); renderMyListings(); renderCart(); renderOrders(); updateAccount();
  $("#wishlistCount").textContent=getWishlist().length;
}
function renderMarketplace() {
  const q=($("#searchInput")?.value||"").trim().toLowerCase(), cat=$("#categoryFilter")?.value||"all", sort=$("#sortFilter")?.value||"newest";
  let items=getProducts().filter(p=>[p.title,p.description,p.creator,p.category].join(" ").toLowerCase().includes(q)&&(cat==="all"||p.category===cat));
  if(sort==="low") items.sort((a,b)=>a.price-b.price); else if(sort==="high") items.sort((a,b)=>b.price-a.price); else items.sort((a,b)=>b.createdAt-a.createdAt);
  renderProducts($("#marketGrid"),items); $("#resultsCount").textContent=`${items.length} ${items.length===1?"creation":"creations"} found`;
  $("#emptyState").classList.toggle("hidden",items.length>0);
}
function renderWishlist() {
  const ids=getWishlist(), items=getProducts().filter(p=>ids.includes(p.id));
  renderProducts($("#wishlistGrid"),items); $("#wishlistEmpty").classList.toggle("hidden",items.length>0);
}
function renderMyListings() {
  const items=getProducts().filter(p=>!p.isSample);
  renderProducts($("#myListingsGrid"),items,true);
  if(!items.length) $("#myListingsGrid").innerHTML='<div class="empty-state"><span>✿</span><h3>Your first creation starts here</h3><p>Use the listing form above to share your work.</p></div>';
}
function toggleWishlist(id) {
  const ids=getWishlist(), next=ids.includes(id)?ids.filter(x=>x!==id):[...ids,id];
  saveWishlist(next); renderAll(); toast(ids.includes(id)?"Removed from wishlist":"Added to wishlist");
}
function resetForm() {
  $("#productForm").reset(); $("#editingId").value=""; $("#formTitle").textContent="List your creation";
  $("#submitProduct").innerHTML='Publish creation <span>↗</span>'; $("#cancelEdit").classList.add("hidden"); $("#formMessage").textContent="";
}
function editProduct(id) {
  const p=getProducts().find(x=>x.id===id); if(!p)return;
  $("#editingId").value=p.id; $("#productCategory").value=p.category; $("#productTitle").value=p.title;
  $("#productDescription").value=p.description; $("#productPrice").value=p.price; $("#creatorName").value=p.creator;
  $("#productImage").value=p.image; $("#formTitle").textContent="Update your creation";
  $("#submitProduct").textContent="Save changes"; $("#cancelEdit").classList.remove("hidden");
  showView("sell"); $("#productTitle").focus();
}
function deleteProduct(id) {
  if(!confirm("Delete this listing?"))return;
  saveProducts(getProducts().filter(p=>p.id!==id)); saveWishlist(getWishlist().filter(x=>x!==id));
  renderAll(); toast("Listing deleted");
}
function showDetails(id) {
  const p=getProducts().find(x=>x.id===id); if(!p)return;
  alert(`${p.title}\n${p.category}\n\n${p.description}\n\nCreator: ${p.creator}\nPrice: ${money(p.price)}\n\nDemo checkout will be added in a later phase.`);
}

function readBox(key, fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function writeBox(key,val){localStorage.setItem(key,JSON.stringify(val))}
function currentUser(){return readBox(STORAGE_USER,null)}
function cart(){return readBox(STORAGE_CART,[])}
function orders(){return readBox(STORAGE_ORDERS,[])}
function updateAccount(){
 const u=currentUser(); $("#accountButton").textContent=u?`${u.name} · ${u.role==="both"?"Buyer + Seller":u.role==="seller"?"Seller":"Buyer"}`:"Login";
 $("#cartCount").textContent=cart().reduce((n,x)=>n+x.qty,0);
}
function needLogin(afterLogin=null){
 if(!currentUser()){$("#loginOverlay").classList.remove("hidden");pendingAfterLogin=afterLogin;return false}
 return true;
}
function canSell(){
 if(!needLogin(()=>{canSell();if(currentUser()?.role!=="buyer")showView("sell")}))return false;
 const r=currentUser().role;
 if(r==="buyer"){toast("To sell creations, sign in as Seller or Both from Login.");return false}
 return true;
}
function showPurchasePopup(title,message){
 $("#purchaseTitle").textContent=title;
 $("#purchaseMessage").textContent=message;
 $("#purchaseOverlay").classList.remove("hidden");
}
function addToCart(id,buyNow=false){
 if(!needLogin(()=>addToCart(id,buyNow)))return;
 const p=getProducts().find(x=>x.id===id);if(!p)return;
 const c=cart(), found=c.find(x=>x.id===id);if(found)found.qty++;else c.push({id,qty:1});
 writeBox(STORAGE_CART,c);updateAccount();renderCart();
 if(buyNow){showPurchasePopup("Added to your bag!",`${p.title} has been added to your shopping bag. You can review it and continue to checkout.`);}
 else toast("Added to your cart!");
}
function renderCart(){
 const c=cart(), ps=getProducts(), root=$("#cartItems");
 if(!c.length){root.innerHTML='<div class="empty-state"><span>🛍️</span><h3>Your cart is empty</h3><p>Discover a creation made just for you.</p><button class="button button-dark" data-view="marketplace">Explore creations</button></div>';$("#cartSummary").innerHTML="";return}
 root.innerHTML=c.map(x=>{const p=ps.find(y=>y.id===x.id);if(!p)return "";return `<article class="order-row"><img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}"><div class="order-main"><b>${escapeHTML(p.title)}</b><small>${escapeHTML(p.category)} · by ${escapeHTML(p.creator)}</small><strong>${money(p.price)} × ${x.qty}</strong></div><div class="order-controls"><button data-qty-minus="${p.id}">−</button><span>${x.qty}</span><button data-qty-plus="${p.id}">+</button><button class="mini-action danger-action" data-cart-remove="${p.id}">Remove</button></div></article>`}).join("");
 const total=c.reduce((sum,x)=>{const p=ps.find(y=>y.id===x.id);return sum+(p?p.price*x.qty:0)},0);
 $("#cartSummary").innerHTML=`<h3>Order total <strong>${money(total)}</strong></h3><button class="button button-dark" id="checkoutButton">Proceed to checkout ↗</button><p>Demo checkout – no real payment is collected.</p>`;
}
function renderOrders(){
 const u=currentUser(), list=orders().filter(o=>!u||o.buyer===u.name);
 $("#ordersList").innerHTML=list.length?list.slice().reverse().map(o=>`<article class="order-row"><div class="order-main"><b>Order #${o.id.slice(-7)}</b><small>${new Date(o.date).toLocaleString()} · ${escapeHTML(o.status)}</small><p>${o.items.map(i=>`${escapeHTML(i.title)} × ${i.qty}`).join(", ")}</p><strong>${money(o.total)}</strong><small>Delivery: ${escapeHTML(o.address)} · ${escapeHTML(o.phone)}</small></div></article>`).join(""):'<div class="empty-state"><span>♡</span><h3>No purchases yet</h3><p>Your confirmed purchases and checkout details will appear here.</p><button class="button button-dark" data-view="marketplace">Browse creations</button></div>';
}
function checkout(){
 if(!needLogin())return;const c=cart(),ps=getProducts();if(!c.length)return;
 const buyer=currentUser().name;
 const phone=prompt("Contact phone number:");if(!phone)return;
 const address=prompt("Delivery address (or enter 'Digital delivery' for digital art):");if(!address)return;
 const items=c.map(x=>{const p=ps.find(y=>y.id===x.id);return p?{id:p.id,title:p.title,price:p.price,qty:x.qty,creator:p.creator}:null}).filter(Boolean);
 const total=items.reduce((s,x)=>s+x.price*x.qty,0);
 const list=orders();list.push({id:"ACH"+Date.now(),buyer,phone,address,items,total,date:Date.now(),status:"Order confirmed (demo)"});
 writeBox(STORAGE_ORDERS,list);writeBox(STORAGE_CART,[]);updateAccount();renderCart();renderOrders();toast("Your order has been confirmed!");showView("orders");
}
function showDetails(id,imageOnly=false){
 const p=getProducts().find(x=>x.id===id);if(!p)return;
 $("#detailContent").innerHTML=`<img class="detail-image" src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}"><div class="detail-copy"><p class="eyebrow">${escapeHTML(p.category)}</p><h2>${escapeHTML(p.title)}</h2><p>${escapeHTML(p.description)}</p><p>Created by <b>${escapeHTML(p.creator)}</b></p><h3>${money(p.price)}</h3>${imageOnly?"":`<button class="button button-dark" data-buy="${p.id}">Buy now ↗</button> <button class="button button-light" data-cart-add="${p.id}">Add to cart</button>`}</div>`;
 $("#detailOverlay").classList.remove("hidden");
}

document.addEventListener("click",e=>{
  const v=e.target.closest("[data-view]"); if(v){e.preventDefault();if(v.dataset.view==="sell"&&!canSell())return;showView(v.dataset.view);return;}
  const b=e.target.closest("[data-buy]");if(b){$("#detailOverlay").classList.add("hidden");addToCart(b.dataset.buy,true);return;}
  const ca=e.target.closest("[data-cart-add]");if(ca){$("#detailOverlay").classList.add("hidden");addToCart(ca.dataset.cartAdd);return;}
  const vi=e.target.closest("[data-view-image]");if(vi){showDetails(vi.dataset.viewImage,true);return;}
  const rm=e.target.closest("[data-cart-remove]");if(rm){writeBox(STORAGE_CART,cart().filter(x=>x.id!==rm.dataset.cartRemove));renderCart();updateAccount();return;}
  const qp=e.target.closest("[data-qty-plus]");if(qp){const c=cart(),x=c.find(x=>x.id===qp.dataset.qtyPlus);if(x)x.qty++;writeBox(STORAGE_CART,c);renderCart();updateAccount();return;}
  const qm=e.target.closest("[data-qty-minus]");if(qm){const c=cart(),x=c.find(x=>x.id===qm.dataset.qtyMinus);if(x)x.qty--;writeBox(STORAGE_CART,c.filter(x=>x.qty>0));renderCart();updateAccount();return;}
  const h=e.target.closest("[data-heart]"); if(h){toggleWishlist(h.dataset.heart);return;}
  const ed=e.target.closest("[data-edit]"); if(ed){editProduct(ed.dataset.edit);return;}
  const del=e.target.closest("[data-delete]"); if(del){deleteProduct(del.dataset.delete);return;}
  const d=e.target.closest("[data-details]"); if(d)showDetails(d.dataset.details);
});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#wishlistShortcut").addEventListener("click",()=>showView("wishlist"));
$("#searchInput").addEventListener("input",renderMarketplace);
$("#categoryFilter").addEventListener("change",renderMarketplace);
$("#sortFilter").addEventListener("change",renderMarketplace);
$("#clearFilters").addEventListener("click",()=>{$("#searchInput").value="";$("#categoryFilter").value="all";$("#sortFilter").value="newest";renderMarketplace();});
$("#cancelEdit").addEventListener("click",resetForm);
$("#productForm").addEventListener("submit",e=>{
  e.preventDefault();if(!canSell())return; const id=$("#editingId").value, items=getProducts(), old=items.find(p=>p.id===id);
  const p={id:id||"creator-"+Date.now(),category:$("#productCategory").value,title:$("#productTitle").value.trim(),
    description:$("#productDescription").value.trim(),price:Number($("#productPrice").value),creator:$("#creatorName").value.trim(),
    image:$("#productImage").value.trim()||old?.image||"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
    createdAt:old?.createdAt||Date.now(),isSample:false};
  if(!p.title||!p.description||!p.creator||!Number.isFinite(p.price)||p.price<1){$("#formMessage").textContent="Please complete all fields with a valid price.";return;}
  if(id){saveProducts(items.map(x=>x.id===id?p:x));toast("Listing updated");}
  else{saveProducts([p,...items]);toast("Your creation has been published");}
  resetForm(); renderAll(); showView("sell");
});

$("#loginForm").addEventListener("submit",e=>{
 e.preventDefault();const name=$("#loginName").value.trim();
 if(!name){toast("Please enter your name to continue.");return;}
 writeBox(STORAGE_USER,{name,role:$("#loginRole").value});
 $("#loginOverlay").classList.add("hidden");updateAccount();toast(`Welcome, ${name}!`);
 const action=pendingAfterLogin;pendingAfterLogin=null;if(action)action();
});
$("#accountButton").addEventListener("click",()=>{const u=currentUser();if(u){if(confirm("Sign out from this demo account?")){localStorage.removeItem(STORAGE_USER);$("#loginOverlay").classList.remove("hidden");updateAccount();}}else $("#loginOverlay").classList.remove("hidden");});
$("#cartShortcut").addEventListener("click",()=>{if(needLogin(()=>showView("cart")))showView("cart")});
$("#closeDetail").addEventListener("click",()=>$("#detailOverlay").classList.add("hidden"));
$("#closePurchase").addEventListener("click",()=>$("#purchaseOverlay").classList.add("hidden"));
$("#purchaseContinue").addEventListener("click",()=>$("#purchaseOverlay").classList.add("hidden"));
$("#purchaseGoCart").addEventListener("click",()=>{$("#purchaseOverlay").classList.add("hidden");showView("cart")});
$("#purchaseOverlay").addEventListener("click",e=>{if(e.target.id==="purchaseOverlay")$("#purchaseOverlay").classList.add("hidden")});
$("#detailOverlay").addEventListener("click",e=>{if(e.target.id==="detailOverlay")$("#detailOverlay").classList.add("hidden")});
document.addEventListener("click",e=>{if(e.target.id==="checkoutButton")checkout();});

$("#year").textContent=new Date().getFullYear();
const firstView=location.hash.slice(1); showView(["marketplace","sell","wishlist","about","cart","orders"].includes(firstView)?firstView:"home");
if(!currentUser())$("#loginOverlay").classList.remove("hidden");else{$("#loginOverlay").classList.add("hidden");updateAccount();}
