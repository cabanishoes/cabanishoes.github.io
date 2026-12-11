// ============================================================================
// CABANI SHOES — 4_admin_panel.js (1-QISM: Core Admin, Products & Discounts)
// 3_mijoz_client.js DAN KEYIN yuklanadi.
// Developed by Dilmurod Xamroqulov (@dilmurod_tm)
// ============================================================================

// ================= 1. ADMIN PANEL LIFECYCLE, TABS & STATS =================
async function openAdminPanel() {
  if (!state.adminLoggedIn) {
    if (typeof openAdminLoginModal === 'function') openAdminLoginModal();
    return;
  }

  const isOwner = state.adminRole === 'owner';
  const l = state.lang || 'ru';
  const roleTag = l === 'ru'
    ? (isOwner ? '👑 ГЛАВНЫЙ АДМИН' : '🛡 ПОМОЩНИК')
    : l === 'en'
    ? (isOwner ? '👑 OWNER ADMIN' : '🛡 ASSISTANT')
    : (isOwner ? '👑 BOSH ADMIN' : '🛡 YORDAMCHI');
  const cleanName = String(state.currentAdminName || 'Admin')
    .replace(/\((Главный админ|Bosh admin|Owner)\)/gi, '')
    .trim();

  const whoBadge = document.getElementById('adminWhoBadge');
  if (whoBadge) whoBadge.textContent = `${roleTag} • ${cleanName}`;

  ['admTabBtnPending', 'admTabBtnAdmins', 'admTabBtnControl'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = isOwner ? 'inline-flex' : 'none';
  });

  const bulkModeSel = document.getElementById('bulkModeSelect');
  if (bulkModeSel) {
    const realOpt = bulkModeSel.querySelector('option[value="real"]');
    if (realOpt) {
      realOpt.disabled = !isOwner;
      realOpt.textContent = isOwner
        ? t('admModeReal')
        : (l === 'ru'
          ? '🔒 Реальная скидка (Только Главный админ)'
          : l === 'en'
          ? '🔒 Real Discount (Owner only)'
          : '🔒 Haqiqiy chegirma (Faqat Bosh admin)');
    }
    if (!isOwner && bulkModeSel.value === 'real') bulkModeSel.value = 'marketing';
  }

  document.getElementById('adminPanel')?.classList.add('open');
  document.body.classList.add('no-scroll');

  await fetchStorefrontData();

  const loaders = [loadAdminHistory()];
  if (typeof window.loadAdminOrders === 'function') loaders.push(window.loadAdminOrders());
  if (typeof window.loadStockMovements === 'function') loaders.push(window.loadStockMovements());
  if (typeof window.loadAdminChatThreads === 'function') loaders.push(window.loadAdminChatThreads(true));
  if (isOwner) {
    if (typeof window.loadPendingChanges === 'function') loaders.push(window.loadPendingChanges());
    if (typeof window.loadManagedAdmins === 'function') loaders.push(window.loadManagedAdmins());
    if (typeof window.loadControlCenter === 'function') loaders.push(window.loadControlCenter());
  }
  await Promise.all(loaders);

  renderAllAdminViews();
  if (typeof window.applyExactAdminLocalization === 'function') window.applyExactAdminLocalization();
  if (typeof window.localizeChatAndBannerV28 === 'function') window.localizeChatAndBannerV28();
}

async function closeAdminPanel() {
  document.getElementById('adminPanel')?.classList.remove('open');
  document.body.classList.remove('no-scroll');
  if (typeof window.stopAdminChatPolling === 'function') window.stopAdminChatPolling();

  await fetchStorefrontData();
  applySiteSettingsLinks();
  renderPromoBanner();
  renderHeroSlider();
  renderCategories();
  renderProducts();
  renderRecentlyViewed();
}

async function logoutAdmin() {
  await db.auth.signOut().catch(() => {});
  if (typeof clearAdminState === 'function') {
    clearAdminState();
  } else {
    state.adminLoggedIn = false;
    state.adminUser = null;
    state.adminRole = null;
    state.currentAdminName = 'Admin';
  }
  await closeAdminPanel();
}

function switchAdminTab(tabName) {
  if ((tabName === 'pending' || tabName === 'admins' || tabName === 'control') && state.adminRole !== 'owner') {
    return;
  }
  document.querySelectorAll('.admin-tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tabName);
  });
  document.querySelectorAll('.admin-tab-pane').forEach(p => {
    p.classList.toggle('active', p.id === `adm-tab-${tabName}`);
  });

  if (tabName === 'orders' && typeof window.loadAdminOrders === 'function') window.loadAdminOrders();
  if (tabName === 'discounts') loadAdminHistory();
  if (tabName === 'trash') renderAdminTrash();
  if (tabName === 'comments' && typeof window.loadAdminComments === 'function') window.loadAdminComments();
  if (tabName === 'pending' && typeof window.loadPendingChanges === 'function') window.loadPendingChanges();
  if (tabName === 'warehouse' && typeof window.refreshWarehouseData === 'function') window.refreshWarehouseData();
  if (tabName === 'admins' && typeof window.loadManagedAdmins === 'function') window.loadManagedAdmins();
  if (tabName === 'control' && typeof window.loadControlCenter === 'function') window.loadControlCenter();
  if (tabName === 'chat') {
    if (typeof window.loadAdminChatThreads === 'function') window.loadAdminChatThreads(false);
    if (typeof window.startAdminChatPolling === 'function') window.startAdminChatPolling();
  } else if (typeof window.stopAdminChatPolling === 'function') {
    window.stopAdminChatPolling();
  }
}

function renderAllAdminViews() {
  renderAdminStats();
  renderAdminProducts();
  renderAdminHistory();
  renderAdminTrash();
  populateAdminDropdowns();
  if (typeof window.renderAdminCategories === 'function') window.renderAdminCategories();
  if (typeof window.renderAdminBanners === 'function') window.renderAdminBanners();
  if (typeof window.renderAdminOrders === 'function') window.renderAdminOrders();
  if (typeof window.renderAdminCommentsControls === 'function') window.renderAdminCommentsControls();
  if (typeof window.populateSettingsForm === 'function') window.populateSettingsForm();
  if (typeof window.applyExactAdminLocalization === 'function') window.applyExactAdminLocalization();
  if (typeof window.localizeChatAndBannerV28 === 'function') window.localizeChatAndBannerV28();
}

function renderAdminStats() {
  const mount = document.getElementById('adminStatsGrid');
  if (!mount) return;
  const total = (state.allProducts || []).length;
  const discounted = (state.allProducts || []).filter(p => Number(p.discount_percent) > 0 || (p.old_price && Number(p.old_price) > Number(p.price))).length;
  const newOrders = (state.orders || []).filter(o => o.status === 'new').length;
  const activeBans = (state.banners || []).length;

  mount.innerHTML = `
    <div class="stat-box"><div class="stat-label">${t('admTabProducts')}</div><div class="stat-val">${total}</div></div>
    <div class="stat-box"><div class="stat-label">${t('discounts')}</div><div class="stat-val">${discounted}</div></div>
    <div class="stat-box"><div class="stat-label">${t('admTabOrders')} (new)</div><div class="stat-val" style="color:var(--accent-gold);">${newOrders}</div></div>
    <div class="stat-box"><div class="stat-label">${t('admTabBanners')}</div><div class="stat-val">${activeBans}</div></div>
  `;
}

function populateAdminDropdowns() {
  const catOpts = `<option value="">— ${t('all')} —</option>` + (state.categories || []).map(c =>
    `<option value="${c.id}">${escapeHtml(getLoc(c, 'name'))}</option>`
  ).join('');

  const bulkSel = document.getElementById('bulkCatSelect');
  const banSel = document.getElementById('banTargetCat');
  if (bulkSel) {
    const prev = bulkSel.value;
    bulkSel.innerHTML = catOpts;
    if (prev) bulkSel.value = prev;
  }
  if (banSel) {
    const prev = banSel.value;
    banSel.innerHTML = catOpts;
    if (prev) banSel.value = prev;
  }
  renderPfCategoriesPicker();
}

// ================= 2. PRODUCTS LIST, MULTI-CATEGORY & AUTO-TRANSLATE =================
function renderAdminProducts() {
  const mount = document.getElementById('adminProductsList');
  if (!mount) return;
  const q = (document.getElementById('admProdSearch')?.value || '').trim().toLowerCase();
  const list = (state.allProducts || []).filter(p =>
    !q || `${p.name_ru || ''} ${p.name_uz || ''} ${p.name_en || ''} ${p.article || ''}`.toLowerCase().includes(q)
  );

  if (list.length === 0) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:20px;">Пусто / Bo‘sh</p>`;
    return;
  }

  const viewsTitle = state.lang === 'uz' ? 'Ko‘rilganlar soni' : state.lang === 'en' ? 'Product views' : 'Просмотры товара';

  mount.innerHTML = list.map(p => {
    const firstM = (Array.isArray(p.media) && p.media[0]) || null;
    const firstColImg = (!firstM && Array.isArray(p.colors))
      ? (p.colors.find(c => Array.isArray(c.gallery) && c.gallery[0])?.gallery?.[0] || '')
      : '';
    const thumb = firstM
      ? (firstM.type === 'video'
        ? `<div style="display:flex;align-items:center;justify-content:center;height:100%;background:#0B192C;color:#fff;">▶</div>`
        : `<img src="${escapeHtml(firstM.url)}" alt="" />`)
      : firstColImg
      ? `<img src="${escapeHtml(typeof firstColImg === 'string' ? firstColImg : firstColImg.url)}" alt="" />`
      : `<div style="display:flex;align-items:center;justify-content:center;height:100%;">👟</div>`;

    const title = getLoc(p, 'name');
    const viewsCnt = Number(p.views_count) || 0;

    return `
      <div class="admin-item-row" style="opacity:${p.is_active === false ? '0.55' : '1'};">
        <div class="admin-item-thumb">${thumb}</div>
        <div class="admin-item-info">
          <div class="admin-item-title">
            ${escapeHtml(title)}
            ${p.article ? `<span style="color:var(--text-muted);font-size:11.5px;">(${escapeHtml(p.article)})</span>` : ''}
            <span class="adm-views-pill" title="${viewsTitle}">👁 ${viewsCnt}</span>
          </div>
          <div class="admin-item-sub">
            <strong>${formatPrice(p.price)}</strong>
            ${p.discount_percent ? `<span style="color:var(--danger);font-weight:700;margin-left:5px;">-${p.discount_percent}%</span>` : ''}
            • ${(p.sizes || []).join(', ') || '—'}
          </div>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="btn-mini" onclick="openProductFormModal('${p.id}')">✏️</button>
          <button type="button" class="btn-mini" onclick="toggleProductActive('${p.id}', ${p.is_active === false})">${p.is_active === false ? '👁' : '🙈'}</button>
          <button type="button" class="btn-mini danger" onclick="deleteProduct('${p.id}')">🗑</button>
        </div>
      </div>`;
  }).join('');
}

function renderPfCategoriesPicker() {
  const mount = document.getElementById('pfCategoriesPicker');
  if (!mount) return;
  if (!state.categories || state.categories.length === 0) {
    mount.innerHTML = `<span class="form-hint">Avval kategoriya qo‘shing</span>`;
    return;
  }
  mount.innerHTML = state.categories.map(c => {
    const active = (state.pfCategoryIds || []).includes(c.id);
    return `<button type="button" class="cat-multi-chip ${active ? 'active' : ''}" onclick="togglePfCategory('${c.id}')">${active ? '✓ ' : ''}${escapeHtml(getLoc(c, 'name'))}</button>`;
  }).join('');
}

function togglePfCategory(catId) {
  if (!Array.isArray(state.pfCategoryIds)) state.pfCategoryIds = [];
  const idx = state.pfCategoryIds.indexOf(catId);
  if (idx > -1) state.pfCategoryIds.splice(idx, 1);
  else state.pfCategoryIds.push(catId);
  renderPfCategoriesPicker();
}

async function autoTranslateProduct() {
  showToast('🌐 Tarjima qilinmoqda (RU ↔ UZ ↔ EN)...');
  const ok1 = await autoTranslateTriplet('pfNameRu', 'pfNameUz', 'pfNameEn');
  const ok2 = await autoTranslateTriplet('pfDescRu', 'pfDescUz', 'pfDescEn');
  if (!ok1 && !ok2) {
    showToast('Avval biror tilda nom yoki tavsif yozing');
    return;
  }
  showToast('✅ Barcha tillarga tarjima qilindi!');
}

async function autoTranslateExtraSections() {
  showToast('🌐 Tarjima qilinmoqda...');
  await Promise.all([
    autoTranslateTriplet('pfMatRu', 'pfMatUz', 'pfMatEn'),
    autoTranslateTriplet('pfSoleRu', 'pfSoleUz', 'pfSoleEn'),
    autoTranslateTriplet('pfDelivRu', 'pfDelivUz', 'pfDelivEn'),
    autoTranslateTriplet('pfStoreRu', 'pfStoreUz', 'pfStoreEn')
  ]);
  showToast('✅ 4 bo‘lim tarjima qilindi!');
}

// ================= 3. MEDIA UPLOADER & PRICE SYNC =================
function syncDiscountFromPrices() {
  const price = Number(document.getElementById('pfPrice')?.value) || 0;
  const oldP = Number(document.getElementById('pfOldPrice')?.value) || 0;
  const discEl = document.getElementById('pfDiscountPct');
  if (discEl) {
    discEl.value = (oldP > price && price > 0) ? Math.round((1 - price / oldP) * 100) : 0;
  }
}

function syncOldPriceFromPercent() {
  const price = Number(document.getElementById('pfPrice')?.value) || 0;
  const pct = Number(document.getElementById('pfDiscountPct')?.value) || 0;
  const oldEl = document.getElementById('pfOldPrice');
  if (!oldEl) return;
  if (price > 0 && pct > 0 && pct < 95) {
    oldEl.value = Math.round((price / (1 - pct / 100)) / 1000) * 1000;
  } else if (pct === 0) {
    oldEl.value = '';
  }
}

async function handleMediaFilesSelected(files) {
  if (!files || files.length === 0) return;
  const statusEl = document.getElementById('uploadStatusText');
  const saveBtn = document.getElementById('pfSaveBtn');
  state.isUploadingMedia = true;
  if (saveBtn) saveBtn.disabled = true;

  for (const file of Array.from(files)) {
    const isVideo = file.type.startsWith('video/');
    const currentImages = state.pfMediaList.filter(m => m.type === 'image').length;
    if (!isVideo && currentImages >= 10) {
      showToast('Максимум 10 фото / Maksimum 10 ta rasm');
      break;
    }
    if (isVideo && file.size > 5 * 1024 * 1024) {
      showToast('⚠️ Eslatma: iloji boricha 5 MB gacha video yuklang');
    }

    if (statusEl) statusEl.textContent = `⏳ Загрузка: ${file.name}...`;
    try {
      const uploadBlob = isVideo ? file : await compressImageFile(file);
      const ext = isVideo ? (file.name.split('.').pop() || 'mp4') : 'webp';
      const path = `products/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;

      const { error } = await db.storage.from(STORAGE_BUCKET).upload(path, uploadBlob, {
        contentType: isVideo ? file.type : 'image/webp',
        upsert: false
      });
      if (error) throw error;

      const { data: pubData } = db.storage.from(STORAGE_BUCKET).getPublicUrl(path);
      state.pfMediaList.push({ type: isVideo ? 'video' : 'image', url: pubData.publicUrl });
      renderPfMediaPreview();
    } catch (err) {
      console.error('Upload error:', err);
      showToast('Ошибка загрузки: ' + (err.message || 'Storage'));
    }
  }

  const inp = document.getElementById('pfMediaInput');
  if (inp) inp.value = '';
  if (statusEl) statusEl.textContent = t('admUploadClick');
  state.isUploadingMedia = false;
  if (saveBtn) saveBtn.disabled = false;
}

function renderPfMediaPreview() {
  const wrap = document.getElementById('pfMediaPreview');
  if (!wrap) return;
  wrap.innerHTML = (state.pfMediaList || []).map((m, i) => `
    <div class="media-prev-item">
      ${m.type === 'video' ? `<video src="${escapeHtml(m.url)}" muted playsinline></video>` : `<img src="${escapeHtml(m.url)}" alt="" />`}
      <button type="button" class="media-prev-del" onclick="removePfMedia(${i})">✕</button>
      <div class="media-prev-order">
        ${i > 0 ? `<button type="button" onclick="movePfMedia(${i}, -1)">‹</button>` : ''}
        ${i < state.pfMediaList.length - 1 ? `<button type="button" onclick="movePfMedia(${i}, 1)">›</button>` : ''}
      </div>
    </div>`).join('');
}

async function removePfMedia(idx) {
  const removed = state.pfMediaList.splice(idx, 1);
  renderPfMediaPreview();
  await deleteMediaFromStorage(removed);
}

function movePfMedia(idx, dir) {
  const target = idx + dir;
  if (target < 0 || target >= state.pfMediaList.length) return;
  [state.pfMediaList[idx], state.pfMediaList[target]] = [state.pfMediaList[target], state.pfMediaList[idx]];
  renderPfMediaPreview();
}

// ================= 4. COLOR -> PHOTO -> SIZE + QTY BUILDER =================
function buildPfColorPalette() {
  const el = document.getElementById('pfColorPalette');
  if (!el) return;
  el.innerHTML = COLOR_PALETTE.map((c, idx) =>
    `<button type="button" class="color-swatch" style="background:${c.hex};" title="${escapeHtml(c.ru)} / ${escapeHtml(c.uz)}" onclick="addPfColor(${idx})"></button>`
  ).join('');
}

function scrollToColorPicker() {
  const el = document.getElementById('pfColorPalette');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  showToast('Yuqoridagi palitradan rang tanlang yoki yangi rang yozing');
}

function addPfColor(paletteIdx) {
  const base = COLOR_PALETTE[paletteIdx];
  if (!base) return;
  state.pfColors.push({
    ...base,
    gallery: [],
    marketing_low_stock: false,
    in_stock: true,
    sizes: [
      { size: '40', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
      { size: '41', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
      { size: '42', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }
    ]
  });
  renderPfColorsList();
}

function addCustomPfColor() {
  const hex = document.getElementById('pfCustomColorHex')?.value || '#4A5568';
  const nameInp = document.getElementById('pfCustomColorName');
  const name = (nameInp?.value || '').trim();
  if (!name) {
    showToast('Rang nomini yozing / Введите название цвета');
    return;
  }
  state.pfColors.push({
    hex, ru: name, uz: name, en: name,
    gallery: [],
    marketing_low_stock: false,
    in_stock: true,
    sizes: [
      { size: '40', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
      { size: '41', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
      { size: '42', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }
    ]
  });
  if (nameInp) nameInp.value = '';
  renderPfColorsList();
}

function togglePfColorStock(idx) {
  if (!state.pfColors[idx]) return;
  state.pfColors[idx].in_stock = state.pfColors[idx].in_stock === false;
  renderPfColorsList();
}

function removePfColor(idx) {
  state.pfColors.splice(idx, 1);
  renderPfColorsList();
}

async function handleColorPhotoUpload(colorIdx, files) {
  if (!files || !files.length) return;
  const col = state.pfColors[colorIdx];
  if (!col) return;
  showToast('⏳ Rang rasmi yuklanmoqda...');
  for (const file of Array.from(files)) {
    try {
      const blob = await compressImageFile(file);
      const path = `products/col_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.webp`;
      const { error } = await db.storage.from(STORAGE_BUCKET).upload(path, blob, { contentType: 'image/webp' });
      if (error) throw error;
      const url = db.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;
      if (!Array.isArray(col.gallery)) col.gallery = [];
      col.gallery.push(url);
    } catch (err) {
      showToast('Rasm yuklash xatosi: ' + (err.message || 'Storage'));
    }
  }
  renderPfColorsList();
  showToast('✅ Rang rasmi qo‘shildi!');
}

async function removeColorGalleryPhoto(colorIdx, photoIdx) {
  const col = state.pfColors[colorIdx];
  if (!col || !Array.isArray(col.gallery)) return;
  const [removedUrl] = col.gallery.splice(photoIdx, 1);
  renderPfColorsList();
  if (removedUrl) await deleteMediaFromStorage([{ url: typeof removedUrl === 'string' ? removedUrl : removedUrl.url }]);
}

function toggleColorSizeChip(colorIdx, szStr) {
  const col = state.pfColors[colorIdx];
  if (!col) return;
  if (!Array.isArray(col.sizes)) col.sizes = [];
  const existingIdx = col.sizes.findIndex(s => String(s.size) === String(szStr));
  if (existingIdx > -1) {
    col.sizes.splice(existingIdx, 1);
  } else {
    col.sizes.push({ size: String(szStr), qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false });
    col.sizes.sort((a, b) => Number(a.size) - Number(b.size));
  }
  renderPfColorsList();
}

function addCustomSizeToColor(colorIdx) {
  const inp = document.getElementById(`cb-custom-sz-${colorIdx}`);
  const val = (inp?.value || '').trim();
  if (!val) return;
  const col = state.pfColors[colorIdx];
  if (!col) return;
  if (!Array.isArray(col.sizes)) col.sizes = [];
  if (!col.sizes.some(s => String(s.size) === val)) {
    col.sizes.push({ size: val, qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false });
  }
  if (inp) inp.value = '';
  renderPfColorsList();
}

function stepColorSizeQty(colorIdx, sizeIdx, delta) {
  const item = state.pfColors[colorIdx]?.sizes?.[sizeIdx];
  if (!item) return;
  item.qty = Math.max(0, (Number(item.qty) || 0) + delta);
  item.initial_qty = Math.max(Number(item.initial_qty) || 0, item.qty);
  renderPfColorsList();
}

function setColorSizeQty(colorIdx, sizeIdx, val) {
  const item = state.pfColors[colorIdx]?.sizes?.[sizeIdx];
  if (!item) return;
  const parsed = parseInt(val, 10);
  item.qty = Math.max(0, isNaN(parsed) ? 0 : parsed);
  item.initial_qty = Math.max(Number(item.initial_qty) || 0, item.qty);
}

function toggleColorMarketingFlag(colorIdx) {
  const col = state.pfColors[colorIdx];
  if (!col) return;
  col.marketing_low_stock = !col.marketing_low_stock;
  renderPfColorsList();
}

function toggleSizeMarketingFlag(colorIdx, sizeIdx) {
  const item = state.pfColors[colorIdx]?.sizes?.[sizeIdx];
  if (!item) return;
  item.marketing_low_stock = !item.marketing_low_stock;
  renderPfColorsList();
}

function renderPfColorsList() {
  const wrap = document.getElementById('pfColorsList');
  if (!wrap) return;
  if (!state.pfColors || state.pfColors.length === 0) {
    wrap.innerHTML = `<div class="form-hint" style="padding:10px;border-radius:12px;background:var(--bg-surface-alt);">Hali rang tanlanmagan. Yuqoridagi ranglardan birini bosing — rasm va razmer/son kiritish oynasi ochiladi.</div>`;
    return;
  }

  wrap.innerHTML = state.pfColors.map((c, cIdx) => {
    const cName = getColorName(c);
    const gallery = Array.isArray(c.gallery) ? c.gallery : [];
    const sizes = Array.isArray(c.sizes) ? c.sizes : [];
    const selectedSizeSet = new Set(sizes.map(s => String(s.size)));

    const photosHtml = gallery.map((item, pIdx) => {
      const url = typeof item === 'string' ? item : (item?.url || '');
      return `
        <div class="cb-media-thumb">
          <img src="${escapeHtml(url)}" alt="" />
          <button type="button" class="media-prev-del" onclick="removeColorGalleryPhoto(${cIdx}, ${pIdx})">✕</button>
        </div>`;
    }).join('');

    const chipsHtml = ALL_SIZES.map(sz => {
      const active = selectedSizeSet.has(String(sz));
      return `<button type="button" class="size-chip ${active ? 'active' : ''}" style="padding:4px 8px;font-size:12px;min-width:36px;" onclick="toggleColorSizeChip(${cIdx}, '${sz}')">${sz}</button>`;
    }).join('');

    const sizeRowsHtml = sizes.map((sItem, sIdx) => `
      <div class="cb-size-row">
        <div style="display:flex;align-items:center;gap:8px;">
          <strong style="font-size:13.5px;min-width:34px;">${escapeHtml(sItem.size)}</strong>
          <button type="button" class="btn-mini ${sItem.marketing_low_stock ? 'gold' : ''}" style="padding:3px 8px;font-size:11px;" onclick="toggleSizeMarketingFlag(${cIdx}, ${sIdx})" title="Shu razmerga marketing Kam qoldi">
            🔥 ${sItem.marketing_low_stock ? 'Kam qoldi ON' : 'Kam qoldi'}
          </button>
        </div>
        <div class="qty-stepper">
          <button type="button" class="qty-step-btn" onclick="stepColorSizeQty(${cIdx}, ${sIdx}, -1)">−</button>
          <input type="number" class="qty-step-input" min="0" value="${sItem.qty}" onchange="setColorSizeQty(${cIdx}, ${sIdx}, this.value)" />
          <button type="button" class="qty-step-btn" onclick="stepColorSizeQty(${cIdx}, ${sIdx}, 1)">+</button>
        </div>
      </div>`).join('');

    return `
      <div class="color-builder-card">
        <div class="color-builder-head">
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="color-swatch-inline" style="width:20px;height:20px;background:${escapeHtml(c.hex)};"></span>
            <strong style="font-size:14.5px;">${escapeHtml(cName)}</strong>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <button type="button" class="btn-mini ${c.marketing_low_stock ? 'gold' : ''}" onclick="toggleColorMarketingFlag(${cIdx})">
              🔥 ${c.marketing_low_stock ? 'Rang: Kam qoldi ON' : 'Rang: Kam qoldi'}
            </button>
            <button type="button" class="btn-mini danger" onclick="removePfColor(${cIdx})">🗑</button>
          </div>
        </div>

        <div>
          <div class="form-hint" style="margin-bottom:5px;">1. Shu rang rasmlari (kamera yoki galereya):</div>
          <div class="cb-media-strip">
            ${photosHtml}
            <label class="cb-add-photo-btn">
              <span style="font-size:18px;">📷</span>
              <span>+ Rasm</span>
              <input type="file" accept="image/*" multiple style="display:none;" onchange="handleColorPhotoUpload(${cIdx}, this.files)" />
            </label>
          </div>
        </div>

        <div>
          <div class="form-hint" style="margin-bottom:5px;">2. Razmerlarni tanlang va har biridan nechta borligini kiriting:</div>
          <div class="sizes-picker" style="margin-bottom:8px;">${chipsHtml}</div>
          <div style="display:flex;gap:6px;margin-bottom:8px;">
            <input type="text" id="cb-custom-sz-${cIdx}" class="form-input" style="padding:6px 10px;font-size:12px;max-width:160px;" placeholder="Boshqa razmer (34, 47)..." />
            <button type="button" class="btn-mini" onclick="addCustomSizeToColor(${cIdx})">+ Razmer</button>
          </div>
          <div class="cb-size-rows">${sizeRowsHtml || '<span class="form-hint">Yuqoridagi razmer raqamlarini bosing</span>'}</div>
        </div>
      </div>`;
  }).join('');
}

// ================= 5. 18 READY SPECS + CUSTOM SPEC (AUTO SVG) =================
function renderPfSpecsPicker() {
  const mount = document.getElementById('pfSpecsPicker');
  const customMount = document.getElementById('pfCustomSpecsList');
  if (!mount) return;

  const selectedKeys = (state.pfSpecs || []).filter(s => s && s.key).map(s => s.key);
  mount.innerHTML = SHOE_SPECS_CATALOG.map(sp => {
    const active = selectedKeys.includes(sp.key);
    const label = sp[state.lang] || sp.uz || sp.ru;
    return `<button type="button" class="spec-pick-btn ${active ? 'active' : ''}" onclick="toggleReadySpec('${sp.key}')">${SPEC_SVG_ICONS[sp.icon] || SPEC_SVG_ICONS.check}<span>${escapeHtml(label)}</span></button>`;
  }).join('');

  if (customMount) {
    const customs = (state.pfSpecs || []).filter(s => !s.key);
    customMount.innerHTML = customs.map((sp, i) => {
      const label = typeof sp === 'string' ? sp : (sp[state.lang] || sp.uz || sp.ru || sp.label || '');
      const iconKey = (sp && sp.icon && SPEC_SVG_ICONS[sp.icon]) ? sp.icon : detectAutoSpecIcon(label);
      return `<span class="spec-chip">${SPEC_SVG_ICONS[iconKey] || SPEC_SVG_ICONS.check}<span>${escapeHtml(label)}</span><button type="button" style="margin-left:4px;color:var(--danger);font-weight:700;" onclick="removeCustomSpec(${i})">✕</button></span>`;
    }).join('');
  }
}

function toggleReadySpec(key) {
  if (!Array.isArray(state.pfSpecs)) state.pfSpecs = [];
  const idx = state.pfSpecs.findIndex(s => s && s.key === key);
  if (idx > -1) state.pfSpecs.splice(idx, 1);
  else {
    const found = SHOE_SPECS_CATALOG.find(x => x.key === key);
    if (found) state.pfSpecs.push({ ...found });
  }
  renderPfSpecsPicker();
}

function addCustomPfSpec() {
  const inp = document.getElementById('pfCustomSpecInput');
  const val = (inp?.value || '').trim();
  if (!val) return;
  if (!Array.isArray(state.pfSpecs)) state.pfSpecs = [];
  const icon = detectAutoSpecIcon(val);
  state.pfSpecs.push({ ru: val, uz: val, en: val, icon });
  if (inp) inp.value = '';
  renderPfSpecsPicker();
}

function removeCustomSpec(customIdx) {
  let count = -1;
  const realIdx = (state.pfSpecs || []).findIndex(s => {
    if (!s.key) count++;
    return !s.key && count === customIdx;
  });
  if (realIdx > -1) state.pfSpecs.splice(realIdx, 1);
  renderPfSpecsPicker();
}

// ================= 6. PRODUCT FORM MODAL (OPEN, SAVE, DB SYNC, DELETE, TRASH) =================
function openProductFormModal(prodId = null) {
  syncVariantsFromProductsJson();
  populateAdminDropdowns();
  buildPfColorPalette();

  const p = prodId ? (state.allProducts || []).find(x => x.id === prodId) : null;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = !!v; };

  setVal('pfId', p ? p.id : '');
  const modalTitle = document.getElementById('prodModalTitle');
  if (modalTitle) modalTitle.textContent = p ? t('edit') : t('admAddProduct');

  setVal('pfNameRu', p?.name_ru || '');
  setVal('pfNameUz', p?.name_uz || '');
  setVal('pfNameEn', p?.name_en || '');
  state.pfCategoryIds = p ? getProductCatIds(p) : [];
  renderPfCategoriesPicker();

  setVal('pfArticle', p?.article || '');
  setVal('pfCostPrice', p?.cost_price ?? '');
  setVal('pfPrice', p?.price ?? '');
  setVal('pfOldPrice', p?.old_price ?? '');
  setVal('pfDiscountPct', p?.discount_percent || 0);
  setChk('pfMarketing', p ? !!p.is_marketing_discount : false);
  setVal('pfDescRu', p?.desc_ru || '');
  setVal('pfDescUz', p?.desc_uz || '');
  setVal('pfDescEn', p?.desc_en || '');
  setChk('pfIsActive', p ? (p.is_active !== false) : true);
  setChk('pfCommentsEnabled', p ? (p.comments_enabled !== false) : true);

  let mVal = p ? (p.low_stock_mode || (p.low_stock ? 'manual' : 'auto_countdown')) : 'auto_countdown';
  if (mVal === 'auto_10') mVal = 'auto_badge';
  if (mVal === 'countdown_10') mVal = 'auto_countdown';
  setVal('pfLowStockMode', mVal);
  setVal('pfLowStockThreshold', p ? (p.low_stock_threshold || 10) : 10);
  setChk('pfLowStock', mVal === 'manual');

  const extra = p?.extra_sections || {};
  setVal('pfSizeStandard', p?.size_standard || 'TR');
  setVal('pfMatRu', p?.material_ru || extra.material_ru || '');
  setVal('pfMatUz', p?.material_uz || extra.material_uz || '');
  setVal('pfMatEn', p?.material_en || extra.material_en || '');
  setVal('pfSoleRu', p?.sole_ru || extra.sole_ru || '');
  setVal('pfSoleUz', p?.sole_uz || extra.sole_uz || '');
  setVal('pfSoleEn', p?.sole_en || extra.sole_en || '');
  setVal('pfDelivRu', p?.delivery_ru || extra.delivery_ru || '');
  setVal('pfDelivUz', p?.delivery_uz || extra.delivery_uz || '');
  setVal('pfDelivEn', p?.delivery_en || extra.delivery_en || '');
  setVal('pfStoreRu', p?.store_info_ru || extra.store_ru || '');
  setVal('pfStoreUz', p?.store_info_uz || extra.store_uz || '');
  setVal('pfStoreEn', p?.store_info_en || extra.store_en || '');

  state.pfMediaList = p && Array.isArray(p.media) ? JSON.parse(JSON.stringify(p.media)) : [];
  state.pfSpecs = p && Array.isArray(p.specs) ? JSON.parse(JSON.stringify(p.specs)) : [];

  if (p) {
    const jsonCols = Array.isArray(p.colors) ? p.colors : [];
    const dbCols = (state.productColors || []).filter(c => c.product_id === p.id);

    if (jsonCols.length > 0 && jsonCols.some(c => Array.isArray(c.sizes) && c.sizes.length > 0)) {
      state.pfColors = jsonCols.map((c, cIdx) => {
        const colId = c.id || ('col_' + p.id + '_' + cIdx);
        const szList = (Array.isArray(c.sizes) && c.sizes.length > 0)
          ? c.sizes.map(s => {
              const qVal = (s.qty !== undefined && s.qty !== null) ? Number(s.qty) : Number(s.physical_qty ?? 0);
              return {
                variant_id: s.variant_id || null,
                size: String(s.size),
                qty: Math.max(0, isNaN(qVal) ? 0 : qVal),
                initial_qty: Math.max(0, Number(s.initial_qty ?? qVal ?? 0)),
                sold_qty: Math.max(0, Number(s.sold_qty ?? 0)),
                marketing_low_stock: !!s.marketing_low_stock
              };
            })
          : (p.sizes || []).map(sz => ({ size: String(sz), qty: c.in_stock === false ? 0 : 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }));
        return {
          id: colId,
          hex: c.hex || '#111111',
          ru: c.ru || c.name || 'Цвет',
          uz: c.uz || c.ru || 'Rang',
          en: c.en || c.ru || 'Color',
          gallery: Array.isArray(c.gallery) ? [...c.gallery] : [],
          marketing_low_stock: !!c.marketing_low_stock,
          in_stock: szList.reduce((sum, x) => sum + x.qty, 0) > 0,
          sizes: szList
        };
      });
    } else if (dbCols.length > 0) {
      state.pfColors = dbCols.map(c => {
        const cVars = (state.productVariants || [])
          .filter(v => v.product_id === p.id && v.color_id === c.id)
          .sort((a, b) => Number(a.size) - Number(b.size));
        return {
          id: c.id,
          hex: c.hex_code || '#111111',
          ru: c.name_ru || '',
          uz: c.name_uz || c.name_ru || '',
          en: c.name_en || c.name_ru || '',
          gallery: Array.isArray(c.gallery) ? [...c.gallery] : [],
          marketing_low_stock: !!c.marketing_low_stock,
          in_stock: c.is_active !== false,
          sizes: cVars.map(v => ({
            variant_id: v.id,
            size: String(v.size),
            qty: Number(v.physical_qty) || 0,
            initial_qty: Number(v.initial_qty) || Number(v.physical_qty) || 0,
            sold_qty: Number(v.sold_qty) || 0,
            marketing_low_stock: !!v.marketing_low_stock
          }))
        };
      });
    } else if (jsonCols.length > 0) {
      state.pfColors = jsonCols.map(c => ({
        ...c,
        gallery: Array.isArray(c.gallery) ? [...c.gallery] : [],
        marketing_low_stock: !!c.marketing_low_stock,
        sizes: (p.sizes || []).map(sz => ({ size: String(sz), qty: c.in_stock === false ? 0 : 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }))
      }));
    } else {
      state.pfColors = [];
    }
  } else {
    state.pfColors = [];
  }

  renderPfColorsList();
  renderPfMediaPreview();
  renderPfSpecsPicker();
  if (typeof window.applyExactAdminLocalization === 'function') window.applyExactAdminLocalization();
  document.getElementById('productFormModal')?.classList.add('open');
}

function closeProductFormModal() {
  document.getElementById('productFormModal')?.classList.remove('open');
}

async function syncProductColorsAndVariantsToDb(productId, colorBlocks, costPrice, sellPrice) {
  if (!productId || !Array.isArray(colorBlocks)) return;

  const { data: dbExistingCols } = await db.from('product_colors').select('*').eq('product_id', productId);
  const existingCols = Array.isArray(dbExistingCols) ? dbExistingCols : [];
  const keptColorIds = new Set();

  for (const cb of colorBlocks) {
    const sizesArr = Array.isArray(cb.sizes) ? cb.sizes : [];
    const totalColorQty = sizesArr.reduce((s, x) => s + (Number(x.qty) || 0), 0);
    const colPayload = {
      product_id: productId,
      name_ru: cb.ru || cb.uz || 'Цвет',
      name_uz: cb.uz || cb.ru || 'Rang',
      name_en: cb.en || cb.ru || 'Color',
      hex_code: cb.hex || '#111111',
      gallery: Array.isArray(cb.gallery) ? cb.gallery : [],
      marketing_low_stock: !!cb.marketing_low_stock,
      is_active: sizesArr.length === 0 ? (cb.in_stock !== false) : (totalColorQty > 0)
    };

    let savedColorId = cb.id || null;
    if (savedColorId && existingCols.some(x => x.id === savedColorId)) {
      await db.from('product_colors').update(colPayload).eq('id', savedColorId);
    } else {
      const { data: insertedCol } = await db.from('product_colors').insert([colPayload]).select().single();
      if (insertedCol) savedColorId = insertedCol.id;
    }
    if (!savedColorId) continue;
    keptColorIds.add(savedColorId);

    const { data: dbExistingVars } = await db.from('product_variants').select('*').eq('product_id', productId).eq('color_id', savedColorId);
    const existingVars = Array.isArray(dbExistingVars) ? dbExistingVars : [];
    const keptVarIds = new Set();

    for (const szObj of sizesArr) {
      const qtyVal = Math.max(0, Number(szObj.qty) || 0);
      const prevVar = existingVars.find(v => (szObj.variant_id && v.id === szObj.variant_id) || String(v.size) === String(szObj.size));
      if (prevVar) {
        const delta = qtyVal - (Number(prevVar.physical_qty) || 0);
        await db.from('product_variants').update({
          size: String(szObj.size),
          physical_qty: qtyVal,
          initial_qty: delta > 0 ? (Number(prevVar.initial_qty) || 0) + delta : (Number(prevVar.initial_qty) || qtyVal),
          marketing_low_stock: !!szObj.marketing_low_stock
        }).eq('id', prevVar.id);
        keptVarIds.add(prevVar.id);

        if (delta !== 0) {
          await db.from('stock_movements').insert([{
            product_id: productId,
            color_id: savedColorId,
            variant_id: prevVar.id,
            product_name: document.getElementById('pfNameRu')?.value.trim() || '',
            color_name: colPayload.name_uz,
            size: String(szObj.size),
            change_qty: delta,
            movement_type: delta > 0 ? 'restock' : 'adjustment',
            unit_cost: costPrice,
            unit_price: sellPrice,
            profit: 0,
            admin_name: state.currentAdminName,
            note: 'Mahsulot tahririda qoldiq yangilandi'
          }]).then(() => {}, () => {});
        }
      } else {
        const { data: insertedVar } = await db.from('product_variants').insert([{
          product_id: productId,
          color_id: savedColorId,
          size: String(szObj.size),
          initial_qty: qtyVal,
          physical_qty: qtyVal,
          reserved_qty: 0,
          sold_qty: 0,
          marketing_low_stock: !!szObj.marketing_low_stock
        }]).select().single();
        if (insertedVar) {
          keptVarIds.add(insertedVar.id);
          if (qtyVal > 0) {
            await db.from('stock_movements').insert([{
              product_id: productId,
              color_id: savedColorId,
              variant_id: insertedVar.id,
              product_name: document.getElementById('pfNameRu')?.value.trim() || '',
              color_name: colPayload.name_uz,
              size: String(szObj.size),
              change_qty: qtyVal,
              movement_type: 'initial',
              unit_cost: costPrice,
              unit_price: sellPrice,
              profit: 0,
              admin_name: state.currentAdminName,
              note: 'Boshlang‘ich kirim'
            }]).then(() => {}, () => {});
          }
        }
      }
    }

    for (const oldV of existingVars) {
      if (!keptVarIds.has(oldV.id)) {
        await db.from('product_variants').delete().eq('id', oldV.id);
      }
    }
  }

  for (const oldC of existingCols) {
    if (!keptColorIds.has(oldC.id)) {
      await db.from('product_colors').delete().eq('id', oldC.id);
    }
  }
}

async function saveProductFromForm() {
  if (state.isUploadingMedia) return;

  document.querySelectorAll('#pfColorsList .color-builder-card').forEach((cardEl, cIdx) => {
    cardEl.querySelectorAll('.cb-size-row .qty-step-input').forEach((inpEl, sIdx) => {
      if (state.pfColors[cIdx]?.sizes?.[sIdx]) {
        const parsed = parseInt(inpEl.value, 10);
        state.pfColors[cIdx].sizes[sIdx].qty = Math.max(0, isNaN(parsed) ? 0 : parsed);
      }
    });
  });

  const id = (document.getElementById('pfId')?.value || '').trim();
  const nameRu = (document.getElementById('pfNameRu')?.value || '').trim();
  const nameUz = (document.getElementById('pfNameUz')?.value || '').trim() || nameRu;
  const nameEn = (document.getElementById('pfNameEn')?.value || '').trim() || nameRu;
  const costPrice = Number(document.getElementById('pfCostPrice')?.value) || 0;
  const price = Number(document.getElementById('pfPrice')?.value);
  const oldPriceVal = Number(document.getElementById('pfOldPrice')?.value) || null;
  const discPct = Number(document.getElementById('pfDiscountPct')?.value) || 0;
  const isMarketing = !!document.getElementById('pfMarketing')?.checked;

  if (!nameRu || !price) {
    showToast('Nom va narxni kiriting / Введите название и цену');
    return;
  }

  const prevProd = id ? (state.allProducts || []).find(x => x.id === id) : null;

  if (state.adminRole !== 'owner') {
    const isRealDiscount = (discPct > 0 && !isMarketing) || (oldPriceVal && oldPriceVal > price && !isMarketing);
    const loweredExistingPrice = prevProd && Number(price) < Number(prevProd.price);
    if (isRealDiscount || loweredExistingPrice) {
      showToast('⛔ Oddiy admin haqiqiy chegirma yoki narx pasaytirish qila olmaydi (faqat Bosh admin)!');
      return;
    }
  }

  const lowStockMode = document.getElementById('pfLowStockMode')?.value || 'auto_countdown';
  const lowStockThreshold = Math.max(1, Number(document.getElementById('pfLowStockThreshold')?.value) || 10);

  const allSizesSet = new Set();
  state.pfColors.forEach(c => (c.sizes || []).forEach(s => {
    if ((Number(s.qty) || 0) > 0) allSizesSet.add(Number(s.size) || s.size);
  }));
  const aggregatedSizes = [...allSizesSet];

  let generalMedia = [...(state.pfMediaList || [])];
  if (generalMedia.length === 0) {
    for (const c of state.pfColors) {
      if (Array.isArray(c.gallery) && c.gallery.length > 0) {
        const g0 = c.gallery[0];
        generalMedia.push({ type: 'image', url: typeof g0 === 'string' ? g0 : g0.url });
      }
    }
  }

  const fullColors = state.pfColors.map((c, cIdx) => {
    const cleanSizes = (c.sizes || []).map(s => {
      const q = Math.max(0, (s.qty !== undefined && s.qty !== null) ? Number(s.qty) : 0);
      const prevInit = Number(s.initial_qty ?? q);
      return {
        variant_id: s.variant_id || null,
        size: String(s.size),
        qty: q,
        initial_qty: Math.max(q, isNaN(prevInit) ? q : prevInit),
        sold_qty: Math.max(0, Number(s.sold_qty) || 0),
        marketing_low_stock: !!s.marketing_low_stock
      };
    });
    return {
      id: c.id || ('col_' + (id || 'new') + '_' + cIdx),
      hex: c.hex || '#111111',
      ru: c.ru || c.uz || 'Цвет',
      uz: c.uz || c.ru || 'Rang',
      en: c.en || c.ru || 'Color',
      gallery: Array.isArray(c.gallery) ? c.gallery : [],
      marketing_low_stock: !!c.marketing_low_stock,
      in_stock: cleanSizes.reduce((sum, x) => sum + x.qty, 0) > 0,
      sizes: cleanSizes
    };
  });

  const extraData = {
    size_standard: document.getElementById('pfSizeStandard')?.value || 'TR',
    material_ru: (document.getElementById('pfMatRu')?.value || '').trim() || null,
    material_uz: (document.getElementById('pfMatUz')?.value || '').trim() || null,
    material_en: (document.getElementById('pfMatEn')?.value || '').trim() || null,
    sole_ru: (document.getElementById('pfSoleRu')?.value || '').trim() || null,
    sole_uz: (document.getElementById('pfSoleUz')?.value || '').trim() || null,
    sole_en: (document.getElementById('pfSoleEn')?.value || '').trim() || null,
    delivery_ru: (document.getElementById('pfDelivRu')?.value || '').trim() || null,
    delivery_uz: (document.getElementById('pfDelivUz')?.value || '').trim() || null,
    delivery_en: (document.getElementById('pfDelivEn')?.value || '').trim() || null,
    store_info_ru: (document.getElementById('pfStoreRu')?.value || '').trim() || null,
    store_info_uz: (document.getElementById('pfStoreUz')?.value || '').trim() || null,
    store_info_en: (document.getElementById('pfStoreEn')?.value || '').trim() || null
  };

  const payload = {
    name_ru: nameRu,
    name_uz: nameUz,
    name_en: nameEn,
    category_id: (state.pfCategoryIds && state.pfCategoryIds[0]) || null,
    category_ids: state.pfCategoryIds || [],
    comments_enabled: !!document.getElementById('pfCommentsEnabled')?.checked,
    article: (document.getElementById('pfArticle')?.value || '').trim() || null,
    cost_price: costPrice,
    price,
    old_price: oldPriceVal,
    discount_percent: discPct,
    is_marketing_discount: isMarketing,
    sizes: aggregatedSizes,
    colors: fullColors,
    specs: state.pfSpecs || [],
    low_stock_mode: lowStockMode,
    low_stock_threshold: lowStockThreshold,
    low_stock: lowStockMode === 'manual',
    desc_ru: (document.getElementById('pfDescRu')?.value || '').trim(),
    desc_uz: (document.getElementById('pfDescUz')?.value || '').trim(),
    desc_en: (document.getElementById('pfDescEn')?.value || '').trim(),
    is_active: !!document.getElementById('pfIsActive')?.checked,
    media: generalMedia
  };

  const btn = document.getElementById('pfSaveBtn');
  if (btn) btn.disabled = true;

  try {
    let savedProdId = id;
    let savedRow = null;

    if (id) {
      let { error } = await db.from('products').update(payload).eq('id', id);
      if (error && /column|PGRST204|42703/i.test(error.message || '')) {
        const fb = { ...payload };
        delete fb.low_stock_threshold;
        delete fb.low_stock_mode;
        delete fb.specs;
        delete fb.cost_price;
        error = (await db.from('products').update(fb).eq('id', id)).error;
      }
      if (error) throw error;

      if (prevProd && (Number(prevProd.price) !== price || Number(prevProd.discount_percent || 0) !== discPct)) {
        await db.from('price_history').insert([{
          product_id: id,
          product_name: nameRu,
          old_price: prevProd.price,
          new_price: price,
          old_discount: prevProd.discount_percent || 0,
          new_discount: discPct,
          admin_name: state.currentAdminName,
          note: isMarketing ? 'Tahrir (marketing)' : 'Tahrir'
        }]).then(() => {}, () => {});
      }
    } else {
      let { data, error } = await db.from('products').insert([payload]).select().single();
      if (error && /column|PGRST204|42703/i.test(error.message || '')) {
        const fb = { ...payload };
        delete fb.low_stock_threshold;
        delete fb.low_stock_mode;
        delete fb.specs;
        delete fb.cost_price;
        const retry = await db.from('products').insert([fb]).select().single();
        data = retry.data;
        error = retry.error;
      }
      if (error) throw error;
      if (data) {
        savedProdId = data.id;
        savedRow = data;
        await db.from('price_history').insert([{
          product_id: data.id,
          product_name: nameRu,
          old_price: oldPriceVal || price,
          new_price: price,
          old_discount: 0,
          new_discount: discPct,
          admin_name: state.currentAdminName,
          note: 'Yangi tovar'
        }]).then(() => {}, () => {});
      }
    }

    if (savedProdId) {
      await db.from('products').update(extraData).eq('id', savedProdId).then(() => {}, () => {});
      try {
        await syncProductColorsAndVariantsToDb(savedProdId, fullColors, costPrice, price);
      } catch (syncErr) {
        console.warn('Variant sync fallback:', syncErr);
      }
    }

    if (typeof window.logAdminAudit === 'function') {
      await window.logAdminAudit(
        id ? 'update_product' : 'create_product',
        'products',
        savedProdId || '',
        `${id ? '✏️ Mahsulot tahrirlandi' : '🆕 Yangi mahsulot qo‘shildi'}: ${nameUz} (${price.toLocaleString('ru-RU')} so‘m)`,
        prevProd || null,
        savedRow || payload
      );
    }

    closeProductFormModal();
    await fetchStorefrontData();
    syncVariantsFromProductsJson();
    await loadAdminHistory();
    renderAllAdminViews();
    if (typeof window.renderWarehouseAll === 'function') window.renderWarehouseAll();
    showToast(state.adminRole === 'owner' ? t('savedSuccess') : '✅ Saqlandi (Bosh adminga bildirishnoma yuborildi)');
  } catch (err) {
    console.error('Save product error:', err);
    showToast('❌ Xato: ' + (err.message || err));
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function toggleProductActive(id, newActive) {
  await db.from('products').update({ is_active: newActive }).eq('id', id);
  await fetchStorefrontData();
  renderAdminProducts();
  renderAdminStats();
}

async function deleteProduct(id) {
  const p = (state.allProducts || []).find(x => x.id === id);
  if (!p) return;

  if (state.adminRole !== 'owner') {
    if (!confirm('Ushbu mahsulotni o‘chirish uchun Bosh adminga so‘rov yuborasizmi?')) return;
    if (typeof window.submitPendingApproval === 'function') {
      await window.submitPendingApproval('delete_product', 'products', id, `🗑 Mahsulotni o‘chirish: ${p.name_uz || p.name_ru}`, { id });
    }
    return;
  }

  if (!confirm('Удалить товар? Фото/видео удалятся сразу, текст сохранится в корзине на 90 дней.')) return;

  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('delete_product', 'products', id, `🗑 Mahsulot o‘chirildi: ${p.name_uz || p.name_ru}`, p, null);
  }

  const mediaToRemove = [...(Array.isArray(p.media) ? p.media : [])];
  if (Array.isArray(p.colors)) {
    p.colors.forEach(c => {
      if (Array.isArray(c.gallery)) {
        c.gallery.forEach(g => mediaToRemove.push(typeof g === 'string' ? { url: g } : g));
      }
    });
  }
  await deleteMediaFromStorage(mediaToRemove);

  state.trash.unshift({
    name: p.name_ru || p.name_uz || '—',
    article: p.article || '',
    price: p.price,
    deleted_by: state.currentAdminName,
    deleted_at: Date.now()
  });
  localStorage.setItem('cabani_trash_90d', JSON.stringify(state.trash));

  await db.from('products').delete().eq('id', id);
  await fetchStorefrontData();
  renderAllAdminViews();
  if (typeof window.renderWarehouseAll === 'function') window.renderWarehouseAll();
  showToast(t('deletedSuccess'));
}

function purgeExpiredTrash(clearAll = false) {
  const now = Date.now();
  state.trash = clearAll
    ? []
    : (state.trash || []).filter(item => (now - Number(item.deleted_at || 0)) < NINETY_DAYS_MS);
  localStorage.setItem('cabani_trash_90d', JSON.stringify(state.trash));
  if (clearAll) {
    renderAdminTrash();
    showToast(t('deletedSuccess'));
  }
}

function renderAdminTrash() {
  const mount = document.getElementById('adminTrashList');
  if (!mount) return;
  if (!state.trash || state.trash.length === 0) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:18px;">Корзина пуста / Bo‘sh</p>`;
    return;
  }
  mount.innerHTML = state.trash.map(item => {
    const dt = new Date(item.deleted_at).toLocaleDateString('ru-RU');
    return `
      <div class="admin-item-row">
        <div class="admin-item-info">
          <div class="admin-item-title">${escapeHtml(item.name)} ${item.article ? `(${escapeHtml(item.article)})` : ''}</div>
          <div class="admin-item-sub">💰 ${formatPrice(item.price)} • 🗑 ${dt} (${escapeHtml(item.deleted_by || 'Admin')})</div>
        </div>
      </div>`;
  }).join('');
}

// ================= 7. BULK DISCOUNTS & PRICE HISTORY =================
async function executeBulkDiscountInternal(catId, pct, mode, skipConfirm = false) {
  window.__lastBulkSnapshot = null;
  const targets = catId
    ? (state.allProducts || []).filter(p => getProductCatIds(p).includes(catId))
    : [...(state.allProducts || [])];

  if (targets.length === 0) {
    showToast('Нет товаров / Mahsulot yo‘q');
    return false;
  }
  if (mode !== 'clear' && (pct <= 0 || pct >= 95)) {
    showToast('Укажите процент от 1 до 90');
    return false;
  }

  const plan = targets.map(p => {
    const price = Number(p.price) || 0;
    const oldP = p.old_price ? Number(p.old_price) : null;
    let newPrice = price;
    let newOld = oldP;
    let newDisc = 0;
    let isMarketing = false;
    let note = '';

    if (mode === 'clear') {
      if (oldP && oldP > price && !p.is_marketing_discount) newPrice = oldP;
      newOld = null;
      note = newPrice !== price ? 'Сброс скидки (цена восстановлена)' : 'Сброс скидки';
    } else if (mode === 'marketing') {
      newOld = Math.round((price / (1 - pct / 100)) / 1000) * 1000;
      newDisc = pct;
      isMarketing = true;
      note = `Маркетинг -${pct}%`;
    } else {
      const base = oldP || price;
      newOld = base;
      newPrice = Math.round((base * (1 - pct / 100)) / 1000) * 1000;
      newDisc = pct;
      note = `Массовая скидка -${pct}%`;
    }
    return { p, newPrice, newOld, newDisc, isMarketing, note };
  });

  if (!skipConfirm) {
    const belowCost = plan.filter(x => Number(x.p.cost_price) > 0 && x.newPrice < Number(x.p.cost_price)).length;
    const modeLbl = mode === 'clear'
      ? 'chegirmani olib tashlash'
      : mode === 'marketing'
      ? `marketing -${pct}%`
      : `haqiqiy chegirma -${pct}%`;
    const msg = `${plan.length} ta mahsulotga ${modeLbl} qo‘llanadi.` +
      (belowCost ? `\n⚠️ ${belowCost} tasi tannarxdan arzon bo‘lib qoladi!` : '') +
      `\nDavom etasizmi?`;
    if (!confirm(msg)) return false;
  }

  window.__lastBulkSnapshot = plan.map(x => ({
    id: x.p.id,
    price: x.p.price,
    old_price: x.p.old_price ?? null,
    discount_percent: x.p.discount_percent || 0,
    is_marketing_discount: !!x.p.is_marketing_discount
  }));

  let failed = 0;
  for (const x of plan) {
    const { error } = await db.from('products').update({
      price: x.newPrice,
      old_price: x.newOld,
      discount_percent: x.newDisc,
      is_marketing_discount: x.isMarketing
    }).eq('id', x.p.id);
    if (error) {
      failed++;
      continue;
    }
    await db.from('price_history').insert([{
      product_id: x.p.id,
      product_name: x.p.name_ru,
      old_price: x.p.price,
      new_price: x.newPrice,
      old_discount: x.p.discount_percent || 0,
      new_discount: x.newDisc,
      admin_name: state.currentAdminName,
      note: x.note
    }]).then(() => {}, () => {});
  }

  await fetchStorefrontData();
  await loadAdminHistory();
  renderAllAdminViews();
  showToast(failed ? `⚠️ ${failed} ta mahsulot yangilanmadi` : t('savedSuccess'));
  return true;
}

async function applyBulkDiscount() {
  const catId = document.getElementById('bulkCatSelect')?.value || '';
  const pct = Number(document.getElementById('bulkPercentInput')?.value) || 0;
  const mode = document.getElementById('bulkModeSelect')?.value || 'real';

  if (state.adminRole !== 'owner') {
    if (mode === 'real') {
      showToast('⛔ Haqiqiy chegirma e’lon qilish faqat Bosh admin uchun!');
      return false;
    }
    const catName = catId
      ? ((state.categories || []).find(c => c.id === catId)?.name_uz || 'Kategoriya')
      : 'Barcha tovarlar';
    if (typeof window.submitPendingApproval === 'function') {
      await window.submitPendingApproval(
        'bulk_discount',
        'products',
        catId || null,
        `🏷 Chegirma so‘rovi (${mode}): ${catName} (${pct}%)`,
        { cat_id: catId || null, percent: pct, mode }
      );
    }
    return false;
  }

  const applied = await executeBulkDiscountInternal(catId, pct, mode, false);
  if (!applied) return false;

  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit(
      'bulk_discount',
      'products',
      catId || null,
      `🏷 Ommaviy chegirma (${mode}, ${pct}%)`,
      { items: window.__lastBulkSnapshot || [] },
      { catId, pct, mode }
    );
  }
  return true;
}

async function loadAdminHistory() {
  const { data } = await db.from('price_history').select('*').order('changed_at', { ascending: false }).limit(60);
  if (data) state.priceHistory = data;
  renderAdminHistory();
}

function renderAdminHistory() {
  const tbody = document.getElementById('adminHistoryBody');
  if (!tbody) return;
  if (!state.priceHistory || !state.priceHistory.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:18px;">—</td></tr>`;
    return;
  }
  tbody.innerHTML = state.priceHistory.map(h => {
    const dt = new Date(h.changed_at).toLocaleString('ru-RU', {
      day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'
    });
    return `
      <tr>
        <td style="white-space:nowrap;color:var(--text-muted);">${dt}</td>
        <td><strong>${escapeHtml(h.product_name || '—')}</strong></td>
        <td style="white-space:nowrap;">${Number(h.old_price || 0).toLocaleString('ru-RU')} → <strong>${Number(h.new_price || 0).toLocaleString('ru-RU')}</strong></td>
        <td>${h.old_discount || 0}% → <strong>${h.new_discount || 0}%</strong></td>
        <td><span class="admin-badge">${escapeHtml(h.admin_name || 'Admin')}</span></td>
        <td style="color:var(--text-secondary);">${escapeHtml(h.note || '')}</td>
      </tr>`;
  }).join('');
}

Object.assign(window, {
  openAdminPanel, closeAdminPanel, logoutAdmin, switchAdminTab,
  renderAllAdminViews, renderAdminStats, populateAdminDropdowns,
  renderAdminProducts, renderPfCategoriesPicker, togglePfCategory,
  autoTranslateProduct, autoTranslateExtraSections,
  syncDiscountFromPrices, syncOldPriceFromPercent,
  handleMediaFilesSelected, renderPfMediaPreview, removePfMedia, movePfMedia,
  buildPfColorPalette, scrollToColorPicker, addPfColor, addCustomPfColor,
  togglePfColorStock, removePfColor, handleColorPhotoUpload, removeColorGalleryPhoto,
  toggleColorSizeChip, addCustomSizeToColor, stepColorSizeQty, setColorSizeQty,
  toggleColorMarketingFlag, toggleSizeMarketingFlag, renderPfColorsList,
  renderPfSpecsPicker, toggleReadySpec, addCustomPfSpec, removeCustomSpec,
  openProductFormModal, closeProductFormModal, syncProductColorsAndVariantsToDb,
  saveProductFromForm, toggleProductActive, deleteProduct,
  purgeExpiredTrash, renderAdminTrash,
  executeBulkDiscountInternal, applyBulkDiscount, loadAdminHistory, renderAdminHistory
});

// ============================================================================
// CABANI SHOES — 4_admin_panel.js (2-QISM: Categories, Banners, Atomic Inventory,
// Orders + Auto-Chat Notice, Warehouse Analytics & CSV Export)
// 1-QISM DAN KEYIN ulanadi.
// Developed by Dilmurod Xamroqulov (@dilmurod_tm)
// ============================================================================

// ================= 8. ADMIN: CATEGORIES (CRUD, REORDER & AUTO-TRANSLATE) =================
async function autoTranslateCategory() {
  showToast('🌐 Tarjima qilinmoqda...');
  const ok = await autoTranslateTriplet('catNameRu', 'catNameUz', 'catNameEn');
  if (!ok) {
    showToast('Avval biror tilda nom yozing');
    return;
  }
  showToast('✅ Tarjima tayyor!');
}

function renderAdminCategories() {
  const mount = document.getElementById('adminCategoriesList');
  if (!mount) return;
  if (!state.categories || !state.categories.length) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:16px;">Пусто / Bo‘sh</p>`;
    return;
  }
  mount.innerHTML = state.categories.map((c, idx) => `
    <div class="admin-item-row">
      <div class="admin-item-info">
        <div class="admin-item-title">${escapeHtml(c.name_ru)} / ${escapeHtml(c.name_uz)} / ${escapeHtml(c.name_en || '')}</div>
        <div class="admin-item-sub">#${c.sort_order}</div>
      </div>
      <div class="admin-item-actions">
        ${idx > 0 ? `<button type="button" class="btn-mini" onclick="moveCategory(${idx}, -1)" title="Up">⬆️</button>` : ''}
        ${idx < state.categories.length - 1 ? `<button type="button" class="btn-mini" onclick="moveCategory(${idx}, 1)" title="Down">⬇️</button>` : ''}
        <button type="button" class="btn-mini" onclick="editCategory('${c.id}')">✏️</button>
        <button type="button" class="btn-mini danger" onclick="deleteCategory('${c.id}')">🗑</button>
      </div>
    </div>`).join('');
}

async function moveCategory(idx, dir) {
  const target = idx + dir;
  if (target < 0 || target >= state.categories.length) return;
  const a = state.categories[idx];
  const b = state.categories[target];
  const orderA = a.sort_order || idx + 1;
  const orderB = b.sort_order || target + 1;

  if (state.adminRole !== 'owner') {
    if (typeof window.submitPendingApproval === 'function') {
      await window.submitPendingApproval(
        'reorder_category',
        'categories',
        a.id,
        `↕️ Kategoriya tartibini o‘zgartirish: ${a.name_uz || a.name_ru} ↔ ${b.name_uz || b.name_ru}`,
        { idA: a.id, orderA, idB: b.id, orderB }
      );
    }
    return;
  }

  await Promise.all([
    db.from('categories').update({ sort_order: orderB }).eq('id', a.id),
    db.from('categories').update({ sort_order: orderA }).eq('id', b.id)
  ]);
  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit(
      'reorder_category',
      'categories',
      a.id,
      `↕️ Kategoriya tartibi: ${a.name_uz || a.name_ru}`,
      { idA: a.id, orderA, idB: b.id, orderB },
      null
    );
  }
  await fetchStorefrontData();
  renderAllAdminViews();
}

function editCategory(id) {
  const c = (state.categories || []).find(x => x.id === id);
  if (!c) return;
  const setVal = (elId, v) => { const el = document.getElementById(elId); if (el) el.value = v; };
  setVal('editCatId', c.id);
  setVal('catNameRu', c.name_ru || '');
  setVal('catNameUz', c.name_uz || '');
  setVal('catNameEn', c.name_en || '');
  setVal('catSortOrder', c.sort_order || 1);
}

function resetCategoryForm() {
  const setVal = (elId, v) => { const el = document.getElementById(elId); if (el) el.value = v; };
  setVal('editCatId', '');
  setVal('catNameRu', '');
  setVal('catNameUz', '');
  setVal('catNameEn', '');
  setVal('catSortOrder', (state.categories || []).length + 1);
}

async function saveCategory() {
  const id = (document.getElementById('editCatId')?.value || '').trim();
  const name_ru = (document.getElementById('catNameRu')?.value || '').trim();
  const name_uz = (document.getElementById('catNameUz')?.value || '').trim() || name_ru;
  const name_en = (document.getElementById('catNameEn')?.value || '').trim() || name_ru;
  const sort_order = parseInt(document.getElementById('catSortOrder')?.value, 10) || 1;
  if (!name_ru) return;

  const payload = { name_ru, name_uz, name_en, sort_order };

  if (state.adminRole !== 'owner') {
    if (typeof window.submitPendingApproval === 'function') {
      await window.submitPendingApproval(
        id ? 'update_category' : 'create_category',
        'categories',
        id || null,
        `📂 Kategoriya (${id ? 'tahrir' : 'yangi'}): ${name_uz}`,
        payload
      );
    }
    resetCategoryForm();
    return;
  }

  const prev = id ? (state.categories || []).find(c => c.id === id) : null;
  if (id) await db.from('categories').update(payload).eq('id', id);
  else await db.from('categories').insert([payload]);

  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit(
      id ? 'update_category' : 'create_category',
      'categories',
      id || null,
      `📂 Kategoriya (${id ? 'tahrir' : 'yangi'}): ${name_uz}`,
      prev,
      payload
    );
  }

  resetCategoryForm();
  await fetchStorefrontData();
  renderAllAdminViews();
  showToast(t('savedSuccess'));
}

async function deleteCategory(id) {
  const c = (state.categories || []).find(x => x.id === id);
  if (!c) return;

  if (state.adminRole !== 'owner') {
    if (typeof window.submitPendingApproval === 'function') {
      await window.submitPendingApproval(
        'delete_category',
        'categories',
        id,
        `🗑 Kategoriyani o‘chirish: ${c.name_uz || c.name_ru}`,
        { id }
      );
    }
    return;
  }

  if (!confirm('Удалить категорию?')) return;
  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('delete_category', 'categories', id, `🗑 Kategoriya o‘chirildi: ${c.name_uz || c.name_ru}`, c, null);
  }
  await db.from('categories').delete().eq('id', id);
  await fetchStorefrontData();
  renderAllAdminViews();
  showToast(t('deletedSuccess'));
}

// ================= 9. ADMIN: BANNERS (HD/GIF/VIDEO, 10 EFFECTS & LIVE PREVIEW) =================
let isSavingBannerLock = false;

async function autoTranslateBanner() {
  showToast('🌐 Tarjima qilinmoqda...');
  const ok = await autoTranslateTriplet('banTextRu', 'banTextUz', 'banTextEn');
  if (!ok) {
    showToast('Avval biror tilda matn yozing');
    return;
  }
  showToast('✅ Tarjima tayyor!');
}

function getCurrentBannerUrl() {
  const inpVal = (document.getElementById('banImageUrl')?.value || '').trim();
  if (inpVal) return inpVal;
  const liveMedia = document.querySelector('#banLivePreviewBox [data-banner-url], #banLivePreviewBox img, #banLivePreviewBox video');
  if (liveMedia) return (liveMedia.getAttribute('data-banner-url') || liveMedia.getAttribute('src') || '').trim();
  return '';
}

function pickBannerColor(hex) {
  const inp = document.getElementById('banBgColor');
  if (inp) inp.value = hex;
  document.querySelectorAll('#bannerColorSwatches .color-swatch').forEach(el => {
    el.classList.toggle('active', el.dataset.color === hex);
  });
}

async function handleBannerImageSelected(file) {
  if (!file) return;
  const status = document.getElementById('banUploadStatus');
  const l = state.lang || 'ru';
  if (status) {
    status.textContent = l === 'uz'
      ? '⏳ Original sifatda (siqmasdan) yuklanmoqda...'
      : l === 'en'
      ? '⏳ Uploading in 100% original quality...'
      : '⏳ Загрузка в 100% оригинальном качестве (без сжатия)...';
  }
  try {
    const prevUrl = getCurrentBannerUrl();
    const fmt = await detectRealMediaFormat(file);
    const typedBlob = new Blob([file], { type: fmt.mime });
    const path = `banners/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${fmt.ext}`;
    const { error } = await db.storage.from(STORAGE_BUCKET).upload(path, typedBlob, {
      contentType: fmt.mime,
      cacheControl: '3600',
      upsert: false
    });
    if (error) throw error;
    const url = db.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;

    if (prevUrl) await deleteMediaFromStorage([{ url: prevUrl }]);
    const urlInp = document.getElementById('banImageUrl');
    if (urlInp) urlInp.value = url;
    updateBannerLivePreview();
    showToast(l === 'uz'
      ? `✅ Banner (${fmt.ext.toUpperCase()}) yuklandi! Endi «Saqlash» ni bosing.`
      : `✅ Баннер (${fmt.ext.toUpperCase()}) загружен! Нажмите «Сохранить».`);
  } catch (err) {
    alert('❌ Banner faylini yuklash rad etildi!\nSababi: ' + (err.message || JSON.stringify(err)));
    showToast('❌ Xato: ' + (err.message || 'Storage'));
  } finally {
    if (typeof window.localizeChatAndBannerV28 === 'function') window.localizeChatAndBannerV28();
    const inp = document.getElementById('banImageInput');
    if (inp) inp.value = '';
  }
}

async function removeBannerImage() {
  const url = getCurrentBannerUrl();
  if (url) await deleteMediaFromStorage([{ url }]);
  const urlInp = document.getElementById('banImageUrl');
  if (urlInp) urlInp.value = '';
  const prevEl = document.getElementById('banImgPreviewEl');
  if (prevEl) prevEl.src = '';
  document.getElementById('banImgPreviewWrap')?.classList.remove('show');
  updateBannerLivePreview();
}

function updateBannerLivePreview() {
  const box = document.getElementById('banLivePreviewBox');
  if (!box) return;
  const url = (document.getElementById('banImageUrl')?.value || '').trim();
  if (!url) {
    box.classList.remove('show');
    box.innerHTML = '';
    return;
  }
  const tpl = document.getElementById('banTemplateStyle')?.value || 'hero_overlay';
  const mode = document.getElementById('banModeSelect')?.value || 'compact';
  const eff = document.getElementById('banEffectSelect')?.value || 'none';
  const txt = (state.lang === 'uz'
    ? (document.getElementById('banTextUz')?.value || document.getElementById('banTextRu')?.value)
    : (document.getElementById('banTextRu')?.value || document.getElementById('banTextUz')?.value) || '').trim();

  box.classList.add('show');
  box.innerHTML = `
    <div class="hero-slide ${txt ? 'tpl-' + escapeHtml(tpl) : ''} mode-${escapeHtml(mode)} eff-${escapeHtml(eff)}" style="position:relative;">
      ${renderSmartBannerMedia(url, txt)}
      ${typeof buildBannerEffectHtml === 'function' ? buildBannerEffectHtml(eff) : ''}
      ${txt ? `<div class="hero-caption" style="z-index:4;"><h3>${escapeHtml(txt)}</h3></div>` : ''}
      <button type="button" class="media-prev-del" style="top:10px;right:10px;width:28px;height:28px;font-size:14px;z-index:10;" onclick="removeBannerImage()" title="O'chirish">✕</button>
    </div>`;
}

function renderAdminBanners() {
  const mount = document.getElementById('adminBannersList');
  if (!mount) return;
  const autoTgl = document.getElementById('admBannerAutoplayToggle');
  if (autoTgl) autoTgl.checked = state.settings.banner_autoplay !== false;

  if (!state.allBanners || !state.allBanners.length) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:16px;">Нет объявлений / E’lonlar yo‘q</p>`;
    return;
  }
  mount.innerHTML = state.allBanners.map(b => {
    const thumbHtml = b.image_url
      ? `<div class="admin-item-thumb" style="width:96px;height:54px;background:#092240;display:flex;align-items:center;justify-content:center;border-radius:10px;overflow:hidden;">${renderSmartBannerMedia(b.image_url, '', 'width:100%;height:100%;object-fit:contain;display:block;')}</div>`
      : `<div style="width:18px;height:18px;border-radius:50%;background:${escapeHtml(b.bg_color || '#0B192C')};flex-shrink:0;"></div>`;
    const titleTxt = (b.text_ru || b.text_uz || '').trim() || (b.image_url ? '🎬 GIF / Rasmli Banner' : '—');
    return `
      <div class="admin-item-row" style="opacity:${b.is_active ? '1' : '0.55'};">
        ${thumbHtml}
        <div class="admin-item-info">
          <div class="admin-item-title">${escapeHtml(titleTxt)}</div>
          <div class="admin-item-sub">${escapeHtml(b.text_uz || '')} ${b.image_url ? `• ✨ ${escapeHtml(b.effect_type || 'none')}` : ''} ${b.only_discounts ? '• 🔥' : ''}</div>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="btn-mini" onclick="editBanner('${b.id}')">✏️</button>
          <button type="button" class="btn-mini" onclick="toggleBannerActive('${b.id}', ${!b.is_active})">${b.is_active ? '🙈' : '👁'}</button>
          <button type="button" class="btn-mini danger" onclick="deleteBanner('${b.id}')">🗑</button>
        </div>
      </div>`;
  }).join('');
}

function editBanner(id) {
  const b = (state.allBanners || []).find(x => x.id === id);
  if (!b) return;
  const setVal = (elId, v) => { const el = document.getElementById(elId); if (el) el.value = v; };
  setVal('editBannerId', b.id);
  setVal('banImageUrl', b.image_url || '');
  setVal('banTemplateStyle', b.template_style || 'hero_overlay');
  setVal('banModeSelect', b.banner_mode || 'compact');
  setVal('banEffectSelect', b.effect_type || 'none');
  setVal('banTextRu', b.text_ru || '');
  setVal('banTextUz', b.text_uz || '');
  setVal('banTextEn', b.text_en || '');
  setVal('banTargetCat', b.target_category_id || '');
  const onlyD = document.getElementById('banOnlyDisc');
  if (onlyD) onlyD.checked = !!b.only_discounts;
  const isAct = document.getElementById('banIsActive');
  if (isAct) isAct.checked = b.is_active !== false;
  pickBannerColor(b.bg_color || '#0B192C');
  updateBannerLivePreview();
  document.getElementById('banUploadStatus')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function resetBannerForm() {
  const setVal = (elId, v) => { const el = document.getElementById(elId); if (el) el.value = v; };
  setVal('editBannerId', '');
  setVal('banImageUrl', '');
  setVal('banTemplateStyle', 'hero_overlay');
  setVal('banModeSelect', 'compact');
  setVal('banEffectSelect', 'none');
  setVal('banTextRu', '');
  setVal('banTextUz', '');
  setVal('banTextEn', '');
  setVal('banTargetCat', '');
  const prevEl = document.getElementById('banImgPreviewEl');
  if (prevEl) prevEl.src = '';
  document.getElementById('banImgPreviewWrap')?.classList.remove('show');
  const onlyD = document.getElementById('banOnlyDisc');
  if (onlyD) onlyD.checked = false;
  const isAct = document.getElementById('banIsActive');
  if (isAct) isAct.checked = true;
  pickBannerColor('#0B192C');
  updateBannerLivePreview();
}

async function saveBanner() {
  if (isSavingBannerLock) return;
  const l = state.lang || 'ru';
  const id = (document.getElementById('editBannerId')?.value || '').trim();
  const image_url = getCurrentBannerUrl() || null;
  if (image_url && document.getElementById('banImageUrl')) document.getElementById('banImageUrl').value = image_url;

  const rawRu = (document.getElementById('banTextRu')?.value || '').trim();
  const rawUz = (document.getElementById('banTextUz')?.value || '').trim();
  const rawEn = (document.getElementById('banTextEn')?.value || '').trim();
  const anyText = rawRu || rawUz || rawEn || '';

  if (!image_url && !anyText) {
    const msg = l === 'uz'
      ? '❌ Rad etildi: Kamida GIF/rasm yuklang yoki e’lon matnini yozing!'
      : '❌ Отклонено: Загрузите GIF/фото или введите текст!';
    alert(msg);
    showToast(msg);
    return;
  }

  isSavingBannerLock = true;
  const fullPayload = {
    text_ru: rawRu || anyText,
    text_uz: rawUz || anyText,
    text_en: rawEn || anyText,
    image_url,
    template_style: document.getElementById('banTemplateStyle')?.value || 'hero_overlay',
    banner_mode: document.getElementById('banModeSelect')?.value || 'compact',
    effect_type: document.getElementById('banEffectSelect')?.value || 'none',
    target_category_id: document.getElementById('banTargetCat')?.value || null,
    only_discounts: !!document.getElementById('banOnlyDisc')?.checked,
    bg_color: document.getElementById('banBgColor')?.value || '#0B192C',
    is_active: document.getElementById('banIsActive') ? document.getElementById('banIsActive').checked : true
  };

  try {
    if (state.adminRole && state.adminRole !== 'owner' && typeof window.submitPendingApproval === 'function') {
      const ok = await window.submitPendingApproval(
        id ? 'update_banner' : 'create_banner',
        'banners',
        id || null,
        `📢 Banner: ${anyText || 'GIF/Rasm'}`,
        fullPayload
      );
      if (ok) resetBannerForm();
      return;
    }

    const prev = id ? (state.allBanners || []).find(b => b.id === id) : null;
    let res = id
      ? await db.from('banners').update(fullPayload).eq('id', id).select()
      : await db.from('banners').insert([fullPayload]).select();

    if (res.error && /column|PGRST204|42703/i.test(res.error.message || '')) {
      const fb1 = { ...fullPayload };
      delete fb1.banner_mode;
      delete fb1.effect_type;
      res = id ? await db.from('banners').update(fb1).eq('id', id).select() : await db.from('banners').insert([fb1]).select();
    }
    if (res.error && /column|PGRST204|42703/i.test(res.error.message || '')) {
      const fb2 = {
        text_ru: fullPayload.text_ru,
        text_uz: fullPayload.text_uz,
        text_en: fullPayload.text_en,
        image_url: fullPayload.image_url,
        target_category_id: fullPayload.target_category_id,
        only_discounts: fullPayload.only_discounts,
        bg_color: fullPayload.bg_color,
        is_active: fullPayload.is_active
      };
      res = id ? await db.from('banners').update(fb2).eq('id', id).select() : await db.from('banners').insert([fb2]).select();
    }
    if (res.error) {
      const reason = res.error.message || JSON.stringify(res.error);
      alert((l === 'uz' ? '❌ Banner saqlash rad etildi!\nSababi: ' : '❌ Сохранение отклонено!\nПричина: ') + reason);
      return;
    }

    if (typeof window.logAdminAudit === 'function') {
      await window.logAdminAudit(
        id ? 'update_banner' : 'create_banner',
        'banners',
        id || null,
        `📢 Banner (${id ? 'tahrir' : 'yangi'}): ${anyText || 'Rasmli banner'}`,
        prev,
        fullPayload
      );
    }

    resetBannerForm();
    await fetchStorefrontData();
    renderAdminBanners();
    renderPromoBanner();
    renderHeroSlider();
    showToast(l === 'uz' ? '✅ Banner muvaffaqiyatli saqlandi va saytga chiqarildi!' : '✅ Баннер успешно сохранён и опубликован!');
  } catch (err) {
    alert('❌ ' + (err.message || err));
  } finally {
    isSavingBannerLock = false;
  }
}

async function toggleBannerActive(id, active) {
  const b = (state.allBanners || []).find(x => x.id === id);
  if (state.adminRole !== 'owner') {
    if (typeof window.submitPendingApproval === 'function') {
      await window.submitPendingApproval('toggle_banner', 'banners', id, `📢 Bannerni ${active ? 'yoqish' : 'o‘chirish'}: ${b?.text_uz || 'Banner'}`, { id, is_active: active });
    }
    return;
  }
  await db.from('banners').update({ is_active: active }).eq('id', id);
  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('toggle_banner', 'banners', id, `📢 Banner ${active ? 'yoqildi' : 'o‘chirildi'}`, { is_active: !active }, { is_active: active });
  }
  await fetchStorefrontData();
  renderAllAdminViews();
}

async function deleteBanner(id) {
  const b = (state.allBanners || []).find(x => x.id === id);
  if (state.adminRole !== 'owner') {
    if (typeof window.submitPendingApproval === 'function') {
      await window.submitPendingApproval('delete_banner', 'banners', id, `🗑 Bannerni o‘chirish: ${b?.text_uz || 'Banner'}`, { id });
    }
    return;
  }
  if (!confirm('Удалить объявление?')) return;
  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('delete_banner', 'banners', id, `🗑 Banner o‘chirildi: ${b?.text_uz || 'Banner'}`, b, null);
  }
  if (b && b.image_url) await deleteMediaFromStorage([{ url: b.image_url }]);
  await db.from('banners').delete().eq('id', id);
  await fetchStorefrontData();
  renderAllAdminViews();
  showToast(t('deletedSuccess'));
}

async function toggleBannerAutoplay(enabled) {
  if (state.adminRole !== 'owner') {
    const el = document.getElementById('admBannerAutoplayToggle');
    if (el) el.checked = !enabled;
    if (typeof window.submitPendingApproval === 'function') {
      await window.submitPendingApproval('toggle_banner_autoplay', 'site_settings', null, `🔄 Banner avto-aylanishni ${enabled ? 'yoqish' : 'o‘chirish'}`, { banner_autoplay: enabled });
    }
    return;
  }
  await db.from('site_settings').upsert([{ id: 1, banner_autoplay: enabled }]);
  state.settings.banner_autoplay = enabled;
  showToast(enabled ? '✅ Bannerlar har 3 soniyada aylanadi' : '⏸ Avtomatik aylanish o‘chirildi');
}

function scanAndHealBrokenBanners() {
  document.querySelectorAll('#heroTrack img, #adminBannersList .admin-item-thumb img, #banLivePreviewBox img').forEach(img => {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
      healBannerElement(img, img.getAttribute('src'));
    }
  });
}

// ================= 10. ATOMIC INVENTORY ENGINE & ORDERS (V30 + V31 GUARANTEED) =================
function getOrderChatNoticeTemplates(langCode) {
  const l = langCode || 'ru';
  return {
    ru: {
      confirmed: (title, spec, sum) => `✅ Ваш заказ подтверждён!\n👟 Модель: ${title}${spec ? ` (${spec})` : ''}\n💰 Сумма: ${sum} сум.\nСпасибо за покупку в CABANI SHOES!`,
      shipping: (title, spec, note) => `🚚 Ваш заказ отправлен (в пути)!\n👟 Модель: ${title}${spec ? ` (${spec})` : ''}${note ? `\n📝 Примечание: ${note}` : ''}`,
      rejected: (title, spec, reason) => `❌ К сожалению, ваш заказ отклонён.\n👟 Модель: ${title}${spec ? ` (${spec})` : ''}\n📝 Причина: ${reason || 'Не указана'}`,
      reverted: (title, spec) => `🔄 Статус вашего заказа по модели «${title}${spec ? ` (${spec})` : ''}» был изменён администратором для пересмотра.`
    },
    uz: {
      confirmed: (title, spec, sum) => `✅ Buyurtmangiz tasdiqlandi!\n👟 Model: ${title}${spec ? ` (${spec})` : ''}\n💰 Summa: ${sum} so‘m.\nXaridingiz uchun rahmat!`,
      shipping: (title, spec, note) => `🚚 Buyurtmangiz yo‘lga chiqdi!\n👟 Model: ${title}${spec ? ` (${spec})` : ''}${note ? `\n📝 Izoh: ${note}` : ''}`,
      rejected: (title, spec, reason) => `❌ Afsuski, buyurtmangiz rad etildi.\n👟 Model: ${title}${spec ? ` (${spec})` : ''}\n📝 Sabab: ${reason || 'Ko‘rsatilmagan'}`,
      reverted: (title, spec) => `🔄 «${title}${spec ? ` (${spec})` : ''}» bo‘yicha buyurtmangiz holati admin tomonidan qayta ko‘rib chiqish uchun o‘zgartirildi.`
    },
    en: {
      confirmed: (title, spec, sum) => `✅ Your order has been confirmed!\n👟 Model: ${title}${spec ? ` (${spec})` : ''}\n💰 Total: ${sum} UZS.\nThank you for shopping with CABANI SHOES!`,
      shipping: (title, spec, note) => `🚚 Your order is on the way!\n👟 Model: ${title}${spec ? ` (${spec})` : ''}${note ? `\n📝 Note: ${note}` : ''}`,
      rejected: (title, spec, reason) => `❌ Unfortunately, your order was declined.\n👟 Model: ${title}${spec ? ` (${spec})` : ''}\n📝 Reason: ${reason || 'Not specified'}`,
      reverted: (title, spec) => `🔄 Your order status for "${title}${spec ? ` (${spec})` : ''}" was updated by admin for review.`
    }
  }[l] || {
    confirmed: (title, spec, sum) => `✅ Ваш заказ подтверждён!\n👟 Модель: ${title}${spec ? ` (${spec})` : ''}\n💰 Сумма: ${sum} сум.`,
    shipping: (title, spec, note) => `🚚 Ваш заказ в пути!\n👟 Модель: ${title}${spec ? ` (${spec})` : ''}${note ? `\n📝 ${note}` : ''}`,
    rejected: (title, spec, reason) => `❌ Заказ отклонён.\n👟 Модель: ${title}${spec ? ` (${spec})` : ''}\n📝 ${reason || ''}`,
    reverted: (title, spec) => `🔄 Статус заказа «${title}${spec ? ` (${spec})` : ''}» обновлён.`
  };
}

// YAGONA ATOMIK OMBOR DVIGATELI: Rang + Razmer bo'yicha aniq ayirish/qo'shish/qaytarish
async function applyInventoryDeltaToProduct(productId, colorHint, sizeHint, deltaQty, moveType, unitPriceVal, noteText) {
  const p = (state.allProducts || []).find(x => x.id === productId);
  if (!p) return { ok: false, error: 'Mahsulot topilmadi' };

  const szTarget = String(sizeHint || '').split('|')[0].trim();
  const colTarget = String(colorHint || (String(sizeHint || '').split('|')[1] || '')).trim().toLowerCase();

  const cols = (Array.isArray(p.colors) && p.colors.length > 0)
    ? JSON.parse(JSON.stringify(p.colors))
    : [{
        id: 'col_' + p.id + '_0',
        hex: '#111111',
        ru: 'Основной', uz: 'Asosiy', en: 'Default',
        in_stock: true,
        sizes: (p.sizes || [40, 41, 42, 43]).map(s => ({ size: String(s), qty: 5, initial_qty: 5, sold_qty: 0 }))
      }];

  let matchedColorObj = null;
  if (colTarget) {
    matchedColorObj = cols.find((c, idx) => {
      const cid = String(c.id || ('col_' + p.id + '_' + idx)).toLowerCase();
      if (cid === colTarget) return true;
      return [c.ru, c.uz, c.en, c.name].some(n => n && String(n).trim().toLowerCase() === colTarget);
    });
  }
  if (!matchedColorObj) matchedColorObj = cols[0];

  if (!Array.isArray(matchedColorObj.sizes) || matchedColorObj.sizes.length === 0) {
    matchedColorObj.sizes = (p.sizes || [40, 41, 42, 43]).map(s => ({ size: String(s), qty: 5, initial_qty: 5, sold_qty: 0 }));
  }

  let matchedSizeObj = matchedColorObj.sizes.find(s => String(s.size).trim() === szTarget);
  if (!matchedSizeObj && szTarget) {
    matchedSizeObj = {
      size: szTarget,
      qty: deltaQty < 0 ? Math.abs(deltaQty) : 0,
      initial_qty: deltaQty < 0 ? Math.abs(deltaQty) : 0,
      sold_qty: 0
    };
    matchedColorObj.sizes.push(matchedSizeObj);
  } else if (!matchedSizeObj) {
    matchedSizeObj = matchedColorObj.sizes[0];
  }

  const prevQty = Math.max(0, Number(matchedSizeObj.qty ?? matchedSizeObj.physical_qty ?? 0));
  const nextQty = Math.max(0, prevQty + deltaQty);
  matchedSizeObj.qty = nextQty;

  if (deltaQty > 0 && (moveType === 'restock' || moveType === 'initial')) {
    matchedSizeObj.initial_qty = Math.max(nextQty, (Number(matchedSizeObj.initial_qty) || prevQty) + deltaQty);
  } else if (deltaQty > 0 && moveType === 'order_cancel_return') {
    matchedSizeObj.sold_qty = Math.max(0, (Number(matchedSizeObj.sold_qty) || 0) - deltaQty);
  } else if (deltaQty < 0) {
    matchedSizeObj.sold_qty = Math.max(0, (Number(matchedSizeObj.sold_qty) || 0) + Math.abs(deltaQty));
  }

  const availSizesSet = new Set();
  cols.forEach(c => {
    const colSum = (c.sizes || []).reduce((sum, s) => {
      const q = Math.max(0, Number(s.qty ?? s.physical_qty ?? 0));
      if (q > 0) availSizesSet.add(Number(s.size) || s.size);
      return sum + q;
    }, 0);
    c.in_stock = colSum > 0;
  });

  const allKnownSizes = [...availSizesSet];
  const { error: prodErr } = await db.from('products').update({
    colors: cols,
    sizes: allKnownSizes.length > 0 ? allKnownSizes : (p.sizes || [])
  }).eq('id', p.id);

  if (prodErr) return { ok: false, error: prodErr.message };

  // SQL product_variants jadvalida ham mos qator bo'lsa sinxron yangilaymiz
  try {
    const dbVar = (state.productVariants || []).find(v =>
      v.product_id === p.id &&
      (!matchedColorObj.id || v.color_id === matchedColorObj.id) &&
      String(v.size) === String(matchedSizeObj.size)
    ) || (state.productVariants || []).find(v => v.product_id === p.id && String(v.size) === String(matchedSizeObj.size));

    if (dbVar && /^[0-9a-f-]{36}$/i.test(String(dbVar.id))) {
      await db.from('product_variants').update({
        physical_qty: nextQty,
        initial_qty: matchedSizeObj.initial_qty || nextQty,
        sold_qty: matchedSizeObj.sold_qty || 0
      }).eq('id', dbVar.id);
    }
  } catch (_) {}

  const unitCost = Number(p.cost_price) || 0;
  const unitSell = Number(unitPriceVal) || Number(p.price) || 0;
  const totalProfit = (deltaQty < 0) ? ((unitSell - unitCost) * Math.abs(deltaQty)) : 0;
  const colNameLabel = matchedColorObj.uz || matchedColorObj.ru || matchedColorObj.name || '';

  try {
    await db.from('stock_movements').insert([{
      product_id: p.id,
      product_name: p.name_ru || p.name_uz || 'CABANI',
      color_name: colNameLabel,
      size: String(matchedSizeObj.size),
      change_qty: deltaQty,
      movement_type: moveType === 'order_cancel_return' ? 'adjustment' : moveType,
      unit_cost: unitCost,
      unit_price: unitSell,
      profit: totalProfit,
      admin_name: state.currentAdminName || 'Admin',
      note: noteText || ''
    }]);
  } catch (_) {}

  return {
    ok: true,
    prevQty,
    nextQty,
    size: String(matchedSizeObj.size),
    colorName: colNameLabel,
    unitCost,
    unitSell,
    totalProfit
  };
}

async function loadAdminOrders() {
  let rows = null;
  try {
    const rpcRes = await db.rpc('admin_list_orders');
    if (!rpcRes.error && Array.isArray(rpcRes.data)) rows = rpcRes.data;
    else {
      const tblRes = await db.from('orders').select('*').order('created_at', { ascending: false }).limit(120);
      if (Array.isArray(tblRes.data)) rows = tblRes.data;
    }
  } catch (_) {}
  if (Array.isArray(rows)) state.orders = rows;

  const badge = document.getElementById('ordersNewCountBadge');
  if (badge) {
    const newCnt = (state.orders || []).filter(o => o.status === 'new').length;
    badge.textContent = newCnt;
    badge.style.display = newCnt > 0 ? 'inline-block' : 'none';
  }
  renderAdminOrders();
  renderAdminStats();
}

function renderAdminOrders() {
  const mount = document.getElementById('adminOrdersList');
  if (!mount) return;
  const l = state.lang || 'ru';
  const O = {
    ru: {
      empty: 'Пока нет заказов', confirm: '✅ Подтвердить', ship: '🚚 В пути',
      reject: '❌ Отклонить', noteBtn: '📝 Прим.', pcs: 'пар', by: 'Админ',
      reason: 'Комментарий / Причина',
      st: { new: '🟡 Новый', contacted: '🔵 Связались', shipping: '🚚 В пути', sold: '🟢 Подтверждён', cancelled: '🔴 Отклонён' }
    },
    uz: {
      empty: 'Hali buyurtmalar yo‘q', confirm: '✅ Tasdiqlash', ship: '🚚 Yo‘lda',
      reject: '❌ Rad etish', noteBtn: '📝 Izoh', pcs: 'ta', by: 'Admin',
      reason: 'Izoh / Sabab',
      st: { new: '🟡 Yangi', contacted: '🔵 Bog‘lanildi', shipping: '🚚 Yo‘lda', sold: '🟢 Tasdiqlandi', cancelled: '🔴 Rad etildi' }
    },
    en: {
      empty: 'No orders yet', confirm: '✅ Confirm', ship: '🚚 In Transit',
      reject: '❌ Reject', noteBtn: '📝 Note', pcs: 'pairs', by: 'Admin',
      reason: 'Note / Reason',
      st: { new: '🟡 New', contacted: '🔵 Contacted', shipping: '🚚 In Transit', sold: '🟢 Confirmed', cancelled: '🔴 Rejected' }
    }
  }[l];

  if (!state.orders || !state.orders.length) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:18px;">${O.empty}</p>`;
    return;
  }
  const isOwner = state.adminRole === 'owner';

  mount.innerHTML = state.orders.map(o => {
    const dt = new Date(o.created_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    const revDt = o.reviewed_at ? new Date(o.reviewed_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
    const p = (state.allProducts || []).find(x => x.id === o.product_id);
    const rawSpec = String(o.selected_size || '').split('|');
    const colName = (o.color_name || rawSpec[1] || '').trim();
    let colHex = '#111111';
    let thumbUrl = (p?.media?.[0]?.url) || '';
    if (p && Array.isArray(p.colors)) {
      const mc = p.colors.find(c => [c.ru, c.uz, c.en, c.name].some(n => n && n.toLowerCase() === colName.toLowerCase())) || p.colors[0];
      if (mc) {
        colHex = mc.hex || '#111111';
        if (Array.isArray(mc.gallery) && mc.gallery[0]) {
          thumbUrl = typeof mc.gallery[0] === 'string' ? mc.gallery[0] : (mc.gallery[0].url || thumbUrl);
        }
      }
    }
    const pTitle = p ? (getLoc(p, 'name') || o.product_name) : (o.product_name || '—');

    return `
      <div class="admin-item-row" style="${o.status === 'sold' ? 'border-color:rgba(30,126,83,0.45);' : o.status === 'cancelled' ? 'border-color:rgba(201,59,59,0.45);' : ''}">
        <div class="admin-item-thumb">${thumbUrl ? `<img src="${escapeHtml(thumbUrl)}" alt="" />` : `<div style="display:flex;align-items:center;justify-content:center;height:100%;">👟</div>`}</div>
        <div class="admin-item-info">
          <div class="admin-item-title">${escapeHtml(pTitle)} ${o.article ? `(${escapeHtml(o.article)})` : ''}</div>
          ${o.customer_name || o.customer_phone || o.customer_address ? `
            <div style="font-size:12.5px;font-weight:600;color:var(--accent-gold);display:flex;flex-wrap:wrap;gap:6px;">
              ${o.customer_name ? `<span>👤 ${escapeHtml(o.customer_name)}</span>` : ''}
              ${o.customer_phone ? `<span>📞 <a href="tel:${escapeHtml(o.customer_phone)}">${escapeHtml(o.customer_phone)}</a></span>` : ''}
              ${o.customer_address ? `<span>📍 ${escapeHtml(o.customer_address)}</span>` : ''}
            </div>` : ''}
          ${o.customer_note ? `<div style="font-size:11.5px;color:var(--text-secondary);">💬 ${escapeHtml(o.customer_note)}</div>` : ''}
          <div class="admin-item-sub" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            ${colName ? `<span class="color-swatch-inline" style="width:12px;height:12px;background:${escapeHtml(colHex)};"></span>` : ''}
            <span>📏🎨 ${escapeHtml(o.selected_size || '—')} (<strong>${o.qty || 1} ${O.pcs}</strong>)</span>
            <span>• 💰 <strong>${formatPrice(o.price)}</strong>${isOwner && o.status === 'sold' ? ` • <strong style="color:var(--success);">+${Number(o.profit || 0).toLocaleString('ru-RU')}</strong>` : ''} • 🕒 ${dt}</span>
          </div>
          <div style="font-size:12px;font-weight:700;margin-top:2px;">${O.st[o.status] || o.status}</div>
        </div>
        <div class="admin-item-actions">
          ${o.status !== 'sold' ? `<button type="button" class="btn-mini success" onclick="handleAdminOrderDecision('${o.id}', 'sold')">${O.confirm}</button>` : ''}
          ${o.status !== 'shipping' && o.status !== 'sold' ? `<button type="button" class="btn-mini" onclick="handleAdminOrderDecision('${o.id}', 'shipping')">${O.ship}</button>` : ''}
          ${o.status !== 'cancelled' ? `<button type="button" class="btn-mini danger" onclick="handleAdminOrderDecision('${o.id}', 'cancelled')">${O.reject}</button>` : ''}
          <button type="button" class="btn-mini" onclick="handleAdminOrderDecision('${o.id}', 'note_only')">${O.noteBtn}</button>
          <button type="button" class="btn-mini danger" onclick="deleteOrder('${o.id}')">🗑</button>
        </div>
        ${(o.confirmed_by || o.admin_note) ? `
        <div class="order-audit-footer">
          ${o.confirmed_by ? `<div>👤 <strong>${O.by}:</strong> ${escapeHtml(o.confirmed_by)} ${revDt ? `(${revDt})` : ''}</div>` : ''}
          ${o.admin_note ? `<div style="color:${o.status === 'cancelled' ? 'var(--danger)' : 'var(--text-primary)'};">📝 <strong>${O.reason}:</strong> ${escapeHtml(o.admin_note)}</div>` : ''}
        </div>` : ''}
      </div>`;
  }).join('');
}

async function handleAdminOrderDecision(orderId, decision) {
  const ord = (state.orders || []).find(o => o.id === orderId);
  if (!ord) return;
  const l = state.lang || 'ru';
  const qty = Math.max(1, Number(ord.qty) || 1);
  let adminNote = ord.admin_note || '';
  let unitPrice = Number(ord.price || 0);
  let nextStatus = decision === 'note_only' ? (ord.status || 'new') : decision;

  if (decision === 'sold') {
    const promptLbl = l === 'uz'
      ? `✅ Buyurtmani tasdiqlash (${qty} juft)\n1 juftning sotilgan narxini tasdiqlang (so‘m):`
      : l === 'en'
      ? `✅ Confirm order (${qty} pairs)\nConfirm unit price per pair (UZS):`
      : `✅ Подтверждение заказа (${qty} пар)\nПодтвердите цену за 1 пару (сум):`;
    const prStr = prompt(promptLbl, String(unitPrice));
    if (prStr === null) return;
    unitPrice = Number(String(prStr).replace(/[^0-9.]/g, '')) || unitPrice;
  } else if (decision === 'cancelled') {
    const reason = prompt(l === 'uz' ? 'Rad etish sababini yozing:' : l === 'en' ? 'Enter rejection reason:' : 'Укажите причину отказа:', adminNote);
    if (reason === null) return;
    adminNote = reason.trim() || 'Причина не указана';
  } else if (decision === 'shipping') {
    const note = prompt(l === 'uz' ? 'Yetkazib berish izohi:' : l === 'en' ? 'Delivery note:' : 'Комментарий по доставке:', adminNote || 'Заказ в пути');
    if (note === null) return;
    adminNote = note.trim();
  } else if (decision === 'note_only') {
    const note = prompt(l === 'uz' ? 'Admin izohi:' : l === 'en' ? 'Admin note:' : 'Комментарий админа:', adminNote);
    if (note === null) return;
    adminNote = note.trim();
  }

  const adminName = state.currentAdminName || 'Admin';
  const prevStatus = ord.status;
  const wasSold = prevStatus === 'sold';
  const p = (state.allProducts || []).find(x => x.id === ord.product_id);
  const unitCost = Number(p?.cost_price) || 0;
  const calcProfit = nextStatus === 'sold' ? ((unitPrice - unitCost) * qty) : 0;

  // A) Yangi tasdiqlanayotgan bo'lsa -> Rangi va Razmeriga moslab ombordan ayiramiz (-qty) + stock_movements
  if (!wasSold && nextStatus === 'sold' && p) {
    const invRes = await applyInventoryDeltaToProduct(
      p.id,
      ord.color_name || ord.color_id,
      ord.selected_size,
      -qty,
      'online_sale',
      unitPrice,
      `Onlayn buyurtma tasdiqlandi (${ord.customer_name || 'Mijoz'})`
    );
    if (!invRes.ok) {
      showToast('❌ Ombor yangilashda xato: ' + invRes.error);
      return;
    }
  }

  // B) Avval tasdiqlangan ("sold") bo'lib, endi bekor qilinayotgan bo'lsa -> Qoldiqni omborga qaytaramiz (+qty)
  if (wasSold && nextStatus !== 'sold' && p) {
    await applyInventoryDeltaToProduct(
      p.id,
      ord.color_name || ord.color_id,
      ord.selected_size,
      qty,
      'order_cancel_return',
      unitPrice,
      'Buyurtma bekor qilindi — qoldiq omborga qaytarildi'
    );
  }

  // C) Orders jadvalida status, narx va foydani yangilash (RPC + Direct update fallback)
  let ordUpdated = false;
  try {
    const rpcRes = await db.rpc('admin_decide_order', {
      p_order_id: orderId,
      p_status: nextStatus,
      p_price: unitPrice,
      p_profit: calcProfit,
      p_admin_name: adminName,
      p_admin_note: adminNote
    });
    if (!rpcRes.error) ordUpdated = true;
  } catch (_) {}

  if (!ordUpdated) {
    await db.from('orders').update({
      status: nextStatus,
      price: unitPrice,
      profit: calcProfit,
      confirmed_by: adminName,
      admin_note: adminNote,
      reviewed_at: new Date().toISOString()
    }).eq('id', orderId).then(() => {}, () => {});
  }

  // D) Nazorat (Audit log) ga yozish — 1-klikda qaytarish uchun to'liq before/after bilan
  const decRu = nextStatus === 'sold' ? '✅ ПОДТВЕРДИЛ' : nextStatus === 'shipping' ? '🚚 В ПУТИ' : nextStatus === 'cancelled' ? '❌ ОТКЛОНИЛ' : '📝 ИЗМЕНИЛ ПРИМЕЧАНИЕ';
  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit(
      'order_decision',
      'orders',
      orderId,
      `${decRu}: ${ord.product_name} (${ord.selected_size || ''}) × ${qty} пар — ${(unitPrice * qty).toLocaleString('ru-RU')} сум${adminNote ? ` | ${adminNote}` : ''}`,
      { prev_status: prevStatus, prev_price: ord.price },
      { status: nextStatus, price: unitPrice, profit: calcProfit, admin_note: adminNote }
    );
  }

  // E) Telegram nazorat bildirishnomasi
  db.rpc('send_telegram_order', {
    p_text: `🔔 <b>Контроль заказов:</b>\n👤 <b>Админ:</b> ${escapeHtml(adminName)}\n📌 <b>Действие:</b> ${decRu}\n👟 <b>Товар:</b> ${escapeHtml(ord.product_name)} (${escapeHtml(ord.selected_size || '')})\n💰 <b>Сумма:</b> ${(unitPrice * qty).toLocaleString('ru-RU')} сум` +
      (adminNote ? `\n📝 <b>Причина/Прим.:</b> ${escapeHtml(adminNote)}` : '')
  }).then(() => {}, () => {});

  // F) Mijozning ilova ichidagi chatiga o'z tilida AVTO-XABAR yuborish (V31)
  if (ord.device_id && decision !== 'note_only' && nextStatus !== prevStatus && typeof pushAutomatedChatNotice === 'function') {
    try {
      const { data: th } = await db.from('chat_threads').select('customer_lang').eq('device_id', ord.device_id).maybeSingle();
      const T = getOrderChatNoticeTemplates(th?.customer_lang || 'ru');
      const totalSumStr = (unitPrice * qty).toLocaleString('ru-RU');
      const title = ord.product_name || 'CABANI';
      const spec = ord.selected_size || '';
      let autoMsg = '';
      if (nextStatus === 'sold') autoMsg = T.confirmed(title, spec, totalSumStr);
      else if (nextStatus === 'shipping') autoMsg = T.shipping(title, spec, adminNote);
      else if (nextStatus === 'cancelled') autoMsg = T.rejected(title, spec, adminNote);
      if (autoMsg) {
        await pushAutomatedChatNotice(ord.device_id, 'admin', adminName || 'CABANI SHOES', autoMsg, null);
      }
    } catch (_) {}
  }

  await fetchStorefrontData();
  syncVariantsFromProductsJson();
  await Promise.all([loadAdminOrders(), loadStockMovements()]);
  renderAllAdminViews();
  renderWarehouseAll();
  renderProducts();
  if (state.adminRole === 'owner' && typeof window.loadControlCenter === 'function') window.loadControlCenter();

  const msgToast = nextStatus === 'sold'
    ? (l === 'uz'
      ? `✅ Tasdiqlandi! Ombordan -${qty} juft ayrildi va tushumga +${(unitPrice * qty).toLocaleString('ru-RU')} so‘m qo‘shildi!`
      : `✅ Подтверждено! Списано -${qty} пар, выручка +${(unitPrice * qty).toLocaleString('ru-RU')} сум!`)
    : t('savedSuccess');
  showToast(msgToast);
}

async function quickConfirmOrder(orderId) {
  await handleAdminOrderDecision(orderId, 'sold');
}

async function updateOrderStatus(id, status) {
  await handleAdminOrderDecision(id, status);
}

async function deleteOrder(id) {
  if (!confirm('Удалить запись о заказе?')) return;
  await db.from('orders').delete().eq('id', id);
  await loadAdminOrders();
  showToast(t('deletedSuccess'));
}

// ================= 11. WAREHOUSE ("OMBOR"): ANALYTICS, RULES, QUICK MODAL & CSV =================
function toggleWhExpand(key) {
  state.whExpand[key] = !state.whExpand[key];
  renderWarehouseAll();
}

function setWhPeriod(p) {
  state.whConfig.period = p;
  localStorage.setItem('cabani_wh_config', JSON.stringify(state.whConfig));
  renderWarehouseAll();
}

function toggleWhRulesBox() {
  document.getElementById('whOwnerRulesBox')?.classList.toggle('open');
}

function saveWhOwnerRules() {
  state.whConfig.lowStockLimit = Math.max(1, parseInt(document.getElementById('whRuleLowLim')?.value, 10) || 5);
  state.whConfig.fastDays = Math.max(1, parseInt(document.getElementById('whRuleFastDays')?.value, 10) || 7);
  state.whConfig.fastMinSold = Math.max(1, parseInt(document.getElementById('whRuleFastMin')?.value, 10) || 3);
  state.whConfig.slowDays = Math.max(1, parseInt(document.getElementById('whRuleSlowDays')?.value, 10) || 14);
  state.whConfig.slowMaxSold = Math.max(0, parseInt(document.getElementById('whRuleSlowMax')?.value, 10) || 0);
  localStorage.setItem('cabani_wh_config', JSON.stringify(state.whConfig));
  document.getElementById('whOwnerRulesBox')?.classList.remove('open');
  renderWarehouseAll();
  showToast(t('savedSuccess'));
}

async function refreshWarehouseData() {
  await Promise.all([fetchStorefrontData(), loadAdminOrders(), loadStockMovements()]);
  syncVariantsFromProductsJson();
  renderWarehouseAll();
}

async function loadStockMovements() {
  try {
    const { data } = await db.from('stock_movements').select('*').order('created_at', { ascending: false }).limit(60);
    state.stockMovements = data || [];
  } catch (e) {
    console.warn('Movements:', e);
  }
  renderStockMovements();
}

function injectWarehouseToolbarUI() {
  const bar = document.getElementById('whPeriodAndRulesWrap');
  if (!bar) return;
  const l = state.lang || 'ru';
  const isOwner = state.adminRole === 'owner';
  const cfg = state.whConfig;
  const L = {
    ru: {
      pWeek: '📅 За неделю (7 дн.)', pMonth: '📆 За месяц (30 дн.)', pAll: '♾ За всё время',
      rulesBtn: '⚙️ Настроить критерии склада', lowLimLbl: 'Лимит «Осталось мало» (< шт.)',
      fastDaysLbl: 'Период «Быстро продаются» (дней)', fastMinLbl: 'Мин. продаж за период (шт.)',
      slowDaysLbl: 'Период «Медленно продаются» (дней)', slowMaxLbl: 'Макс. продаж за период (0 = не продано)',
      saveRules: '💾 Сохранить критерии'
    },
    uz: {
      pWeek: '📅 Haftalik (7 kun)', pMonth: '📆 Oylik (30 kun)', pAll: '♾ Umumiy (Barchasi)',
      rulesBtn: '⚙️ Ombor mezonlarini sozlash', lowLimLbl: '«Kam qolganlar» limiti (< nechta)',
      fastDaysLbl: '«Tez ketadigan» davri (necha kunda)', fastMinLbl: 'Kamida nechta sotilgan bo‘lsin',
      slowDaysLbl: '«Sekin ketadigan» davri (14 yoki 30 kun)', slowMaxLbl: 'Ko‘pi bilan nechta sotilgan (0 = sotilmagan)',
      saveRules: '💾 Mezonlarni saqlash'
    },
    en: {
      pWeek: '📅 Weekly (7d)', pMonth: '📆 Monthly (30d)', pAll: '♾ All Time',
      rulesBtn: '⚙️ Configure Warehouse Rules', lowLimLbl: 'Low Stock Limit (< qty)',
      fastDaysLbl: 'Fast Selling Period (days)', fastMinLbl: 'Min Sold in Period (qty)',
      slowDaysLbl: 'Slow Moving Period (14 or 30 days)', slowMaxLbl: 'Max Sold in Period (0 = unsold)',
      saveRules: '💾 Save Rules'
    }
  }[l];

  const wasOpen = document.getElementById('whOwnerRulesBox')?.classList.contains('open');
  bar.innerHTML = `
    <div class="wh-toolbar-bar">
      <div class="wh-period-pills">
        <button type="button" class="wh-period-btn ${cfg.period === 'week' ? 'active' : ''}" onclick="setWhPeriod('week')">${L.pWeek}</button>
        <button type="button" class="wh-period-btn ${cfg.period === 'month' ? 'active' : ''}" onclick="setWhPeriod('month')">${L.pMonth}</button>
        <button type="button" class="wh-period-btn ${cfg.period === 'all' ? 'active' : ''}" onclick="setWhPeriod('all')">${L.pAll}</button>
      </div>
      ${isOwner ? `<button type="button" class="btn-mini gold" onclick="toggleWhRulesBox()">${L.rulesBtn}</button>` : ''}
    </div>
    ${isOwner ? `
    <div id="whOwnerRulesBox" class="wh-rules-box ${wasOpen ? 'open' : ''}">
      <div class="form-group"><label class="form-label">${L.lowLimLbl}</label><input type="number" id="whRuleLowLim" class="form-input" min="1" max="50" value="${cfg.lowStockLimit}" /></div>
      <div class="form-group"><label class="form-label">${L.fastDaysLbl}</label><input type="number" id="whRuleFastDays" class="form-input" min="1" max="365" value="${cfg.fastDays}" /></div>
      <div class="form-group"><label class="form-label">${L.fastMinLbl}</label><input type="number" id="whRuleFastMin" class="form-input" min="1" max="100" value="${cfg.fastMinSold}" /></div>
      <div class="form-group"><label class="form-label">${L.slowDaysLbl}</label><input type="number" id="whRuleSlowDays" class="form-input" min="1" max="365" value="${cfg.slowDays}" /></div>
      <div class="form-group"><label class="form-label">${L.slowMaxLbl}</label><input type="number" id="whRuleSlowMax" class="form-input" min="0" max="100" value="${cfg.slowMaxSold}" /></div>
      <div class="form-group" style="justify-content:flex-end;"><button type="button" class="btn-primary" onclick="saveWhOwnerRules()">${L.saveRules}</button></div>
    </div>` : ''}`;
}

function renderWarehouseAll() {
  syncVariantsFromProductsJson();
  injectWarehouseToolbarUI();
  const isOwner = state.adminRole === 'owner';
  const vars = state.productVariants || [];
  const prods = state.allProducts || [];
  const cfg = state.whConfig;
  const l = state.lang || 'ru';
  const cur = t('currency');
  const nowMs = Date.now();

  let totalStockPairs = 0;
  let totalStockCost = 0;
  vars.forEach(v => {
    const p = prods.find(x => x.id === v.product_id);
    const qty = Math.max(0, Number(v.physical_qty) || 0);
    totalStockPairs += qty;
    totalStockCost += qty * (Number(p?.cost_price) || 0);
  });

  const periodMs = cfg.period === 'week' ? 7 * 86400000 : cfg.period === 'month' ? 30 * 86400000 : null;
  const soldOrdersInPeriod = (state.orders || []).filter(o => {
    if (o.status !== 'sold') return false;
    if (!periodMs) return true;
    return (nowMs - new Date(o.created_at).getTime()) <= periodMs;
  });

  let periodSoldPairs = 0;
  let periodRevenue = 0;
  let periodNetProfit = 0;
  soldOrdersInPeriod.forEach(o => {
    const q = Math.max(1, Number(o.qty || 1));
    periodSoldPairs += q;
    periodRevenue += Number(o.price || 0) * q;
    periodNetProfit += Number(o.profit || 0);
  });
  if (!periodMs) {
    const varSoldSum = vars.reduce((s, v) => s + Math.max(0, Number(v.sold_qty) || 0), 0);
    if (varSoldSum > periodSoldPairs) periodSoldPairs = varSoldSum;
  }

  const lowLim = Number(cfg.lowStockLimit) || 5;
  const T = {
    ru: {
      stock: '📦 Остаток на складе', pairs: 'пар', cost: 'Себестоимость',
      sold: cfg.period === 'week' ? '🛍 Продано (7 дн.)' : cfg.period === 'month' ? '🛍 Продано (30 дн.)' : '🛍 Всего продано',
      rev: cfg.period === 'week' ? '💰 Выручка (7 дн.)' : cfg.period === 'month' ? '💰 Выручка (30 дн.)' : '💰 Общая выручка',
      prof: cfg.period === 'week' ? '📈 Прибыль (7 дн.)' : cfg.period === 'month' ? '📈 Прибыль (30 дн.)' : '📈 Чистая прибыль',
      outPos: '🔴 Закончившиеся позиции', outCardTitle: 'Закончились',
      lowCardTitle: `⚠️ Осталось мало (< ${lowLim} шт.)`,
      fastCardTitle: `🔥 Быстро продаются (≥ ${cfg.fastMinSold} за ${cfg.fastDays} дн.)`,
      slowCardTitle: `🐢 Медленно продаются (≤ ${cfg.slowMaxSold} за ${cfg.slowDays} дн.)`,
      noOut: 'Закончившихся позиций нет ✅', noLow: 'Товаров с малым остатком нет ✅',
      noFast: 'Пока нет товаров по этому критерию', noSlow: 'Медленно продающихся товаров нет ✅',
      restockBtn: '+ Приход', leftTxt: 'шт. осталось', soldTxt: 'продано',
      showAll: (n) => `📋 Показать все (${n}) ▼`, showTop5: '▲ Свернуть (Топ 5)'
    },
    uz: {
      stock: '📦 Omborda qoldiq', pairs: 'juft', cost: 'Tannarx',
      sold: cfg.period === 'week' ? '🛍 Sotilgan (7 kun)' : cfg.period === 'month' ? '🛍 Sotilgan (30 kun)' : '🛍 Jami sotilgan',
      rev: cfg.period === 'week' ? '💰 Tushum (7 kun)' : cfg.period === 'month' ? '💰 Tushum (30 kun)' : '💰 Jami tushum',
      prof: cfg.period === 'week' ? '📈 Sof foyda (7 kun)' : cfg.period === 'month' ? '📈 Sof foyda (30 kun)' : '📈 Sof foyda (Ega)',
      outPos: '🔴 Tugagan pozitsiyalar', outCardTitle: 'Tugaganlar',
      lowCardTitle: `⚠️ Kam qolganlar (< ${lowLim} ta)`,
      fastCardTitle: `🔥 Tez ketadigan (${cfg.fastDays} kunda ≥ ${cfg.fastMinSold} ta)`,
      slowCardTitle: `🐢 Sekin ketadigan (${cfg.slowDays} kunda ≤ ${cfg.slowMaxSold} ta)`,
      noOut: 'Tugagan pozitsiyalar yo‘q ✅', noLow: 'Kam qolgan tovarlar yo‘q ✅',
      noFast: 'Ushbu mezon bo‘yicha tovarlar yo‘q', noSlow: 'Sekin ketadigan tovarlar yo‘q ✅',
      restockBtn: '+ Kirim', leftTxt: 'ta qoldi', soldTxt: 'ta sotilgan',
      showAll: (n) => `📋 Barchasini ko‘rish (${n}) ▼`, showTop5: '▲ Top 5 ni ko‘rsatish'
    },
    en: {
      stock: '📦 In Stock', pairs: 'pairs', cost: 'Cost',
      sold: cfg.period === 'week' ? '🛍 Sold (7d)' : cfg.period === 'month' ? '🛍 Sold (30d)' : '🛍 Total Sold',
      rev: cfg.period === 'week' ? '💰 Revenue (7d)' : cfg.period === 'month' ? '💰 Revenue (30d)' : '💰 Total Revenue',
      prof: cfg.period === 'week' ? '📈 Net Profit (7d)' : cfg.period === 'month' ? '📈 Net Profit (30d)' : '📈 Net Profit',
      outPos: '🔴 Out of Stock Items', outCardTitle: 'Out of Stock',
      lowCardTitle: `⚠️ Low Stock (< ${lowLim})`,
      fastCardTitle: `🔥 Fast Selling (≥ ${cfg.fastMinSold} in ${cfg.fastDays}d)`,
      slowCardTitle: `🐢 Slow Moving (≤ ${cfg.slowMaxSold} in ${cfg.slowDays}d)`,
      noOut: 'No out-of-stock items ✅', noLow: 'No low-stock items ✅',
      noFast: 'No matching items yet', noSlow: 'No slow-moving items ✅',
      restockBtn: '+ Restock', leftTxt: 'left', soldTxt: 'sold',
      showAll: (n) => `📋 Show All (${n}) ▼`, showTop5: '▲ Show Top 5'
    }
  }[l];

  const outVarsAll = vars.filter(v => (Number(v.physical_qty) || 0) <= 0);
  const statsMount = document.getElementById('warehouseStatsGrid');
  if (statsMount) {
    statsMount.innerHTML = `
      <div class="stat-box"><div class="stat-label">${T.stock}</div><div class="stat-val">${totalStockPairs} ${T.pairs}</div>${isOwner ? `<div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${T.cost}: ${totalStockCost.toLocaleString('ru-RU')} ${cur}</div>` : ''}</div>
      <div class="stat-box"><div class="stat-label">${T.sold}</div><div class="stat-val" style="color:var(--accent-gold);">${periodSoldPairs} ${T.pairs}</div></div>
      <div class="stat-box"><div class="stat-label">${T.rev}</div><div class="stat-val" style="font-size:16px;">${periodRevenue.toLocaleString('ru-RU')} ${cur}</div></div>
      ${isOwner
        ? `<div class="stat-box"><div class="stat-label">${T.prof}</div><div class="stat-val" style="font-size:16px;color:var(--success);">+${periodNetProfit.toLocaleString('ru-RU')} ${cur}</div></div>`
        : `<div class="stat-box"><div class="stat-label">${T.outPos}</div><div class="stat-val" style="color:var(--danger);">${outVarsAll.length}</div></div>`}`;
  }

  const perfCard = document.getElementById('whAdminPerfCard');
  const perfListEl = document.getElementById('whAdminPerfList');
  if (perfCard && perfListEl) {
    perfCard.style.display = isOwner ? 'flex' : 'none';
    if (isOwner) {
      const byAdmin = {};
      soldOrdersInPeriod.forEach(o => {
        const who = o.confirmed_by || 'Admin';
        if (!byAdmin[who]) byAdmin[who] = { online: 0, offline: 0, pairs: 0, revenue: 0, profit: 0 };
        const q = Math.max(1, Number(o.qty || 1));
        if (o.source === 'offline') byAdmin[who].offline += q;
        else byAdmin[who].online += q;
        byAdmin[who].pairs += q;
        byAdmin[who].revenue += Number(o.price || 0) * q;
        byAdmin[who].profit += Number(o.profit || 0);
      });
      const entries = Object.entries(byAdmin).sort((a, b) => b[1].revenue - a[1].revenue);
      perfListEl.innerHTML = entries.length === 0
        ? `<p class="form-hint" style="text-align:center;padding:10px;">Hali tasdiqlangan sotuvlar yo‘q</p>`
        : entries.map(([name, st]) => `
          <div class="wh-mini-row">
            <div>
              <strong>👤 ${escapeHtml(name)}</strong>
              <div style="font-size:11.5px;color:var(--text-secondary);">
                🌐 Onlayn: <strong>${st.online}</strong> • 🏪 Oflayn: <strong>${st.offline}</strong> • Jami: <strong>${st.pairs}</strong>
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-weight:700;">${st.revenue.toLocaleString('ru-RU')} ${cur}</div>
              <div style="font-size:11.5px;color:var(--success);font-weight:700;">+${st.profit.toLocaleString('ru-RU')} ${cur}</div>
            </div>
          </div>`).join('');
    }
  }

  const insightCards = document.querySelectorAll('.wh-insights-grid .admin-card');
  if (insightCards[0]) { const h3 = insightCards[0].querySelector('.admin-card-head h3'); if (h3) h3.innerHTML = `🔴 ${T.outCardTitle} (<span id="whOutCount">${outVarsAll.length}</span>)`; }
  if (insightCards[1]) { const h3 = insightCards[1].querySelector('.admin-card-head h3'); if (h3) h3.textContent = T.lowCardTitle; }
  if (insightCards[2]) { const h3 = insightCards[2].querySelector('.admin-card-head h3'); if (h3) h3.textContent = T.fastCardTitle; }
  if (insightCards[3]) { const h3 = insightCards[3].querySelector('.admin-card-head h3'); if (h3) h3.textContent = T.slowCardTitle; }

  const outMount = document.getElementById('whOutOfStockList');
  if (outMount) {
    const list = state.whExpand.out ? outVarsAll : outVarsAll.slice(0, 5);
    outMount.innerHTML = outVarsAll.length === 0
      ? `<p class="form-hint" style="text-align:center;padding:12px;">${T.noOut}</p>`
      : list.map(v => {
          const p = prods.find(x => x.id === v.product_id);
          const c = (state.productColors || []).find(x => x.id === v.color_id);
          const imgUrl = (c?.gallery?.[0]) || (p?.media?.[0]?.url) || '';
          const pName = getLoc(p, 'name') || p?.name_ru || '—';
          const cName = getColorName(c) || c?.name_uz || '';
          return `<div class="wh-mini-row">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;">
              ${imgUrl ? `<img src="${escapeHtml(typeof imgUrl === 'string' ? imgUrl : imgUrl.url)}" style="width:36px;height:36px;border-radius:8px;object-fit:cover;flex-shrink:0;" alt="" />` : ''}
              <div style="min-width:0;">
                <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(pName)}</div>
                <div style="font-size:11.5px;color:var(--text-secondary);display:flex;align-items:center;gap:5px;">
                  <span class="color-swatch-inline" style="width:11px;height:11px;background:${escapeHtml(c?.hex_code || '#111')};"></span>
                  <span>${escapeHtml(cName)} • <strong>${escapeHtml(v.size)}</strong></span>
                  <span style="color:var(--danger);font-weight:700;">(0)</span>
                </div>
              </div>
            </div>
            <button type="button" class="btn-mini gold" onclick="promptWarehouseRestock('${v.id}', '${escapeHtml((pName + ' ' + cName + ' ' + v.size).replace(/'/g, "\\'"))}')">${T.restockBtn}</button>
          </div>`;
        }).join('') + (outVarsAll.length > 5 ? `<button type="button" class="btn-mini" style="align-self:center;margin-top:4px;" onclick="toggleWhExpand('out')">${state.whExpand.out ? T.showTop5 : T.showAll(outVarsAll.length)}</button>` : '');
  }

  const lowVarsAll = vars
    .filter(v => (Number(v.physical_qty) || 0) > 0 && (Number(v.physical_qty) || 0) < lowLim)
    .sort((a, b) => (Number(a.physical_qty) || 0) - (Number(b.physical_qty) || 0));
  const lowMount = document.getElementById('whLowStockList');
  if (lowMount) {
    const list = state.whExpand.low ? lowVarsAll : lowVarsAll.slice(0, 5);
    lowMount.innerHTML = lowVarsAll.length === 0
      ? `<p class="form-hint" style="text-align:center;padding:12px;">${T.noLow}</p>`
      : list.map(v => {
          const p = prods.find(x => x.id === v.product_id);
          const c = (state.productColors || []).find(x => x.id === v.color_id);
          const imgUrl = (c?.gallery?.[0]) || (p?.media?.[0]?.url) || '';
          const pName = getLoc(p, 'name') || p?.name_ru || '—';
          const cName = getColorName(c) || c?.name_uz || '';
          return `<div class="wh-mini-row">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;">
              ${imgUrl ? `<img src="${escapeHtml(typeof imgUrl === 'string' ? imgUrl : imgUrl.url)}" style="width:36px;height:36px;border-radius:8px;object-fit:cover;flex-shrink:0;" alt="" />` : ''}
              <div style="min-width:0;">
                <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(pName)}</div>
                <div style="font-size:11.5px;color:var(--text-secondary);">
                  ${escapeHtml(cName)} • <strong>${escapeHtml(v.size)}</strong> • <span style="color:var(--warning);font-weight:700;">${v.physical_qty} ${T.leftTxt}</span>
                </div>
              </div>
            </div>
            <button type="button" class="btn-mini gold" onclick="promptWarehouseRestock('${v.id}', '${escapeHtml((pName + ' ' + cName + ' ' + v.size).replace(/'/g, "\\'"))}')">${T.restockBtn}</button>
          </div>`;
        }).join('') + (lowVarsAll.length > 5 ? `<button type="button" class="btn-mini" style="align-self:center;margin-top:4px;" onclick="toggleWhExpand('low')">${state.whExpand.low ? T.showTop5 : T.showAll(lowVarsAll.length)}</button>` : '');
  }

  const fastWindowMs = (Number(cfg.fastDays) || 7) * 86400000;
  const slowWindowMs = (Number(cfg.slowDays) || 14) * 86400000;
  const prodPerf = prods.map(p => {
    const pVars = vars.filter(v => v.product_id === p.id);
    const stock = pVars.reduce((s, v) => s + Math.max(0, Number(v.physical_qty) || 0), 0);
    const varSold = pVars.reduce((s, v) => s + Math.max(0, Number(v.sold_qty) || 0), 0);
    const ordersForP = (state.orders || []).filter(o => o.status === 'sold' && o.product_id === p.id);
    const fastOrdersSold = ordersForP.filter(o => (nowMs - new Date(o.created_at).getTime()) <= fastWindowMs).reduce((s, o) => s + Math.max(1, Number(o.qty || 1)), 0);
    const slowOrdersSold = ordersForP.filter(o => (nowMs - new Date(o.created_at).getTime()) <= slowWindowMs).reduce((s, o) => s + Math.max(1, Number(o.qty || 1)), 0);
    return { p, stock, fastSold: Math.max(fastOrdersSold, varSold), slowSold: Math.max(slowOrdersSold, varSold) };
  });

  const fastMin = Number(cfg.fastMinSold) || 3;
  const fastAll = prodPerf.filter(x => x.fastSold >= fastMin).sort((a, b) => b.fastSold - a.fastSold);
  const fastMount = document.getElementById('whFastMovingList');
  if (fastMount) {
    const list = state.whExpand.fast ? fastAll : fastAll.slice(0, 5);
    fastMount.innerHTML = fastAll.length === 0
      ? `<p class="form-hint" style="text-align:center;padding:12px;">${T.noFast}</p>`
      : list.map((item, idx) => `
        <div class="wh-mini-row" style="cursor:pointer;" onclick="toggleWhProductExpand('${item.p.id}')">
          <span style="font-weight:600;">${idx + 1}. ${escapeHtml(getLoc(item.p, 'name') || item.p.name_ru)}</span>
          <span class="badge-count show" style="position:static;background:var(--success);">${item.fastSold} ${T.soldTxt}</span>
        </div>`).join('') + (fastAll.length > 5 ? `<button type="button" class="btn-mini" style="align-self:center;margin-top:4px;" onclick="toggleWhExpand('fast')">${state.whExpand.fast ? T.showTop5 : T.showAll(fastAll.length)}</button>` : '');
  }

  const slowMax = Number(cfg.slowMaxSold ?? 0);
  const slowAll = prodPerf.filter(x => x.stock > 0 && x.slowSold <= slowMax).sort((a, b) => a.slowSold - b.slowSold || b.stock - a.stock);
  const slowMount = document.getElementById('whSlowMovingList');
  if (slowMount) {
    const list = state.whExpand.slow ? slowAll : slowAll.slice(0, 5);
    slowMount.innerHTML = slowAll.length === 0
      ? `<p class="form-hint" style="text-align:center;padding:12px;">${T.noSlow}</p>`
      : list.map((item, idx) => `
        <div class="wh-mini-row" style="cursor:pointer;" onclick="toggleWhProductExpand('${item.p.id}')">
          <span style="font-weight:600;">${idx + 1}. ${escapeHtml(getLoc(item.p, 'name') || item.p.name_ru)}</span>
          <span style="font-size:11.5px;color:var(--text-muted);">${item.slowSold} ${T.soldTxt} • ${item.stock} ${T.leftTxt}</span>
        </div>`).join('') + (slowAll.length > 5 ? `<button type="button" class="btn-mini" style="align-self:center;margin-top:4px;" onclick="toggleWhExpand('slow')">${state.whExpand.slow ? T.showTop5 : T.showAll(slowAll.length)}</button>` : '');
  }

  renderWarehouseProducts();
  renderStockMovements();
  if (typeof window.applyExactAdminLocalization === 'function') window.applyExactAdminLocalization();
}

function renderWarehouseProducts() {
  const mount = document.getElementById('warehouseProductsList');
  if (!mount) return;
  const q = (document.getElementById('whSearchInput')?.value || '').trim().toLowerCase();
  const isOwner = state.adminRole === 'owner';
  const l = state.lang || 'ru';
  const cur = t('currency');

  const W = {
    ru: {
      cardTitle: '📦 Склад товаров (По цветам и размерам)', refresh: '↻ Обновить',
      notFound: 'Товары не найдены',
      noColHint: 'Для этого товара не указаны цвета и размеры. Добавьте их через редактирование во вкладке «Товары».',
      inLbl: 'Приход', leftLbl: 'Остаток', soldLbl: 'Продано', profLbl: 'Прибыль',
      unit: 'пар', pcs: 'шт.', sizeLbl: 'Размер',
      restockBtn: '+ Приход', sellOneBtn: '−1 Продано',
      openBtn: '▼ Подробнее', closeBtn: '▲ Свернуть',
      costLbl: 'Себестоимость', sellPriceLbl: 'Цена продажи', unitProfLbl: 'Прибыль с 1 пары'
    },
    uz: {
      cardTitle: '📦 Mahsulotlar ombori (Rang va Razmer kesimida)', refresh: '↻ Yangilash',
      notFound: 'Mahsulot topilmadi',
      noColHint: 'Ushbu mahsulotga rang va razmer sonlari kiritilmagan. «Mahsulotlar» bo‘limidan tahrirlab qo‘shing.',
      inLbl: 'Kirim', leftLbl: 'Qoldiq', soldLbl: 'Sotilgan', profLbl: 'Foyda',
      unit: 'ta', pcs: 'ta', sizeLbl: 'Razmer',
      restockBtn: '+ Kirim', sellOneBtn: '−1 Sotildi',
      openBtn: '▼ Ichiga kirish', closeBtn: '▲ Yopish',
      costLbl: 'Tannarx', sellPriceLbl: 'Sotuv narxi', unitProfLbl: '1 donadan foyda'
    },
    en: {
      cardTitle: '📦 Product Warehouse (By Color & Size)', refresh: '↻ Refresh',
      notFound: 'No products found',
      noColHint: 'No colors or sizes set for this product. Edit it in the "Products" tab to add quantities.',
      inLbl: 'In', leftLbl: 'Left', soldLbl: 'Sold', profLbl: 'Profit',
      unit: 'pairs', pcs: 'pcs', sizeLbl: 'Size',
      restockBtn: '+ Restock', sellOneBtn: '−1 Sold',
      openBtn: '▼ Details', closeBtn: '▲ Collapse',
      costLbl: 'Cost', sellPriceLbl: 'Sell Price', unitProfLbl: 'Profit per pair'
    }
  }[l];

  const whCardHead = mount.closest('.admin-card')?.querySelector('.admin-card-head');
  if (whCardHead) {
    const h3 = whCardHead.querySelector('h3');
    const btn = whCardHead.querySelector('button');
    if (h3) h3.textContent = W.cardTitle;
    if (btn) btn.textContent = W.refresh;
  }

  const list = (state.allProducts || []).filter(p => !q || `${p.name_ru || ''} ${p.name_uz || ''} ${p.name_en || ''} ${p.article || ''}`.toLowerCase().includes(q));
  if (list.length === 0) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:16px;">${W.notFound}</p>`;
    return;
  }

  mount.innerHTML = list.map(p => {
    const pCols = (state.productColors || []).filter(c => c.product_id === p.id);
    const pVars = (state.productVariants || []).filter(v => v.product_id === p.id);
    const totInit = pVars.reduce((s, v) => s + (Number(v.initial_qty) || 0), 0);
    const totStock = pVars.reduce((s, v) => s + (Number(v.physical_qty) || 0), 0);
    const totSold = pVars.reduce((s, v) => s + (Number(v.sold_qty) || 0), 0);
    const unitProfit = (Number(p.price) || 0) - (Number(p.cost_price) || 0);
    const estProfit = totSold * unitProfit;
    const isOpen = state.expandedWhProductId === p.id;
    const rawThumb = (p.media?.[0]?.url) || (pCols[0]?.gallery?.[0]) || '';
    const thumbUrl = typeof rawThumb === 'string' ? rawThumb : (rawThumb?.url || '');
    const prodTitle = getLoc(p, 'name') || p.name_ru || p.name_uz || '—';

    const colorsDetailHtml = pCols.length === 0
      ? `<p class="form-hint">${W.noColHint}</p>`
      : pCols.map(c => {
          const cVars = pVars.filter(v => v.color_id === c.id).sort((a, b) => Number(a.size) - Number(b.size));
          const cRawImg = c.gallery?.[0] || '';
          const cImg = typeof cRawImg === 'string' ? cRawImg : (cRawImg?.url || '');
          const colTitle = (l === 'en' ? (c.name_en || c.name_ru || c.name_uz) : l === 'ru' ? (c.name_ru || c.name_uz) : (c.name_uz || c.name_ru)) || '';
          return `<div class="wh-color-group">
            <div style="display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:8px;">
                ${cImg ? `<img src="${escapeHtml(cImg)}" style="width:36px;height:36px;border-radius:8px;object-fit:cover;" alt="" />` : ''}
                <span class="color-swatch-inline" style="background:${escapeHtml(c.hex_code || '#111')};"></span>
                <strong>${escapeHtml(colTitle)}</strong>
              </div>
              <span style="font-size:12px;color:var(--text-secondary);">${W.leftLbl}: <strong>${cVars.reduce((s, v) => s + (Number(v.physical_qty) || 0), 0)} ${W.unit}</strong></span>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${cVars.map(v => {
                const qNow = Number(v.physical_qty) || 0;
                const qColor = qNow <= 0 ? 'var(--danger)' : (qNow < (state.whConfig?.lowStockLimit || 5) ? 'var(--warning)' : 'var(--success)');
                const safeLbl = escapeHtml((prodTitle + ' ' + colTitle + ' ' + v.size).replace(/'/g, "\\'"));
                return `<div class="wh-mini-row" style="background:var(--bg-surface);">
                  <div>
                    <strong>${W.sizeLbl} ${escapeHtml(v.size)}</strong>
                    <span style="margin-left:8px;font-size:11.5px;color:var(--text-muted);">${W.inLbl}: ${v.initial_qty || 0}</span>
                    <span style="margin-left:8px;font-size:12px;font-weight:700;color:${qColor};">${W.leftLbl}: ${qNow} ${W.pcs}</span>
                    <span style="margin-left:8px;font-size:11.5px;color:var(--text-secondary);">${W.soldLbl}: ${v.sold_qty || 0}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:5px;">
                    <button type="button" class="btn-mini gold" onclick="promptWarehouseRestock('${v.id}', '${safeLbl}')">${W.restockBtn}</button>
                    <button type="button" class="btn-mini danger" ${qNow <= 0 ? 'disabled style="opacity:0.4;"' : ''} onclick="promptOfflineSale('${v.id}', ${Number(p.price || 0)}, '${safeLbl}')">${W.sellOneBtn}</button>
                  </div>
                </div>`;
              }).join('')}
            </div>
          </div>`;
        }).join('');

    return `<div class="wh-prod-card">
      <div class="wh-prod-header" onclick="toggleWhProductExpand('${p.id}')">
        <div style="display:flex;align-items:center;gap:10px;min-width:200px;flex:1;">
          ${thumbUrl ? `<img src="${escapeHtml(thumbUrl)}" style="width:46px;height:46px;border-radius:10px;object-fit:cover;flex-shrink:0;" alt="" />` : ''}
          <div>
            <div style="font-weight:700;font-size:14px;">${escapeHtml(prodTitle)} ${p.article ? `<span style="color:var(--text-muted);font-size:11px;">(${escapeHtml(p.article)})</span>` : ''}</div>
            <div style="font-size:12px;color:var(--text-secondary);">
              ${W.inLbl}: <strong>${totInit}</strong> • ${W.leftLbl}: <strong style="color:${totStock <= 0 ? 'var(--danger)' : 'var(--success)'};">${totStock} ${W.unit}</strong> • ${W.soldLbl}: <strong>${totSold}</strong>
              ${isOwner ? ` • ${W.profLbl}: <strong style="color:var(--success);">+${estProfit.toLocaleString('ru-RU')} ${cur}</strong>` : ''}
            </div>
          </div>
        </div>
        <span class="btn-mini">${isOpen ? W.closeBtn : W.openBtn}</span>
      </div>
      <div class="wh-prod-details ${isOpen ? 'open' : ''}">
        ${isOwner ? `<div style="font-size:12px;color:var(--text-secondary);padding:6px 10px;border-radius:9px;background:var(--accent-gold-soft);">
          💰 ${W.costLbl}: <strong>${Number(p.cost_price || 0).toLocaleString('ru-RU')} ${cur}</strong> • ${W.sellPriceLbl}: <strong>${Number(p.price || 0).toLocaleString('ru-RU')} ${cur}</strong> • ${W.unitProfLbl}: <strong style="color:var(--success);">+${unitProfit.toLocaleString('ru-RU')} ${cur}</strong>
        </div>` : ''}
        ${colorsDetailHtml}
      </div>
    </div>`;
  }).join('');
}

function toggleWhProductExpand(prodId) {
  state.expandedWhProductId = state.expandedWhProductId === prodId ? null : prodId;
  renderWarehouseProducts();
}

function renderStockMovements() {
  const tbody = document.getElementById('whMovementsBody');
  if (!tbody) return;
  const isOwner = state.adminRole === 'owner';
  const l = state.lang || 'ru';
  const cur = t('currency');
  const M = {
    ru: { empty: 'Пока нет складских операций', unit: 'шт.', restock: '📥 Приход', initial: '🆕 Начальный остаток', offline: '🏪 Офлайн продажа', online: '🌐 Онлайн заказ', ret: '↩️ Коррекция' },
    uz: { empty: 'Hali harakatlar yo‘q', unit: 'ta', restock: '📥 Kirim', initial: '🆕 Boshlang‘ich', offline: '🏪 Oflayn sotuv', online: '🌐 Onlayn zakaz', ret: '↩️ Qaytarish' },
    en: { empty: 'No stock movements yet', unit: 'pcs', restock: '📥 Restock', initial: '🆕 Initial Stock', offline: '🏪 Offline Sale', online: '🌐 Online Order', ret: '↩️ Adjustment' }
  }[l];

  if (!state.stockMovements || !state.stockMovements.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">${M.empty}</td></tr>`;
    return;
  }
  tbody.innerHTML = state.stockMovements.map(m => {
    const dt = new Date(m.created_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    const sign = m.change_qty > 0 ? `+${m.change_qty}` : `${m.change_qty}`;
    const badgeColor = m.change_qty > 0 ? 'var(--success)' : 'var(--danger)';
    const typeLabel = m.movement_type === 'restock' ? M.restock
      : m.movement_type === 'initial' ? M.initial
      : m.movement_type === 'offline_sale' ? M.offline
      : m.movement_type === 'online_sale' ? M.online
      : M.ret;
    const priceInfo = (m.movement_type === 'offline_sale' || m.movement_type === 'online_sale')
      ? `${Number(m.unit_price || 0).toLocaleString('ru-RU')} ${cur}${isOwner ? ` (<span style="color:var(--success);">+${Number(m.profit || 0).toLocaleString('ru-RU')}</span>)` : ''}`
      : '—';
    const pMatch = (state.allProducts || []).find(x => x.id === m.product_id);
    const pTitle = pMatch ? (getLoc(pMatch, 'name') || m.product_name) : (m.product_name || '—');
    return `<tr>
      <td style="white-space:nowrap;color:var(--text-muted);">${dt}</td>
      <td><strong>${escapeHtml(pTitle)}</strong><br><span style="font-size:11px;color:var(--text-secondary);">${escapeHtml(m.color_name || '')} ${m.size ? `• ${escapeHtml(m.size)}` : ''}</span></td>
      <td><span style="font-weight:700;color:${badgeColor};">${sign} ${M.unit}</span> • ${typeLabel}</td>
      <td style="white-space:nowrap;">${priceInfo}</td>
      <td><span class="admin-badge">${escapeHtml(m.admin_name || 'Admin')}</span></td>
    </tr>`;
  }).join('');
}

async function promptWarehouseRestock(variantId, label) {
  syncVariantsFromProductsJson();
  const v = (state.productVariants || []).find(x => x.id === variantId);
  if (!v) return;
  const l = state.lang || 'ru';
  const qtyStr = prompt((l === 'ru' ? '📦 Приход на склад (' : l === 'en' ? '📦 Restock (' : '📦 Omborga kirim (') + label + '):', '5');
  if (qtyStr === null) return;
  const addQty = parseInt(qtyStr, 10);
  if (!addQty || addQty <= 0) return;

  const colObj = (state.productColors || []).find(c => c.id === v.color_id);
  const colName = colObj ? (colObj.name_uz || colObj.name_ru) : '';
  const res = await applyInventoryDeltaToProduct(v.product_id, colName || v.color_id, v.size, addQty, 'restock', null, 'Ombordan tezkor kirim');
  if (!res.ok) { showToast('❌ ' + res.error); return; }

  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('restock', 'products', v.product_id, `📥 Kirim: ${label} (+${addQty} juft)`, { prev_qty: res.prevQty }, { new_qty: res.nextQty });
  }
  await fetchStorefrontData();
  syncVariantsFromProductsJson();
  await loadStockMovements();
  renderWarehouseAll();
  renderAdminProducts();
  renderProducts();
  showToast(l === 'uz' ? `✅ +${addQty} juft omborga qo‘shildi!` : `✅ +${addQty} пар добавлено на склад!`);
}

async function promptOfflineSale(variantId, defaultPrice, label) {
  syncVariantsFromProductsJson();
  const v = (state.productVariants || []).find(x => x.id === variantId);
  if (!v) return;
  const l = state.lang || 'ru';
  const priceStr = prompt((l === 'ru' ? '🏪 Офлайн продажа (' : l === 'en' ? '🏪 Offline sale (' : '🏪 Oflayn sotuv (') + label + '):', String(defaultPrice || 0));
  if (priceStr === null) return;
  const salePrice = Number(String(priceStr).replace(/[^0-9.]/g, '')) || defaultPrice;

  const p = (state.allProducts || []).find(x => x.id === v.product_id);
  const colObj = (state.productColors || []).find(c => c.id === v.color_id);
  const colName = colObj ? (colObj.name_uz || colObj.name_ru) : '';

  const res = await applyInventoryDeltaToProduct(v.product_id, colName || v.color_id, v.size, -1, 'offline_sale', salePrice, 'Do‘kondan oflayn sotuv');
  if (!res.ok) { showToast('❌ ' + res.error); return; }

  try {
    await db.from('orders').insert([{
      product_id: v.product_id,
      product_name: p ? (p.name_ru || p.name_uz) : 'CABANI',
      article: p?.article || '',
      selected_size: colName ? `${v.size} | ${colName}` : String(v.size),
      color_name: colName,
      qty: 1,
      price: salePrice,
      profit: res.totalProfit,
      status: 'sold',
      source: 'offline',
      confirmed_by: state.currentAdminName || 'Admin',
      reviewed_at: new Date().toISOString()
    }]);
  } catch (_) {}

  if (typeof window.logAdminAudit === 'function') {
    await window.logAdminAudit('offline_sale', 'products', v.product_id, `🏪 Oflayn sotuv: ${label} (1 juft) — ${salePrice.toLocaleString('ru-RU')} so‘m`, { prev_qty: res.prevQty }, { new_qty: res.nextQty, price: salePrice, profit: res.totalProfit });
  }

  await fetchStorefrontData();
  syncVariantsFromProductsJson();
  await Promise.all([loadAdminOrders(), loadStockMovements()]);
  renderWarehouseAll();
  renderAdminProducts();
  renderProducts();
  showToast(l === 'uz' ? `✅ Oflayn sotuv yozildi! Ombordan -1 ayrildi, tushum +${salePrice.toLocaleString('ru-RU')} so‘m!` : `✅ Офлайн продажа сохранена! Выручка +${salePrice.toLocaleString('ru-RU')} сум!`);
}

// --- Quick Warehouse Modal (Visual Product & Color Picker) ---
function openQuickWarehouseModal(mode) {
  if (!state.allProducts || state.allProducts.length === 0) {
    showToast('Avval kamida 1 ta mahsulot qo‘shing');
    return;
  }
  const isSale = mode === 'offline_sale';
  const modeInp = document.getElementById('qwhMode');
  const titleEl = document.getElementById('quickWhTitle');
  const priceGrp = document.getElementById('qwhPriceGroup');
  const qtyInp = document.getElementById('qwhQtyInput');
  const noteInp = document.getElementById('qwhNoteInput');
  const searchInp = document.getElementById('qwhProdSearchInp');
  const pSel = document.getElementById('qwhProductSelect');

  if (modeInp) modeInp.value = mode;
  if (titleEl) titleEl.textContent = isSale ? '🏪 Oflayn sotuv (Kelishilgan narx)' : '📥 Omborga tezkor kirim (+)';
  if (priceGrp) priceGrp.style.display = isSale ? 'flex' : 'none';
  if (qtyInp) qtyInp.value = isSale ? '1' : '10';
  if (noteInp) noteInp.value = '';
  if (searchInp) searchInp.value = '';

  if (pSel) {
    pSel.innerHTML = state.allProducts.map(p =>
      `<option value="${p.id}">${escapeHtml(p.name_uz || p.name_ru)} ${p.article ? `(${escapeHtml(p.article)})` : ''}</option>`
    ).join('');
  }
  onQwhProductChange();
  renderQwhProdVisualList('');
  document.getElementById('quickWhModal')?.classList.add('open');
}

function closeQuickWarehouseModal() {
  document.getElementById('quickWhModal')?.classList.remove('open');
}

function renderQwhProdVisualList(query = '') {
  const listDiv = document.getElementById('qwhProdVisualPicker');
  const prodSelect = document.getElementById('qwhProductSelect');
  if (!listDiv || !prodSelect) return;
  const q = String(query || '').trim().toLowerCase();
  const curPid = prodSelect.value;

  const filtered = (state.allProducts || []).filter(p => !q || `${p.name_ru || ''} ${p.name_uz || ''} ${p.name_en || ''} ${p.article || ''}`.toLowerCase().includes(q));
  listDiv.innerHTML = filtered.map(p => {
    const title = getLoc(p, 'name') || p.name_ru || p.name_uz || '—';
    const rawImg = (p.media && p.media[0]?.url) || (p.colors && p.colors[0]?.gallery?.[0]) || '';
    const img = typeof rawImg === 'string' ? rawImg : (rawImg?.url || '');
    const isAct = p.id === curPid;
    return `
      <button type="button" class="qwh-prod-item ${isAct ? 'active' : ''}" onclick="selectQwhVisualProduct('${p.id}')">
        ${img ? `<img src="${escapeHtml(img)}" alt="" />` : `<div style="width:42px;height:42px;border-radius:8px;background:var(--bg-surface-alt);display:flex;align-items:center;justify-content:center;">👟</div>`}
        <div style="min-width:0;flex:1;">
          <div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(title)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);">${p.article ? `Art: ${escapeHtml(p.article)} • ` : ''}<strong style="color:var(--accent-gold);">${formatPrice(p.price)}</strong></div>
        </div>
      </button>`;
  }).join('');
}

function selectQwhVisualProduct(pid) {
  const prodSelect = document.getElementById('qwhProductSelect');
  if (!prodSelect) return;
  prodSelect.value = pid;
  onQwhProductChange();
  renderQwhProdVisualList(document.getElementById('qwhProdSearchInp')?.value || '');
}

function selectQwhVisualColor(colVal) {
  const colSelect = document.getElementById('qwhColorSelect');
  if (!colSelect) return;
  colSelect.value = colVal;
  onQwhColorChange();
  renderQwhColorPillsAndPreview();
}

function onQwhProductChange() {
  const pid = document.getElementById('qwhProductSelect')?.value;
  const p = (state.allProducts || []).find(x => x.id === pid);
  if (!p) return;

  const priceInp = document.getElementById('qwhPriceInput');
  if (priceInp) priceInp.value = Number(p.price || 0);

  syncVariantsFromProductsJson();
  const cSel = document.getElementById('qwhColorSelect');
  const dbCols = (state.productColors || []).filter(c => c.product_id === pid);
  let colorOptions = [];
  if (dbCols.length > 0) {
    colorOptions = dbCols.map(c => ({ val: `id:${c.id}`, label: c.name_uz || c.name_ru || 'Rang' }));
  } else if (Array.isArray(p.colors) && p.colors.length > 0) {
    colorOptions = p.colors.map((c, i) => ({ val: `json:${i}`, label: c.uz || c.ru || c.name || 'Rang' }));
  } else {
    colorOptions = [{ val: 'default', label: 'Asosiy rang' }];
  }

  if (cSel) {
    cSel.innerHTML = colorOptions.map(o => `<option value="${escapeHtml(o.val)}">${escapeHtml(o.label)}</option>`).join('');
  }
  onQwhColorChange();
  renderQwhColorPillsAndPreview();
}

function onQwhColorChange() {
  const pid = document.getElementById('qwhProductSelect')?.value;
  const colVal = document.getElementById('qwhColorSelect')?.value || '';
  const p = (state.allProducts || []).find(x => x.id === pid);
  const sSel = document.getElementById('qwhSizeSelect');
  if (!p || !sSel) return;

  const colorId = colVal.startsWith('id:') ? colVal.slice(3) : null;
  const existingVars = colorId
    ? (state.productVariants || []).filter(v => v.product_id === pid && v.color_id === colorId)
    : [];

  const sizeMap = new Map();
  existingVars.forEach(v => sizeMap.set(String(v.size), Number(v.physical_qty) || 0));

  const baseSizes = existingVars.length > 0
    ? existingVars.map(v => String(v.size))
    : (Array.isArray(p.sizes) && p.sizes.length > 0 ? p.sizes.map(String) : ALL_SIZES.map(String));

  const allSizes = [...new Set([...baseSizes, ...ALL_SIZES.map(String)])].sort((a, b) => Number(a) - Number(b));
  sSel.innerHTML = allSizes.map(sz => {
    const hasRow = sizeMap.has(sz);
    const q = hasRow ? sizeMap.get(sz) : 0;
    return `<option value="${escapeHtml(sz)}">${escapeHtml(sz)} ${hasRow ? `(Qoldiq: ${q} ta)` : '(Yangi)'}</option>`;
  }).join('');
  renderQwhColorPillsAndPreview();
}

function renderQwhColorPillsAndPreview() {
  const pid = document.getElementById('qwhProductSelect')?.value;
  const colSelect = document.getElementById('qwhColorSelect');
  const sizeSelect = document.getElementById('qwhSizeSelect');
  const pillsDiv = document.getElementById('qwhColorVisualPills');
  const prevCard = document.getElementById('qwhVisualPreviewCard');
  const p = (state.allProducts || []).find(x => x.id === pid);
  if (!p || !colSelect) return;

  syncVariantsFromProductsJson();
  const dbCols = (state.productColors || []).filter(c => c.product_id === pid);
  let colorMeta = [];
  if (dbCols.length > 0) {
    colorMeta = dbCols.map(c => ({
      val: `id:${c.id}`,
      label: (state.lang === 'en' ? (c.name_en || c.name_ru) : state.lang === 'ru' ? (c.name_ru || c.name_uz) : (c.name_uz || c.name_ru)) || 'Rang',
      hex: c.hex_code || '#111111',
      img: (Array.isArray(c.gallery) && c.gallery[0]) || ''
    }));
  } else if (Array.isArray(p.colors) && p.colors.length > 0) {
    colorMeta = p.colors.map((c, i) => ({
      val: `json:${i}`,
      label: getColorName(c) || 'Rang',
      hex: c.hex || '#111111',
      img: (Array.isArray(c.gallery) && c.gallery[0]) || ''
    }));
  } else {
    colorMeta = [{ val: 'default', label: state.lang === 'ru' ? 'Основной' : 'Asosiy', hex: '#111111', img: '' }];
  }

  const activeColVal = colSelect.value || colorMeta[0]?.val;
  const activeCol = colorMeta.find(c => c.val === activeColVal) || colorMeta[0];

  if (pillsDiv) {
    pillsDiv.innerHTML = colorMeta.map(c => {
      const cImg = typeof c.img === 'string' ? c.img : (c.img?.url || '');
      return `
        <button type="button" class="qwh-color-pill ${c.val === activeCol?.val ? 'active' : ''}" onclick="selectQwhVisualColor('${escapeHtml(c.val)}')">
          ${cImg ? `<img src="${escapeHtml(cImg)}" alt="" />` : `<span class="color-swatch-inline" style="width:14px;height:14px;background:${escapeHtml(c.hex)};"></span>`}
          <span class="color-swatch-inline" style="width:12px;height:12px;background:${escapeHtml(c.hex)};"></span>
          <span>${escapeHtml(c.label)}</span>
        </button>`;
    }).join('');
  }

  if (prevCard) {
    const rawPrev = activeCol?.img || (p.media && p.media[0]?.url) || '';
    const previewImg = typeof rawPrev === 'string' ? rawPrev : (rawPrev?.url || '');
    const title = getLoc(p, 'name') || p.name_ru || p.name_uz || '—';
    const curSizeTxt = sizeSelect?.selectedOptions?.[0]?.textContent || sizeSelect?.value || '';
    prevCard.innerHTML = `
      ${previewImg ? `<img src="${escapeHtml(previewImg)}" alt="" />` : `<div style="width:66px;height:66px;border-radius:12px;background:var(--bg-surface);display:flex;align-items:center;justify-content:center;font-size:26px;">👟</div>`}
      <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:3px;">
        <div style="font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(title)}</div>
        <div style="font-size:12px;color:var(--text-secondary);display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span class="color-swatch-inline" style="width:13px;height:13px;background:${escapeHtml(activeCol?.hex || '#111')};"></span>
          <strong>${escapeHtml(activeCol?.label || '')}</strong>
          ${curSizeTxt ? `<span>• 📏 <strong>${escapeHtml(curSizeTxt)}</strong></span>` : ''}
        </div>
        <div style="font-size:12.5px;font-weight:700;color:var(--accent-gold);">${formatPrice(p.price)} ${p.article ? `<span style="color:var(--text-muted);font-weight:500;">(Art: ${escapeHtml(p.article)})</span>` : ''}</div>
      </div>`;
  }
}

async function submitQuickWarehouseAction() {
  const mode = document.getElementById('qwhMode')?.value || 'offline_sale';
  const pid = document.getElementById('qwhProductSelect')?.value;
  const sizeStr = document.getElementById('qwhSizeSelect')?.value || '';
  const qty = Math.max(1, parseInt(document.getElementById('qwhQtyInput')?.value, 10) || 1);
  const salePrice = Number(document.getElementById('qwhPriceInput')?.value) || 0;
  const note = (document.getElementById('qwhNoteInput')?.value || '').trim();

  const p = (state.allProducts || []).find(x => x.id === pid);
  if (!p || !sizeStr) { showToast('Mahsulot va razmerni tanlang!'); return; }
  if (mode === 'offline_sale' && salePrice <= 0) { showToast('Kelishilgan sotuv narxini kiriting'); return; }

  const colLabel = document.getElementById('qwhColorSelect')?.selectedOptions?.[0]?.textContent || '';
  const delta = mode === 'offline_sale' ? -qty : qty;
  const btn = document.getElementById('qwhSubmitBtn');
  if (btn) btn.disabled = true;

  try {
    const res = await applyInventoryDeltaToProduct(pid, colLabel, sizeStr, delta, mode, mode === 'offline_sale' ? salePrice : null, note || (mode === 'offline_sale' ? 'Oflayn sotuv' : 'Tezkor kirim'));
    if (!res.ok) { showToast('❌ ' + res.error); return; }

    if (mode === 'offline_sale') {
      await db.from('orders').insert([{
        product_id: pid,
        product_name: p.name_ru || p.name_uz || 'CABANI',
        article: p.article || '',
        selected_size: res.colorName ? `${res.size} | ${res.colorName}` : res.size,
        color_name: res.colorName,
        qty,
        price: salePrice,
        profit: res.totalProfit,
        status: 'sold',
        source: 'offline',
        confirmed_by: state.currentAdminName || 'Admin',
        admin_note: note,
        reviewed_at: new Date().toISOString()
      }]).then(() => {}, () => {});
    }

    if (typeof window.logAdminAudit === 'function') {
      const sumTxt = mode === 'offline_sale'
        ? `🏪 Oflayn sotuv: ${p.name_uz || p.name_ru} (${res.colorName}, ${res.size}) × ${qty} ta — ${(salePrice * qty).toLocaleString('ru-RU')} so‘m`
        : `📥 Tezkor kirim: ${p.name_uz || p.name_ru} (${res.colorName}, ${res.size}) +${qty} ta`;
      await window.logAdminAudit(mode, 'products', pid, sumTxt, { prev_qty: res.prevQty }, { new_qty: res.nextQty, qty, price: salePrice });
    }

    closeQuickWarehouseModal();
    await fetchStorefrontData();
    syncVariantsFromProductsJson();
    await Promise.all([loadAdminOrders(), loadStockMovements()]);
    renderWarehouseAll();
    renderAdminProducts();
    renderProducts();
    showToast(mode === 'offline_sale'
      ? `✅ Oflayn sotuv yozildi! Ombordan -${qty} ayrildi, tushum +${(salePrice * qty).toLocaleString('ru-RU')} so‘m!`
      : `✅ +${qty} ta kirim omborga qo‘shildi!`);
  } finally {
    if (btn) btn.disabled = false;
  }
}

// --- Excel / CSV Export (UTF-8 BOM) ---
function csvCell(val) {
  const s = val === null || val === undefined ? '' : String(val);
  return /[",\n\r;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function todayStamp() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function triggerCsv(filename, headers, rows) {
  const content = '\uFEFF' + [headers.map(csvCell).join(','), ...rows.map(r => r.map(csvCell).join(','))].join('\r\n');
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function exportWarehouseCsv() {
  if (!state.allProducts.length) await fetchStorefrontData();
  syncVariantsFromProductsJson();
  const isOwner = state.adminRole === 'owner';
  const headers = ['Mahsulot', 'Artikul', 'Rang', 'Razmer', 'Qoldiq (soni)', 'Sotilgan (soni)', 'Tannarx (so‘m)', 'Sotuv narxi (so‘m)'];
  const rows = [];

  state.allProducts.forEach(p => {
    const pName = p.name_uz || p.name_ru || p.name_en || '—';
    const cost = isOwner ? (Number(p.cost_price) || 0) : '';
    const sell = Number(p.price) || 0;
    const pVars = (state.productVariants || []).filter(v => v.product_id === p.id);
    if (pVars.length > 0) {
      pVars.forEach(v => {
        const c = (state.productColors || []).find(x => x.id === v.color_id);
        rows.push([pName, p.article || '', c ? (c.name_uz || c.name_ru || '') : '', String(v.size || ''), Number(v.physical_qty) || 0, Number(v.sold_qty) || 0, cost, sell]);
      });
    } else {
      const cNames = (Array.isArray(p.colors) && p.colors.length) ? p.colors.map(c => c.uz || c.ru || c.name || '').join(' / ') : '—';
      (Array.isArray(p.sizes) && p.sizes.length ? p.sizes : ['—']).forEach(sz => {
        rows.push([pName, p.article || '', cNames, String(sz), '', 0, cost, sell]);
      });
    }
  });

  if (!rows.length) {
    showToast('Eksport uchun ma’lumot topilmadi');
    return;
  }
  triggerCsv(`cabani-ombor-${todayStamp()}.csv`, headers, rows);
  showToast('📥 Ombor hisoboti (CSV) yuklab olindi!');
}

async function exportOrdersCsv() {
  if (!state.orders.length) await loadAdminOrders();
  const isOwner = state.adminRole === 'owner';
  const stMap = { new: 'Yangi', contacted: 'Bog‘lanildi', shipping: 'Yo‘lda', sold: 'Sotildi', cancelled: 'Bekor qilindi' };
  const headers = ['Sana', 'Mahsulot', 'Artikul', 'Rang / Razmer', 'Miqdor', 'Narx (so‘m)', 'Jami (so‘m)', 'Foyda (so‘m)', 'Manba', 'Holat', 'Tasdiqlagan admin'];
  const rows = state.orders.map(o => {
    const dt = o.created_at ? new Date(o.created_at).toLocaleString('ru-RU', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
    const qty = Math.max(1, Number(o.qty) || 1);
    const price = Number(o.price) || 0;
    return [
      dt, o.product_name || '—', o.article || '', o.selected_size || o.color_name || '—',
      qty, price, price * qty, isOwner ? (Number(o.profit) || 0) : '',
      o.source === 'offline' ? 'Oflayn' : 'Onlayn',
      stMap[o.status] || o.status || '', o.confirmed_by || ''
    ];
  });
  if (!rows.length) {
    showToast('Buyurtmalar ro‘yxati bo‘sh');
    return;
  }
  triggerCsv(`cabani-buyurtmalar-${todayStamp()}.csv`, headers, rows);
  showToast('📥 Buyurtmalar hisoboti (CSV) yuklab olindi!');
}

Object.assign(window, {
  autoTranslateCategory, renderAdminCategories, moveCategory, editCategory, resetCategoryForm, saveCategory, deleteCategory,
  autoTranslateBanner, getCurrentBannerUrl, pickBannerColor, handleBannerImageSelected, removeBannerImage,
  updateBannerLivePreview, renderAdminBanners, editBanner, resetBannerForm, saveBanner,
  toggleBannerActive, deleteBanner, toggleBannerAutoplay, scanAndHealBrokenBanners,
  getOrderChatNoticeTemplates, applyInventoryDeltaToProduct,
  loadAdminOrders, renderAdminOrders, handleAdminOrderDecision, quickConfirmOrder, updateOrderStatus, deleteOrder,
  toggleWhExpand, setWhPeriod, toggleWhRulesBox, saveWhOwnerRules,
  refreshWarehouseData, loadStockMovements, injectWarehouseToolbarUI,
  renderWarehouseAll, renderWarehouseProducts, toggleWhProductExpand, renderStockMovements,
  promptWarehouseRestock, promptOfflineSale, openQuickWarehouseModal, closeQuickWarehouseModal,
  renderQwhProdVisualList, selectQwhVisualProduct, selectQwhVisualColor,
  onQwhProductChange, onQwhColorChange, renderQwhColorPillsAndPreview, submitQuickWarehouseAction,
  exportWarehouseCsv, exportOrdersCsv
});

// ============================================================================
// CABANI SHOES — 4_admin_panel.js (3A-QISM: Chat + Persistent Clear Fix,
// Purchase Offers, Comments Moderation & Owner Control Center + Order Revert)
// 2-QISM DAN KEYIN ulanadi.
// ============================================================================

// ================= 12. ADMIN CHAT, PERSISTENT CLEAR FIX & PURCHASE OFFERS =================
function getAdminClearedChatsMap() {
  try {
    return JSON.parse(localStorage.getItem('cabani_admin_cleared_chats') || '{}');
  } catch (_) {
    return {};
  }
}

function saveAdminClearedChatsMap(map) {
  try {
    localStorage.setItem('cabani_admin_cleared_chats', JSON.stringify(map));
  } catch (_) {}
}

function getClearedEntryMs(entry) {
  if (!entry) return 0;
  if (typeof entry === 'string') return new Date(entry).getTime() || 0;
  if (typeof entry === 'number') return entry;
  return Number(entry.clearedAtMs) || 0;
}

function isThreadHiddenForAdmin(th, clearedMap) {
  const entry = clearedMap[th.device_id];
  if (!entry) return false;
  if (Number(th.unread_by_admin) > 0) return false;

  const clearedMs = getClearedEntryMs(entry);
  const updatedMs = th.updated_at ? new Date(th.updated_at).getTime() : 0;
  const savedLastMsg = typeof entry === 'object' ? (entry.lastMsg || '') : null;

  if (updatedMs <= clearedMs) return true;
  if (savedLastMsg !== null && String(th.last_message || '') === savedLastMsg) return true;
  return false;
}

function startAdminChatPolling() {
  registerV31Interval('adminChatPoll', () => {
    if (document.getElementById('adm-tab-chat')?.classList.contains('active')) {
      loadAdminChatThreads(true);
      if (state.adminActiveThreadId) loadAdminChatMessages(state.adminActiveThreadId);
    }
  }, 4500);
}

function stopAdminChatPolling() {
  if (ActiveTimers.adminChatPoll) {
    clearInterval(ActiveTimers.adminChatPoll);
    delete ActiveTimers.adminChatPoll;
  }
}

async function loadAdminChatThreads(silent = false) {
  const { data } = await db.from('chat_threads').select('*').order('updated_at', { ascending: false }).limit(80);
  const rawThreads = data || [];
  const clearedMap = getAdminClearedChatsMap();

  state.adminChatThreads = rawThreads.filter(th => !isThreadHiddenForAdmin(th, clearedMap));

  const totalUnread = state.adminChatThreads.reduce((s, x) => s + (Number(x.unread_by_admin) || 0), 0);
  const badge = document.getElementById('adminChatUnreadBadge');
  if (badge) {
    badge.textContent = totalUnread;
    badge.style.display = totalUnread > 0 ? 'inline-block' : 'none';
  }

  const listEl = document.getElementById('admChatThreadsList');
  if (!listEl) return;

  if (!state.adminChatThreads.length) {
    const noChatTxt = state.lang === 'uz' ? 'Hali faol chatlar yo‘q' : state.lang === 'en' ? 'No active chats yet' : 'Пока нет активных чатов';
    listEl.innerHTML = `<p class="form-hint" style="padding:12px;">${noChatTxt}</p>`;
    return;
  }

  const defName = state.lang === 'ru' ? 'Клиент' : state.lang === 'en' ? 'Customer' : 'Mijoz';
  const delTitle = state.lang === 'uz' ? 'Shu chatni o‘zimdan o‘chirish' : state.lang === 'en' ? 'Clear this chat for me' : 'Удалить этот чат у себя';

  listEl.innerHTML = state.adminChatThreads.map(th => {
    const active = state.adminActiveThreadId === th.device_id;
    const dt = th.updated_at ? new Date(th.updated_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) : '';
    const safeName = escapeHtml(th.customer_name || defName).replace(/'/g, "\\'");
    return `
      <div class="adm-thread-item ${active ? 'active' : ''}" onclick="openAdminChatThread('${escapeHtml(th.device_id)}')">
        <div style="min-width:0;flex:1;">
          <div style="font-size:13px;font-weight:700;">👤 ${escapeHtml(th.customer_name || defName)} <span style="font-size:10.5px;color:var(--text-muted);">(${(th.customer_lang || 'ru').toUpperCase()})</span></div>
          <div style="font-size:11.5px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(th.last_message || '—')}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
          ${th.unread_by_admin > 0 ? `<span style="background:var(--danger);color:#fff;padding:1px 6px;border-radius:99px;font-size:11px;font-weight:700;">${th.unread_by_admin}</span>` : ''}
          <span style="font-size:11px;color:var(--text-muted);">${dt}</span>
          <button type="button" class="btn-mini danger" style="padding:5px 9px;font-size:13px;border-radius:9px;" title="${delTitle}" onclick="event.stopPropagation();clearSingleChatForAdmin('${escapeHtml(th.device_id)}', '${safeName}')">🗑</button>
        </div>
      </div>`;
  }).join('');

  if (!silent && !state.adminActiveThreadId && state.adminChatThreads.length > 0) {
    openAdminChatThread(state.adminChatThreads[0].device_id);
  }
}

async function loadAdminChatMessages(deviceId) {
  if (!deviceId) return;
  const { data } = await db.from('chat_messages').select('*').eq('device_id', deviceId).order('created_at', { ascending: true });
  const clearedMap = getAdminClearedChatsMap();
  const cutMs = getClearedEntryMs(clearedMap[deviceId]);
  state.adminActiveChatMsgs = (data || []).filter(m => !cutMs || new Date(m.created_at).getTime() > cutMs);
  await renderCustomerChatMessages(document.getElementById('admChatMessagesBox'), state.adminActiveChatMsgs, 'admin');
}

async function openAdminChatThread(deviceId) {
  state.adminActiveThreadId = deviceId;
  const th = (state.adminChatThreads || []).find(x => x.device_id === deviceId);
  const hdr = document.getElementById('admChatActiveHeader');

  if (hdr && th) {
    const cleanPh = String(th.customer_phone || '').replace(/\D/g, '');
    const custOrders = (state.orders || []).filter(o =>
      o.device_id === deviceId ||
      (cleanPh.length >= 9 && String(o.customer_phone || '').replace(/\D/g, '') === cleanPh)
    );
    const latestAddr = th.customer_address || (custOrders.find(o => o.customer_address)?.customer_address) || '';
    const l = state.lang || 'ru';
    const ordLbl = l === 'uz' ? 'Buyurtmalari' : l === 'en' ? 'Orders' : 'Заказов';

    hdr.innerHTML = `
      <div class="adm-chat-profile-bar">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
          <span>👤 <strong>${escapeHtml(th.customer_name || 'Mijoz')}</strong> ${th.customer_phone ? `• 📞 <a href="tel:${escapeHtml(th.customer_phone)}">${escapeHtml(th.customer_phone)}</a>` : ''}</span>
          <span class="admin-badge">🌐 ${(th.customer_lang || 'ru').toUpperCase()} • 🛍 ${ordLbl}: ${custOrders.length}</span>
        </div>
        ${latestAddr ? `<div style="color:var(--text-primary);">📍 <strong>${escapeHtml(latestAddr)}</strong></div>` : ''}
      </div>`;
  }

  await db.from('chat_threads').update({ unread_by_admin: 0 }).eq('device_id', deviceId).then(() => {}, () => {});
  await loadAdminChatMessages(deviceId);
  await loadAdminChatThreads(true);
  startAdminChatPolling();
}

async function sendAdminChatReply() {
  if (!state.adminActiveThreadId) return;
  const inp = document.getElementById('admChatReplyInput');
  const txt = (inp?.value || '').trim();
  if (!txt) return;
  inp.value = '';

  await pushAutomatedChatNotice(state.adminActiveThreadId, 'admin', state.currentAdminName || 'Admin', txt, null);
  await loadAdminChatMessages(state.adminActiveThreadId);
  await loadAdminChatThreads(true);
}

async function clearSingleChatForAdmin(deviceId, custName) {
  if (!deviceId) return;
  const l = state.lang || 'ru';
  const msg = l === 'uz'
    ? `«${custName || 'Mijoz'}» chatini admin ro‘yxatidan o‘chirasizmi? (Mijozda saqlanib qoladi)`
    : `Удалить чат с «${custName || 'Клиент'}» у себя из списка?`;
  if (!confirm(msg)) return;

  const th = (state.adminChatThreads || []).find(x => x.device_id === deviceId);
  await db.from('chat_threads').update({ unread_by_admin: 0 }).eq('device_id', deviceId).then(() => {}, () => {});
  const { data: freshTh } = await db.from('chat_threads').select('updated_at, last_message').eq('device_id', deviceId).maybeSingle();

  const serverMs = freshTh?.updated_at ? new Date(freshTh.updated_at).getTime() : (th?.updated_at ? new Date(th.updated_at).getTime() : 0);
  const map = getAdminClearedChatsMap();
  map[deviceId] = {
    clearedAtMs: Math.max(Date.now(), serverMs) + 5000,
    lastMsg: String(freshTh?.last_message ?? th?.last_message ?? '')
  };
  saveAdminClearedChatsMap(map);

  if (state.adminActiveThreadId === deviceId) {
    state.adminActiveThreadId = null;
    const box = document.getElementById('admChatMessagesBox');
    if (box) box.innerHTML = '';
    const hdr = document.getElementById('admChatActiveHeader');
    if (hdr) hdr.innerHTML = '—';
  }
  await loadAdminChatThreads(false);
  showToast(l === 'uz' ? '🗑 Chat tozalandi!' : '🗑 Чат очищен!');
}

async function clearAllChatsForAdmin() {
  if (!state.adminChatThreads || !state.adminChatThreads.length) return;
  const l = state.lang || 'ru';
  if (!confirm(l === 'uz' ? 'Barcha chatlarni admin panelidan tozalaysizmi?' : 'Очистить все чаты у себя?')) return;

  const ids = state.adminChatThreads.map(th => th.device_id).filter(Boolean);
  await db.from('chat_threads').update({ unread_by_admin: 0 }).in('device_id', ids).then(() => {}, () => {});
  const { data: freshRows } = await db.from('chat_threads').select('device_id, updated_at, last_message').in('device_id', ids);
  const freshMap = {};
  (freshRows || []).forEach(r => { freshMap[r.device_id] = r; });

  const map = getAdminClearedChatsMap();
  const nowMs = Date.now();
  state.adminChatThreads.forEach(th => {
    const f = freshMap[th.device_id];
    const serverMs = f?.updated_at ? new Date(f.updated_at).getTime() : (th.updated_at ? new Date(th.updated_at).getTime() : 0);
    map[th.device_id] = {
      clearedAtMs: Math.max(nowMs, serverMs) + 5000,
      lastMsg: String(f?.last_message ?? th.last_message ?? '')
    };
  });
  saveAdminClearedChatsMap(map);

  state.adminActiveThreadId = null;
  const box = document.getElementById('admChatMessagesBox');
  if (box) box.innerHTML = '';
  const hdr = document.getElementById('admChatActiveHeader');
  if (hdr) hdr.innerHTML = '—';
  await loadAdminChatThreads(true);
  showToast(l === 'uz' ? '🧹 Barcha chatlar tozalandi!' : '🧹 Все чаты очищены!');
}

function sendAdminPurchaseOffer() {
  if (!state.adminActiveThreadId) {
    showToast(state.lang === 'uz' ? 'Avval mijoz chatini tanlang!' : 'Сначала выберите чат клиента!');
    return;
  }
  if (!state.allProducts || !state.allProducts.length) {
    showToast('Katalogda mahsulot yo‘q');
    return;
  }

  const prodSel = document.getElementById('admOfferProdSel');
  if (prodSel) {
    prodSel.innerHTML = state.allProducts.map(p =>
      `<option value="${p.id}">${escapeHtml(getLoc(p, 'name') || p.name_ru)} ${p.article ? `(${escapeHtml(p.article)})` : ''}</option>`
    ).join('');
  }

  const lastCardMsg = [...(state.adminActiveChatMsgs || [])].reverse().find(m => m.product_card && (m.product_card.productId || m.product_card.id));
  if (lastCardMsg && prodSel) {
    const pid = lastCardMsg.product_card.productId || lastCardMsg.product_card.id;
    if (state.allProducts.some(x => x.id === pid)) prodSel.value = pid;
  }

  const qtyInp = document.getElementById('admOfferQtyInp');
  if (qtyInp) qtyInp.value = '1';

  const txtInp = document.getElementById('admOfferTextInp');
  const l = state.lang || 'ru';
  if (txtInp) {
    txtInp.value = l === 'uz'
      ? 'Ushbu model sizga mos! Xaridni tasdiqlaysizmi?'
      : l === 'en'
      ? 'This model is available for you! Would you like to order?'
      : 'Эта модель в наличии! Оформим заказ?';
  }

  onAdmOfferProdChange();
  document.getElementById('admOfferPickerModal')?.classList.add('open');
}

function closeAdminOfferModal() {
  document.getElementById('admOfferPickerModal')?.classList.remove('open');
}

function onAdmOfferProdChange() {
  const pid = document.getElementById('admOfferProdSel')?.value;
  const p = (state.allProducts || []).find(x => x.id === pid);
  if (!p) return;

  const priceInp = document.getElementById('admOfferPriceInp');
  if (priceInp) priceInp.value = Number(p.price) || 0;

  syncVariantsFromProductsJson();
  const cols = getProductColorsFor(p);
  const colSel = document.getElementById('admOfferColSel');
  if (colSel) {
    if (cols.length > 0) {
      colSel.innerHTML = cols.map(c => `<option value="${escapeHtml(c.id || '')}">${escapeHtml(getColorName(c) || c.ru || 'Rang')}</option>`).join('');
    } else {
      colSel.innerHTML = `<option value="">—</option>`;
    }
  }
  onAdmOfferColChange();
}

function onAdmOfferColChange() {
  const pid = document.getElementById('admOfferProdSel')?.value;
  const colId = document.getElementById('admOfferColSel')?.value || '';
  const p = (state.allProducts || []).find(x => x.id === pid);
  const sizeSel = document.getElementById('admOfferSizeSel');
  if (!p || !sizeSel) return;

  const vars = getVariantsFor(pid, colId || null);
  const sizes = vars.length > 0
    ? vars.map(v => String(v.size))
    : (Array.isArray(p.sizes) && p.sizes.length ? p.sizes.map(String) : ALL_SIZES.map(String));

  const uniqueSizes = [...new Set(sizes)].sort((a, b) => Number(a) - Number(b));
  sizeSel.innerHTML = uniqueSizes.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
}

async function confirmSendAdminOffer() {
  const tid = state.adminActiveThreadId;
  const pid = document.getElementById('admOfferProdSel')?.value;
  const p = (state.allProducts || []).find(x => x.id === pid);
  if (!tid || !p) return;

  const colId = document.getElementById('admOfferColSel')?.value || null;
  const colSel = document.getElementById('admOfferColSel');
  const colName = colSel?.selectedOptions?.[0]?.textContent || '';
  const sizeVal = document.getElementById('admOfferSizeSel')?.value || '41';
  const qtyVal = Math.max(1, parseInt(document.getElementById('admOfferQtyInp')?.value, 10) || 1);
  const priceVal = Number(document.getElementById('admOfferPriceInp')?.value) || Number(p.price) || 0;
  const offerText = (document.getElementById('admOfferTextInp')?.value || '').trim();

  const photoUrl = getExactColorPhotoUrl(p, colId, colName);
  const offerCard = {
    type: 'purchase_offer',
    status: 'pending',
    id: p.id,
    productId: p.id,
    title: p.name_ru || p.name_uz || 'CABANI',
    title_uz: p.name_uz || p.name_ru || 'CABANI',
    article: p.article || '',
    colorId: colId,
    color: colName === '—' ? '' : colName,
    size: String(sizeVal),
    qty: qtyVal,
    price: priceVal,
    photo: photoUrl
  };

  await pushAutomatedChatNotice(
    tid,
    'admin',
    state.currentAdminName || 'Admin',
    offerText || '🛍 Предложение к покупке',
    offerCard
  );

  closeAdminOfferModal();
  await loadAdminChatMessages(tid);
  await loadAdminChatThreads(true);
  showToast(state.lang === 'uz' ? '✅ Xarid taklifi mijozga yuborildi!' : '✅ Предложение отправлено клиенту!');
}

// ================= 13. COMMENTS MODERATION =================
function renderAdminCommentsControls() {
  const glob = document.getElementById('admGlobalCommentsToggle');
  if (glob) glob.checked = state.settings.comments_enabled !== false;
  const catMount = document.getElementById('admCatCommentsList');
  if (!catMount) return;
  catMount.innerHTML = (state.categories || []).map(c => {
    const on = c.comments_enabled !== false;
    return `<button type="button" class="btn-mini ${on ? 'success' : 'danger'}" onclick="toggleCategoryComments('${c.id}', ${!on})">${on ? '💬' : '🚫'} ${escapeHtml(getLoc(c, 'name'))}</button>`;
  }).join('');
}

async function toggleGlobalComments(enabled) {
  if (state.adminRole !== 'owner') {
    const el = document.getElementById('admGlobalCommentsToggle');
    if (el) el.checked = !enabled;
    await submitPendingApproval('toggle_global_comments', 'site_settings', null, `💬 Sayt bo‘yicha izohlarni ${enabled ? 'yoqish' : 'o‘chirish'}`, { comments_enabled: enabled });
    return;
  }
  await db.from('site_settings').upsert([{ id: 1, comments_enabled: enabled }]);
  state.settings.comments_enabled = enabled;
  await logAdminAudit('toggle_global_comments', 'site_settings', '1', `💬 Sayt izohlari ${enabled ? 'yoqildi' : 'o‘chirildi'}`, { comments_enabled: !enabled }, { comments_enabled: enabled });
  showToast(t('savedSuccess'));
}

async function toggleCategoryComments(catId, enabled) {
  const c = (state.categories || []).find(x => x.id === catId);
  if (state.adminRole !== 'owner') {
    await submitPendingApproval('toggle_category_comments', 'categories', catId, `💬 "${c?.name_uz || ''}" kategoriyasida izohlarni ${enabled ? 'yoqish' : 'o‘chirish'}`, { id: catId, comments_enabled: enabled });
    return;
  }
  await db.from('categories').update({ comments_enabled: enabled }).eq('id', catId);
  await logAdminAudit('toggle_category_comments', 'categories', catId, `💬 "${c?.name_uz || ''}" izohlari ${enabled ? 'yoqildi' : 'o‘chirildi'}`, { comments_enabled: !enabled }, { comments_enabled: enabled });
  await fetchStorefrontData();
  renderAdminCommentsControls();
  showToast(t('savedSuccess'));
}

async function loadAdminComments() {
  renderAdminCommentsControls();
  const { data } = await db.from('product_comments').select('*').order('created_at', { ascending: false }).limit(100);
  state.adminComments = data || [];
  renderAdminComments();
}

function renderAdminComments() {
  const mount = document.getElementById('adminCommentsList');
  if (!mount) return;
  const q = (document.getElementById('admCmtSearch')?.value || '').trim().toLowerCase();
  const list = (state.adminComments || []).filter(c => !q || `${c.author_name} ${c.product_name || ''} ${c.comment_text}`.toLowerCase().includes(q));
  if (list.length === 0) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:18px;">Пока нет отзывов / Hali izohlar yo‘q</p>`;
    return;
  }
  mount.innerHTML = list.map(c => {
    const dt = new Date(c.created_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    return `<div class="admin-item-row">
      ${c.image_url ? `<div class="admin-item-thumb"><a href="${escapeHtml(c.image_url)}" target="_blank"><img src="${escapeHtml(c.image_url)}" alt="" /></a></div>` : ''}
      <div class="admin-item-info">
        <div class="admin-item-title">${escapeHtml(c.author_name)} <span style="color:var(--accent-gold);font-size:11.5px;">• ${escapeHtml(c.product_name || '')}</span></div>
        <div class="admin-item-sub" id="adm-cmt-txt-${c.id}">${escapeHtml(c.comment_text)}</div>
        <div style="font-size:11px;color:var(--text-muted);">${dt}</div>
      </div>
      <div class="admin-item-actions">
        <button type="button" class="btn-mini" onclick="editCommentItem('${c.id}', true)">✏️</button>
        <button type="button" class="btn-mini danger" onclick="deleteCommentItem('${c.id}', '${escapeHtml(c.image_url || '')}', true)">🗑</button>
      </div>
    </div>`;
  }).join('');
}

// ================= 14. OWNER CONTROL CENTER ("NAZORAT"), AUDIT & 1-CLICK UNDO =================
async function logAdminAudit(actionType, targetTable, targetId, summary, beforeData = null, afterData = null) {
  try {
    const rpcRes = await db.rpc('log_admin_action', {
      p_admin_id: state.adminUser?.id ? String(state.adminUser.id) : '',
      p_admin_name: state.currentAdminName || 'Admin',
      p_admin_role: state.adminRole || 'manager',
      p_action_type: actionType,
      p_target_table: targetTable || '',
      p_target_id: targetId ? String(targetId) : '',
      p_summary: summary || actionType,
      p_before: beforeData,
      p_after: afterData
    });
    if (rpcRes.error) {
      await db.from('admin_audit_logs').insert([{
        admin_id: state.adminUser?.id || null,
        admin_name: state.currentAdminName || 'Admin',
        admin_role: state.adminRole || 'manager',
        action_type: actionType,
        target_table: targetTable,
        target_id: targetId ? String(targetId) : null,
        summary,
        before_data: beforeData,
        after_data: afterData
      }]).then(() => {}, () => {});
    }
  } catch (e) {
    console.warn('Audit log err:', e);
  }
}

function getHiddenAuditIds() {
  try { return new Set(JSON.parse(localStorage.getItem('cabani_hidden_audit_ids') || '[]')); }
  catch (_) { return new Set(); }
}

function saveHiddenAuditIds(setObj) {
  localStorage.setItem('cabani_hidden_audit_ids', JSON.stringify([...setObj]));
}

async function loadControlCenter() {
  if (state.adminRole !== 'owner') return;
  let logs = [];
  try {
    const rpcRes = await db.rpc('owner_list_audit_logs');
    if (!rpcRes.error && Array.isArray(rpcRes.data)) logs = rpcRes.data;
    else {
      const tblRes = await db.from('admin_audit_logs').select('*').order('created_at', { ascending: false }).limit(150);
      if (Array.isArray(tblRes.data)) logs = tblRes.data;
    }
  } catch (_) {}

  const hidden = getHiddenAuditIds();
  state.auditLogs = logs.filter(l => !hidden.has(String(l.id)));

  await Promise.all([loadAdminOrders(), loadStockMovements()]);
  const dayAgo = Date.now() - 86400000;
  const recentCnt = state.auditLogs.filter(l => new Date(l.created_at).getTime() > dayAgo && !l.is_reverted).length;
  const badge = document.getElementById('controlNotifBadge');
  if (badge) {
    badge.textContent = recentCnt;
    badge.style.display = recentCnt > 0 ? 'inline-block' : 'none';
  }

  const fSel = document.getElementById('ctrlFilterAdmin');
  if (fSel) {
    const cur = fSel.value;
    const names = [...new Set(state.auditLogs.map(l => l.admin_name).filter(Boolean))];
    const allLbl = state.lang === 'ru' ? 'Все админы' : state.lang === 'en' ? 'All admins' : 'Barcha adminlar';
    fSel.innerHTML = `<option value="">${allLbl}</option>` + names.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
    fSel.value = cur;
  }
  renderControlScorecards();
  renderControlAuditLogs();
}

function renderControlScorecards() {
  const mount = document.getElementById('ctrlAdminScorecards');
  if (!mount) return;
  const map = {};
  const ensure = (name) => {
    const k = name || 'Admin';
    if (!map[k]) map[k] = { onlineQty: 0, onlineRev: 0, offlineQty: 0, offlineRev: 0, profit: 0, prodsAdded: 0, restocks: 0 };
    return map[k];
  };

  (state.orders || []).filter(o => o.status === 'sold').forEach(o => {
    const st = ensure(o.confirmed_by);
    const q = Math.max(1, Number(o.qty || 1));
    const rev = Number(o.price || 0) * q;
    if (o.source === 'offline') { st.offlineQty += q; st.offlineRev += rev; }
    else { st.onlineQty += q; st.onlineRev += rev; }
    st.profit += Number(o.profit || 0);
  });

  (state.auditLogs || []).filter(l => !l.is_reverted).forEach(l => {
    const st = ensure(l.admin_name);
    if (l.action_type === 'create_product') st.prodsAdded += 1;
    if (l.action_type === 'restock') st.restocks += 1;
  });

  const entries = Object.entries(map);
  if (entries.length === 0) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:12px;">Hali admin faoliyati qayd etilmagan</p>`;
    return;
  }

  mount.innerHTML = entries.map(([name, st]) => `
    <div class="admin-item-row" style="justify-content:space-between;">
      <div class="admin-item-info">
        <div class="admin-item-title">👤 ${escapeHtml(name)}</div>
        <div class="admin-item-sub">
          🌐 Onlayn: <strong>${st.onlineQty} ta</strong> (${st.onlineRev.toLocaleString('ru-RU')} so‘m) •
          🏪 Oflayn: <strong>${st.offlineQty} ta</strong> (${st.offlineRev.toLocaleString('ru-RU')} so‘m)
        </div>
        <div class="admin-item-sub">
          👟 Qo‘shgan tovari: <strong>${st.prodsAdded} ta</strong> •
          📥 Kirimlari: <strong>${st.restocks} marta</strong> •
          📈 Sof foyda: <strong style="color:var(--success);">+${st.profit.toLocaleString('ru-RU')} so‘m</strong>
        </div>
      </div>
    </div>`).join('');
}

function getFilteredAuditLogs() {
  const fAdmin = document.getElementById('ctrlFilterAdmin')?.value || '';
  const fType = document.getElementById('ctrlFilterType')?.value || '';
  return (state.auditLogs || []).filter(l => {
    if (fAdmin && l.admin_name !== fAdmin) return false;
    if (fType === 'product' && !['create_product', 'update_product', 'delete_product'].includes(l.action_type)) return false;
    if (fType === 'stock' && !['offline_sale', 'restock', 'order_status', 'order_decision'].includes(l.action_type)) return false;
    if (fType === 'other' && ['create_product', 'update_product', 'delete_product', 'offline_sale', 'restock', 'order_status', 'order_decision'].includes(l.action_type)) return false;
    return true;
  });
}

function renderControlAuditLogs() {
  const mount = document.getElementById('ctrlAuditLogsList');
  if (!mount) return;
  const list = getFilteredAuditLogs();

  if (list.length === 0) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:16px;">Tarix bo‘sh</p>`;
    return;
  }

  const revertableTypes = [
    'create_product', 'update_product', 'delete_product',
    'offline_sale', 'restock', 'order_status', 'order_decision',
    'update_category', 'delete_category', 'update_banner', 'delete_banner', 'bulk_discount'
  ];

  mount.innerHTML = list.map(l => {
    const dt = new Date(l.created_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    const canRevert = !l.is_reverted && revertableTypes.includes(l.action_type);
    return `
      <div class="admin-item-row" style="opacity:${l.is_reverted ? '0.55' : '1'};">
        <div class="admin-item-info">
          <div class="admin-item-title">${escapeHtml(l.summary || l.action_type)} ${l.is_reverted ? '<span class="admin-badge" style="background:var(--danger-soft);color:var(--danger);">↩️ Qaytarilgan</span>' : ''}</div>
          <div class="admin-item-sub">👤 <strong>${escapeHtml(l.admin_name || 'Admin')}</strong> (${l.admin_role === 'owner' ? 'Bosh admin' : 'Admin'}) • 🕒 ${dt}</div>
        </div>
        <div class="admin-item-actions">
          ${canRevert ? `<button type="button" class="btn-mini danger" onclick="revertAuditAction('${l.id}')">↩️ Asl holiga qaytarish</button>` : ''}
          <button type="button" class="btn-mini" onclick="deleteSingleAuditLog('${l.id}')" title="O'chirish">🗑</button>
        </div>
      </div>`;
  }).join('');
}

async function deleteSingleAuditLog(logId) {
  if (state.adminRole !== 'owner' || !logId) return;
  if (!confirm('Ushbu yozuvni nazorat tarixidan o‘chirasizmi?')) return;
  const hidden = getHiddenAuditIds();
  hidden.add(String(logId));
  saveHiddenAuditIds(hidden);
  await db.from('admin_audit_logs').delete().eq('id', logId).then(() => {}, () => {});
  state.auditLogs = (state.auditLogs || []).filter(l => String(l.id) !== String(logId));
  renderControlAuditLogs();
  showToast(t('deletedSuccess'));
}

async function clearControlAuditLogs(filteredOnly = false) {
  if (state.adminRole !== 'owner') return;
  const targets = filteredOnly ? getFilteredAuditLogs() : [...(state.auditLogs || [])];
  if (!targets.length) return;
  const msg = filteredOnly
    ? `Filtrdagi ${targets.length} ta yozuvni tozalaysizmi?`
    : `Barcha (${targets.length} ta) nazorat tarixini tozalaysizmi?`;
  if (!confirm(msg)) return;

  const hidden = getHiddenAuditIds();
  const ids = targets.map(x => x.id);
  ids.forEach(id => hidden.add(String(id)));
  saveHiddenAuditIds(hidden);

  await db.from('admin_audit_logs').delete().in('id', ids).then(() => {}, () => {});
  const idSet = new Set(ids.map(String));
  state.auditLogs = (state.auditLogs || []).filter(l => !idSet.has(String(l.id)));
  renderControlAuditLogs();
  showToast('🧹 Tarix tozalandi!');
}

async function revertAuditAction(logId) {
  if (state.adminRole !== 'owner') return;
  const log = (state.auditLogs || []).find(x => String(x.id) === String(logId));

  if (log && (log.action_type === 'order_decision' || log.action_type === 'order_status') && log.target_id) {
    if (!confirm('Ushbu buyurtma qarorini 1 klikda asl holiga qaytarmoqchimisiz? (Sotilgan bo‘lsa omborga qaytariladi)')) return;
    showToast('⏳ Buyurtma va ombor qoldig‘i asl holiga qaytarilmoqda...');

    const ord = (state.orders || []).find(o => String(o.id) === String(log.target_id));
    const prevStatus = log.before_data?.prev_status || 'new';
    const prevPrice = Number(log.before_data?.prev_price) || Number(ord?.price) || 0;
    const wasSoldNow = (ord && ord.status === 'sold') || (log.after_data?.status === 'sold');

    if (wasSoldNow && prevStatus !== 'sold' && ord && typeof applyInventoryDeltaToProduct === 'function') {
      const qty = Math.max(1, Number(ord.qty) || 1);
      await applyInventoryDeltaToProduct(
        ord.product_id,
        ord.color_name || ord.color_id,
        ord.selected_size,
        qty,
        'order_cancel_return',
        prevPrice,
        'Nazoratdan buyurtma qaytarildi'
      );
    }

    await db.from('orders').update({ status: prevStatus, price: prevPrice, profit: 0 }).eq('id', log.target_id).then(() => {}, () => {});
    await db.from('admin_audit_logs').update({ is_reverted: true }).eq('id', logId).then(() => {}, () => {});

    if (ord && ord.device_id && typeof pushAutomatedChatNotice === 'function') {
      try {
        const { data: th } = await db.from('chat_threads').select('customer_lang').eq('device_id', ord.device_id).maybeSingle();
        const T = getOrderChatNoticeTemplates(th?.customer_lang || 'ru');
        await pushAutomatedChatNotice(
          ord.device_id,
          'admin',
          state.currentAdminName || 'CABANI SHOES',
          T.reverted(ord.product_name || 'CABANI', ord.selected_size || ''),
          null
        );
      } catch (_) {}
    }

    await fetchStorefrontData();
    syncVariantsFromProductsJson();
    await Promise.all([loadAdminOrders(), loadStockMovements(), loadControlCenter()]);
    renderAllAdminViews();
    renderWarehouseAll();
    showToast('✅ Buyurtma va ombor qoldig‘i asl holiga qaytarildi!');
    return;
  }

  if (log && log.action_type === 'bulk_discount') {
    if (!confirm('Ommaviy chegirma narxlarini 1 klikda asl holiga qaytarmoqchimisiz?')) return;
    let items = log.before_data && log.before_data.items;
    if (!Array.isArray(items)) {
      const { data: row } = await db.from('admin_audit_logs').select('before_data').eq('id', logId).maybeSingle();
      items = row && row.before_data && row.before_data.items;
    }
    if (!Array.isArray(items) || !items.length) {
      showToast('❌ Oldingi narxlar saqlanmagan (eski yozuv)');
      return;
    }
    showToast('⏳ Narxlar qaytarilmoqda...');
    let failed = 0;
    for (const it of items) {
      const { error: e1 } = await db.from('products').update({
        price: it.price,
        old_price: it.old_price,
        discount_percent: it.discount_percent,
        is_marketing_discount: it.is_marketing_discount
      }).eq('id', it.id);
      if (e1) failed++;
    }
    await db.from('admin_audit_logs').update({ is_reverted: true }).eq('id', logId);
    await fetchStorefrontData();
    await loadControlCenter();
    renderAllAdminViews();
    showToast(failed ? `⚠️ ${failed} ta mahsulot tiklanmadi` : '✅ Narxlar asl holiga qaytarildi!');
    return;
  }

  if (!confirm('Ushbu harakatni 1 klikda asl holiga qaytarmoqchimisiz?')) return;
  showToast('⏳ Asl holiga qaytarilmoqda...');
  const { data, error } = await db.rpc('owner_revert_audit_log', { p_log_id: logId });
  if (error || (data && !data.ok)) {
    showToast('❌ Xato: ' + (error?.message || data?.error || 'Revert'));
    return;
  }
  await fetchStorefrontData();
  await loadControlCenter();
  renderAllAdminViews();
  showToast('✅ Muvaffaqiyatli asl holiga qaytarildi!');
}

// ============================================================================
// CABANI SHOES — 4_admin_panel.js (3B-QISM: Pending Approvals, Admins,
// Owner Design Studio, Settings, Localization & Window Exports)
// 3A-QISM DAN KEYIN ulanadi.
// ============================================================================

// ================= 15. PENDING APPROVALS QUEUE (OWNER ONLY) =================
async function submitPendingApproval(actionType, targetTable, targetId, summary, payload) {
  const { error } = await db.from('pending_changes').insert([{
    action_type: actionType,
    target_table: targetTable,
    target_id: targetId || null,
    title_summary: summary,
    payload,
    submitted_by: state.adminUser?.id || null,
    submitted_by_name: state.currentAdminName || 'Admin',
    status: 'pending'
  }]);
  if (error) {
    showToast('❌ Xato: ' + error.message);
    return false;
  }
  showToast('⏳ Bosh Admin tasdiqlashiga yuborildi!');
  return true;
}

async function loadPendingChanges() {
  if (state.adminRole !== 'owner') return;
  const { data } = await db.from('pending_changes').select('*').eq('status', 'pending').order('created_at', { ascending: false });
  state.pendingChanges = data || [];
  const badge = document.getElementById('pendingCountBadge');
  if (badge) {
    badge.textContent = state.pendingChanges.length;
    badge.style.display = state.pendingChanges.length > 0 ? 'inline-block' : 'none';
  }
  renderPendingChanges();
}

function renderPendingChanges() {
  const mount = document.getElementById('adminPendingList');
  if (!mount) return;
  if (!state.pendingChanges || !state.pendingChanges.length) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:18px;">Hozircha tasdiqlash kutayotgan o‘zgarishlar yo‘q ✅</p>`;
    return;
  }
  mount.innerHTML = state.pendingChanges.map(item => {
    const dt = new Date(item.created_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    return `<div class="admin-item-row">
      <div class="admin-item-info">
        <div class="admin-item-title">${escapeHtml(item.title_summary)}</div>
        <div class="admin-item-sub">👤 ${escapeHtml(item.submitted_by_name || 'Manager')} • 🕒 ${dt} • <code>${escapeHtml(item.action_type)}</code></div>
      </div>
      <div class="admin-item-actions">
        <button type="button" class="btn-mini success" onclick="reviewPendingChange('${item.id}', 'approved')">✅ Tasdiqlash</button>
        <button type="button" class="btn-mini danger" onclick="reviewPendingChange('${item.id}', 'rejected')">❌ Rad etish</button>
      </div>
    </div>`;
  }).join('');
}

async function reviewPendingChange(changeId, decision) {
  if (state.adminRole !== 'owner') return;
  const item = (state.pendingChanges || []).find(x => x.id === changeId);
  if (!item) return;

  try {
    if (decision === 'approved') {
      const p = item.payload || {};
      const act = item.action_type;
      if (act === 'create_category') await db.from('categories').insert([p]);
      else if (act === 'update_category' && item.target_id) await db.from('categories').update(p).eq('id', item.target_id);
      else if (act === 'delete_category' && item.target_id) await db.from('categories').delete().eq('id', item.target_id);
      else if (act === 'reorder_category') {
        await Promise.all([
          db.from('categories').update({ sort_order: p.orderB }).eq('id', p.idA),
          db.from('categories').update({ sort_order: p.orderA }).eq('id', p.idB)
        ]);
      } else if (act === 'create_banner') await db.from('banners').insert([p]);
      else if (act === 'update_banner' && item.target_id) await db.from('banners').update(p).eq('id', item.target_id);
      else if (act === 'toggle_banner' && item.target_id) await db.from('banners').update({ is_active: p.is_active }).eq('id', item.target_id);
      else if (act === 'delete_banner' && item.target_id) await db.from('banners').delete().eq('id', item.target_id);
      else if (act === 'toggle_banner_autoplay') await db.from('site_settings').upsert([{ id: 1, banner_autoplay: p.banner_autoplay }]);
      else if (act === 'toggle_global_comments') await db.from('site_settings').upsert([{ id: 1, comments_enabled: p.comments_enabled }]);
      else if (act === 'toggle_category_comments' && item.target_id) await db.from('categories').update({ comments_enabled: p.comments_enabled }).eq('id', item.target_id);
      else if (act === 'delete_product' && item.target_id) await db.from('products').delete().eq('id', item.target_id);
      else if (act === 'bulk_discount') {
        await executeBulkDiscountInternal(p.cat_id || '', Number(p.percent) || 0, p.mode || 'marketing', true);
      } else if (item.target_table === 'products') {
        const cleanP = { ...p };
        const colorBlocks = cleanP._color_blocks;
        delete cleanP._color_blocks;
        let prodId = item.target_id;
        if (act === 'update_product' && prodId) {
          await db.from('products').update(cleanP).eq('id', prodId);
        } else {
          const { data } = await db.from('products').insert([cleanP]).select().single();
          if (data) prodId = data.id;
        }
        if (prodId && colorBlocks) await syncProductColorsAndVariantsToDb(prodId, colorBlocks, Number(cleanP.cost_price) || 0, Number(cleanP.price) || 0);
      }
    }

    await db.from('pending_changes').update({
      status: decision,
      reviewed_by: state.adminUser?.id || null,
      reviewed_at: new Date().toISOString()
    }).eq('id', changeId);

    await fetchStorefrontData();
    await loadPendingChanges();
    renderAllAdminViews();
    showToast(decision === 'approved' ? '✅ Tasdiqlandi va qo‘llandi!' : '❌ Rad etildi');
  } catch (err) {
    showToast('❌ Xato: ' + (err.message || err));
  }
}

// ================= 16. OWNER ADMIN MANAGEMENT ("ADMINLAR") =================
function formatAdminIdent(a) {
  const em = String(a.email || '').trim().toLowerCase();
  return (em && !em.endsWith('@cabani.local')) ? em : (a.login_name || em.replace(/@cabani\.local$/i, ''));
}

function getLocalAdminsVault() {
  try {
    const v = JSON.parse(localStorage.getItem('cabani_owner_admins_vault') || '{}');
    let dirty = false;
    Object.values(v).forEach(r => {
      if (r && r.plain_password) { r.plain_password = ''; dirty = true; }
    });
    if (dirty) localStorage.setItem('cabani_owner_admins_vault', JSON.stringify(v));
    return v;
  } catch (_) {
    return {};
  }
}

function saveToLocalAdminsVault(loginKey, record) {
  const v = getLocalAdminsVault();
  v[String(loginKey).toLowerCase()] = { ...record, plain_password: '' };
  localStorage.setItem('cabani_owner_admins_vault', JSON.stringify(v));
}

function removeFromLocalAdminsVault(loginKey) {
  const v = getLocalAdminsVault();
  delete v[String(loginKey).toLowerCase()];
  localStorage.setItem('cabani_owner_admins_vault', JSON.stringify(v));
}

async function loadManagedAdmins() {
  if (state.adminRole !== 'owner') return;
  const combinedMap = new Map();

  try {
    const rpcRes = await db.rpc('owner_list_admins');
    if (!rpcRes.error && Array.isArray(rpcRes.data)) {
      rpcRes.data.forEach(r => {
        const key = String(r.login_name || (r.email || '').replace(/@cabani\.local$/i, '') || r.user_id).toLowerCase();
        combinedMap.set(key, { ...r, login_name: r.login_name || (r.email || '').replace(/@cabani\.local$/i, '') });
      });
    }
  } catch (_) {}

  try {
    const tblRes = await db.from('admin_users').select('*').order('created_at', { ascending: true });
    if (!tblRes.error && Array.isArray(tblRes.data)) {
      tblRes.data.forEach(r => {
        const loginClean = r.login_name || (r.email || '').replace(/@cabani\.local$/i, '');
        const key = String(loginClean || r.user_id).toLowerCase();
        const existing = combinedMap.get(key) || {};
        combinedMap.set(key, {
          ...existing,
          ...r,
          login_name: loginClean,
          plain_password: r.plain_password || existing.plain_password || ''
        });
      });
    }
  } catch (_) {}

  const vault = getLocalAdminsVault();
  Object.entries(vault).forEach(([k, val]) => {
    if (!combinedMap.has(k)) combinedMap.set(k, val);
  });

  state.managedAdmins = Array.from(combinedMap.values());
  renderManagedAdmins();
}

function renderManagedAdmins() {
  const mount = document.getElementById('managedAdminsList');
  const badge = document.getElementById('adminsTotalBadge');
  if (!mount) return;
  const l = state.lang || 'ru';
  const A = {
    ru: { tot: (tVal, aVal) => `Всего: ${tVal} (Активных: ${aVal})`, empty: 'Список админов пуст', owner: 'Главный админ', mgr: 'Помощник', you: 'Вы', blocked: '(Заблокирован)', login: 'Логин', pass: 'Пароль', block: '⏸ Блокировать', unblock: '▶️ Включить' },
    uz: { tot: (tVal, aVal) => `Jami: ${tVal} ta (Faol: ${aVal})`, empty: 'Adminlar ro‘yxati bo‘sh', owner: 'Bosh admin', mgr: 'Yordamchi', you: 'Siz', blocked: '(Bloklangan)', login: 'Login', pass: 'Parol', block: '⏸ Bloklash', unblock: '▶️ Yoqish' },
    en: { tot: (tVal, aVal) => `Total: ${tVal} (Active: ${aVal})`, empty: 'Admins list is empty', owner: 'Owner Admin', mgr: 'Assistant', you: 'You', blocked: '(Blocked)', login: 'Login', pass: 'Password', block: '⏸ Block', unblock: '▶️ Enable' }
  }[l];

  const activeCnt = (state.managedAdmins || []).filter(a => a.is_active === true).length;
  if (badge) badge.textContent = A.tot(state.managedAdmins.length, activeCnt);
  if (!state.managedAdmins.length) {
    mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:16px;">${A.empty}</p>`;
    return;
  }

  mount.innerHTML = state.managedAdmins.map(a => {
    const ident = formatAdminIdent(a);
    const isSelf = state.adminUser && a.user_id === state.adminUser.id;
    const active = a.is_active === true;
    const cleanName = String(a.full_name || ident).replace(/\((Главный админ|Bosh admin|Owner)\)/gi, '').trim();
    return `<div class="admin-item-row" style="opacity:${active ? '1' : '0.55'};">
      <div class="admin-item-info">
        <div class="admin-item-title">
          ${a.role === 'owner' ? '👑' : '🛡'} ${escapeHtml(cleanName)}
          <span class="admin-badge" style="margin-left:4px;">${a.role === 'owner' ? A.owner : A.mgr}</span>
          ${isSelf ? `<span class="admin-badge" style="background:var(--success-soft);color:var(--success);">${A.you}</span>` : ''}
          ${!active ? `<span style="color:var(--danger);font-size:11px;">${A.blocked}</span>` : ''}
        </div>
        <div class="admin-item-sub">
          ${ident.includes('@') ? '📧 Email' : '🔑 ' + A.login}: <code>${escapeHtml(ident)}</code> • 🔒 ${A.pass}: <code>${escapeHtml(a.plain_password || '••••••')}</code>
        </div>
      </div>
      <div class="admin-item-actions">
        <button type="button" class="btn-mini" onclick="copyTextValue('${A.login}: ${escapeHtml(ident)} | ${A.pass}: ${escapeHtml(a.plain_password || '')}')">📋</button>
        <button type="button" class="btn-mini" onclick="editManagedAdmin('${a.user_id}')">✏️</button>
        ${!isSelf ? `<button type="button" class="btn-mini ${active ? '' : 'success'}" onclick="toggleManagedAdminActive('${a.user_id}', ${!active})">${active ? A.block : A.unblock}</button>` : ''}
        ${!isSelf ? `<button type="button" class="btn-mini danger" onclick="deleteManagedAdmin('${a.user_id}', '${escapeHtml(ident)}')">🗑</button>` : ''}
      </div>
    </div>`;
  }).join('');
}

function generateAdminCredentials() {
  const loginInp = document.getElementById('admFormLogin');
  const passInp = document.getElementById('admFormPassword');
  if (loginInp && !loginInp.value.trim()) {
    const rnd = Math.floor(100 + Math.random() * 900);
    loginInp.value = `admin_${rnd}`;
  }
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  let pwd = 'Cab#';
  for (let i = 0; i < 6; i++) pwd += chars[Math.floor(Math.random() * chars.length)];
  if (passInp) passInp.value = pwd;
  showToast('🎲 Yangi login va parol generatsiya qilindi!');
}

function copyAdminCredentials() {
  const lVal = document.getElementById('admFormLogin')?.value.trim() || '';
  const pVal = document.getElementById('admFormPassword')?.value.trim() || '';
  copyTextValue(`CABANI SHOES Admin:\nLogin: ${lVal}\nParol: ${pVal}`);
}

async function copyTextValue(txt) {
  try { await navigator.clipboard.writeText(txt); showToast('📋 Nusxalandi!'); }
  catch (_) { showToast(txt); }
}

function editManagedAdmin(userId) {
  const a = (state.managedAdmins || []).find(x => x.user_id === userId);
  if (!a) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('admFormFullName', a.full_name || '');
  setVal('admFormRole', a.role || 'manager');
  setVal('admFormLogin', formatAdminIdent(a));
  setVal('admFormPassword', a.plain_password || '');
  const chk = document.getElementById('admFormIsActive');
  if (chk) chk.checked = a.is_active === true;
  document.getElementById('admFormLogin')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function resetAdminManageForm() {
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('admFormFullName', '');
  setVal('admFormRole', 'manager');
  setVal('admFormLogin', '');
  setVal('admFormPassword', '');
  const chk = document.getElementById('admFormIsActive');
  if (chk) chk.checked = true;
}

async function toggleManagedAdminActive(userId, nextActive) {
  if (state.adminRole !== 'owner') return;
  const a = (state.managedAdmins || []).find(x => x.user_id === userId);
  if (!a) return;
  const ident = formatAdminIdent(a);
  const { data, error } = await db.rpc('owner_upsert_admin', {
    p_login: ident,
    p_password: null,
    p_full_name: a.full_name || ident,
    p_role: a.role || 'manager',
    p_is_active: nextActive
  });
  if (error || (data && !data.ok)) {
    showToast('❌ Xato: ' + (error?.message || data?.error));
    return;
  }
  await loadManagedAdmins();
  showToast(nextActive ? '✅ Admin faollashtirildi' : '⏸ Admin bloklandi');
}

async function saveManagedAdmin() {
  if (state.adminRole !== 'owner') { showToast('⛔ Faqat Bosh admin uchun'); return; }
  const fullName = (document.getElementById('admFormFullName')?.value || '').trim();
  const role = document.getElementById('admFormRole')?.value === 'owner' ? 'owner' : 'manager';
  const rawIdent = (document.getElementById('admFormLogin')?.value || '').trim().toLowerCase();
  const password = (document.getElementById('admFormPassword')?.value || '').trim();
  const isActive = !!document.getElementById('admFormIsActive')?.checked;

  if (!rawIdent) { showToast('Login yoki Email kiriting'); return; }
  if (rawIdent.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawIdent)) { showToast('Email manzilini to‘g‘ri kiriting'); return; }

  const existing = (state.managedAdmins || []).find(a => {
    const i1 = formatAdminIdent(a).toLowerCase();
    const i2 = String(a.email || '').toLowerCase();
    return i1 === rawIdent || i2 === rawIdent || i2 === `${rawIdent}@cabani.local`;
  });
  if (!existing && password.length < 6) { showToast('Yangi admin paroli kamida 6 ta belgi bo‘lsin'); return; }
  if (existing && password.length > 0 && password.length < 6) { showToast('Yangi parol kamida 6 ta belgi bo‘lsin'); return; }

  showToast('⏳ Saqlanmoqda...');
  const { data, error } = await db.rpc('owner_upsert_admin', {
    p_login: rawIdent,
    p_password: password || null,
    p_full_name: fullName || rawIdent.split('@')[0],
    p_role: role,
    p_is_active: isActive
  });
  if (error || (data && data.ok === false)) {
    showToast('❌ Xato: ' + (error?.message || data?.error || 'Admin'));
    return;
  }

  saveToLocalAdminsVault(rawIdent, {
    user_id: data?.user_id || existing?.user_id || ('adm_' + Date.now()),
    email: rawIdent.includes('@') ? rawIdent : `${rawIdent}@cabani.local`,
    login_name: rawIdent,
    full_name: fullName || rawIdent.split('@')[0],
    role,
    is_active: isActive
  });

  resetAdminManageForm();
  await loadManagedAdmins();
  showToast('✅ Admin bazaga saqlandi!');
}

async function deleteManagedAdmin(userId, loginLabel) {
  if (state.adminRole !== 'owner') return;
  if (state.adminUser && state.adminUser.id === userId) { showToast('⛔ O‘zingizni o‘chira olmaysiz'); return; }
  if (!confirm(`"${loginLabel}" adminni butunlay o‘chirmoqchimisiz?`)) return;
  if (loginLabel) removeFromLocalAdminsVault(loginLabel);
  const { data, error } = await db.rpc('owner_delete_admin', { p_user_id: userId });
  if (error || (data && !data.ok)) {
    showToast('❌ Xato: ' + (error?.message || data?.error));
    return;
  }
  await loadManagedAdmins();
  showToast('🗑 Admin o‘chirildi');
}

// ================= 17. SETTINGS, OWNER DESIGN STUDIO & TELEGRAM BOT =================
function lPickAdmin(obj) {
  return obj[state.lang] || obj.ru || obj.uz || obj.en || '';
}

function getTplMetaAdmin(id) {
  return DESIGN_TEMPLATES.find(x => x.id === id) || DESIGN_TEMPLATES[0];
}

function getHdrToneAdmin(hex) {
  const u = String(hex || '').trim().toUpperCase();
  return HEADER_PRESETS.find(h => h.hex.toUpperCase() === u)?.tone || 'dark';
}

function renderOwnerDesignCard() {
  const card = document.getElementById('ownerDesignSettingsCard');
  if (!card) return;
  if (state.adminRole !== 'owner') {
    card.style.display = 'none';
    return;
  }
  card.style.display = 'flex';

  const logoSrc = document.querySelector('.site-header .brand-logo-img')?.getAttribute('src') || '';
  const isLightH = getHdrToneAdmin(dState.draftHeader) === 'light';
  const pText = isLightH ? '#092240' : '#FFFFFF';
  const pFilter = isLightH ? 'none' : 'brightness(0) invert(1)';
  const tpl = getTplMetaAdmin(dState.draftDesign);
  const activeAccentHex = (dState.draftAccent && dState.draftAccent !== 'auto') ? dState.draftAccent : tpl.prevAcc;
  const radPx = (RADIUS_PRESETS.find(r => r.id === dState.draftRadius)?.px) || '14px';

  const titleTxt = state.lang === 'uz' ? '🎨 Brend dizayni va Logo qatori (Bosh Admin)' : state.lang === 'en' ? '🎨 Brand Design & Header Studio (Owner)' : '🎨 Дизайн бренда и Шапка (Главный Админ)';
  const saveTxt = state.lang === 'uz' ? '💾 Do‘kon standarti qilib saqlash' : state.lang === 'en' ? '💾 Save as Store Default' : '💾 Сохранить стандартом магазина';

  card.innerHTML = `
    <div class="admin-card-head"><h3>${escapeHtml(titleTxt)}</h3><span class="admin-badge">👑 OWNER</span></div>
    <p class="form-hint">Tanlangan shablon, logo qatori rangi, aksent va kartochka burchak uslubi <code>site_settings</code> bazasiga butun do‘kon standarti sifatida saqlanadi.</p>

    <div class="form-group">
      <label class="form-label">1. Dizayn shabloni (5 ta)</label>
      <div class="owner-tpl-grid">
        ${DESIGN_TEMPLATES.map(x => `<button type="button" class="owner-tpl-card ${dState.draftDesign === x.id ? 'active' : ''}" onclick="ownerPickDesignDraft('${x.id}')">
          <div class="owner-tpl-preview"><div class="owner-tpl-prev-hdr" style="background:${x.prevHdr};"></div><div class="owner-tpl-prev-body" style="background:${x.prevBody};"><span class="owner-tpl-prev-chip" style="background:${x.prevAcc};"></span><span class="owner-tpl-prev-chip" style="width:14px;background:${x.isDark ? 'rgba(255,255,255,0.28)' : 'rgba(9,34,64,0.20)'};"></span></div></div>
          <div style="font-size:13px;font-weight:700;color:var(--text-primary);">${x.icon} ${escapeHtml(lPickAdmin(x.name))}</div>
          <div style="font-size:11px;color:var(--text-secondary);line-height:1.35;">${escapeHtml(lPickAdmin(x.desc))}</div>
        </button>`).join('')}
      </div>
    </div>

    <div class="form-group">
      <label class="form-label">2. Logo qatori (Header) foni</label>
      <div class="owner-hdr-grid">
        ${HEADER_PRESETS.map(h => `<button type="button" class="owner-hdr-btn ${dState.draftHeader.toUpperCase() === h.hex.toUpperCase() ? 'active' : ''}" onclick="ownerPickHeaderDraft('${h.hex}')"><span class="owner-hdr-swatch" style="background:${h.hex};"></span><span>${escapeHtml(lPickAdmin(h.label))}</span></button>`).join('')}
      </div>
    </div>

    <div class="form-group">
      <label class="form-label">3. Asosiy aksent rangi</label>
      <div class="owner-hdr-grid" style="align-items:center;">
        ${ACCENT_PRESETS.map(a => `<button type="button" class="owner-hdr-btn ${dState.draftAccent.toLowerCase() === a.val.toLowerCase() ? 'active' : ''}" onclick="ownerPickAccentDraft('${a.val}')"><span class="owner-hdr-swatch" style="background:${a.hex};"></span><span>${escapeHtml(lPickAdmin(a.label))}</span></button>`).join('')}
        <label class="owner-hdr-btn" style="cursor:pointer;">
          <input type="color" value="${escapeHtml(activeAccentHex)}" onchange="ownerPickAccentDraft(this.value)" style="width:20px;height:20px;border:none;background:none;padding:0;cursor:pointer;" />
          <span>Boshqa rang</span>
        </label>
      </div>
    </div>

    <div class="form-group">
      <label class="form-label">4. Kartochka burchak uslubi</label>
      <div class="owner-hdr-grid">
        ${RADIUS_PRESETS.map(r => `<button type="button" class="owner-hdr-btn ${dState.draftRadius === r.id ? 'active' : ''}" onclick="ownerPickRadiusDraft('${r.id}')">${escapeHtml(lPickAdmin(r.label))} (${r.px})</button>`).join('')}
      </div>
    </div>

    <div class="form-group">
      <label class="form-label">Jonli ko‘rinish:</label>
      <div class="owner-live-preview-wrap">
        <div class="owner-live-hdr-preview" style="background:${dState.draftHeader};color:${pText};">
          <span style="font-size:18px;font-weight:700;">☰</span>
          ${logoSrc ? `<img src="${logoSrc}" alt="CABANI" style="filter:${pFilter};" />` : `<strong>CABANI SHOES</strong>`}
          <span style="font-size:12.5px;font-weight:600;">UZ ▾ &nbsp; 🔍</span>
        </div>
        <div class="owner-live-body-preview" style="background:${tpl.prevBody};">
          <div class="owner-live-card-sample" style="background:${tpl.isDark ? '#151B27' : '#FFFFFF'};border-radius:${radPx};color:${tpl.isDark ? '#FFFFFF' : '#141923'};">
            <span style="font-size:9.5px;font-weight:700;letter-spacing:1px;color:${activeAccentHex};text-transform:uppercase;">CABANI CLASSIC</span>
            <strong style="font-family:'Playfair Display',serif;font-size:13px;">Oxford Premium</strong>
            <span style="font-size:12.5px;font-weight:700;color:${tpl.isDark ? activeAccentHex : '#092240'};">680 000 so‘m</span>
          </div>
        </div>
      </div>
    </div>

    <button type="button" id="ownerSaveDesignBtn" class="btn-primary" onclick="saveOwnerDesignDefaults()">${escapeHtml(saveTxt)}</button>`;
}

function ownerPickDesignDraft(id) {
  const tpl = getTplMetaAdmin(id);
  dState.draftDesign = tpl.id;
  dState.draftHeader = tpl.defaultHeader;
  applyBrandDesign(dState.draftDesign, dState.draftHeader, dState.draftAccent, dState.draftRadius, false);
  renderOwnerDesignCard();
}

function ownerPickHeaderDraft(hex) {
  dState.draftHeader = hex || '#092240';
  applyBrandDesign(dState.draftDesign, dState.draftHeader, dState.draftAccent, dState.draftRadius, false);
  renderOwnerDesignCard();
}

function ownerPickAccentDraft(val) {
  dState.draftAccent = val || 'auto';
  applyBrandDesign(dState.draftDesign, dState.draftHeader, dState.draftAccent, dState.draftRadius, false);
  renderOwnerDesignCard();
}

function ownerPickRadiusDraft(rad) {
  dState.draftRadius = rad || 'classic';
  applyBrandDesign(dState.draftDesign, dState.draftHeader, dState.draftAccent, dState.draftRadius, false);
  renderOwnerDesignCard();
}

async function saveOwnerDesignDefaults() {
  if (state.adminRole !== 'owner') { showToast('⛔ Faqat Bosh admin uchun'); return; }
  const tpl = getTplMetaAdmin(dState.draftDesign);
  const hdr = dState.draftHeader || tpl.defaultHeader;
  const acc = dState.draftAccent || 'auto';
  const rad = dState.draftRadius || 'classic';
  const defTheme = tpl.isDark ? 'dark' : 'light';
  const btn = document.getElementById('ownerSaveDesignBtn');
  if (btn) btn.disabled = true;

  try {
    let { error } = await db.from('site_settings').upsert([{
      id: 1, design_template: tpl.id, header_bg: hdr, accent_color: acc, card_radius: rad, default_theme: defTheme
    }]);
    if (error && /column|PGRST204|42703/i.test(error.message || '')) {
      const retry = await db.from('site_settings').upsert([{ id: 1, design_template: tpl.id, header_bg: hdr, default_theme: defTheme }]);
      error = retry.error;
    }
    if (error) { showToast('❌ Xato: ' + error.message); return; }

    state.settings.design_template = tpl.id;
    state.settings.header_bg = hdr;
    state.settings.accent_color = acc;
    state.settings.card_radius = rad;
    state.settings.default_theme = defTheme;

    const thSel = document.getElementById('setDefaultTheme');
    if (thSel) thSel.value = defTheme;

    localStorage.removeItem('cabani_design_template');
    localStorage.removeItem('cabani_header_bg');
    applyBrandDesign(tpl.id, hdr, acc, rad, false);
    renderOwnerDesignCard();
    await logAdminAudit('update_design', 'site_settings', '1', `🎨 Dizayn yangilandi: ${tpl.id} • Header: ${hdr} • Aksent: ${acc} • Burchak: ${rad}`, null, { design_template: tpl.id, header_bg: hdr, accent_color: acc, card_radius: rad });
    showToast('✅ Standart dizayn butun do‘kon uchun saqlandi!');
  } finally {
    if (btn) btn.disabled = false;
  }
}

function populateSettingsForm() {
  const isOwner = state.adminRole === 'owner';
  const roleBadge = document.getElementById('myProfileRoleBadge');
  if (roleBadge) roleBadge.textContent = isOwner ? '👑 BOSH ADMIN (OWNER)' : '🛡 YORDAMCHI (MANAGER)';

  const ownerWrap = document.getElementById('ownerSettingsWrap');
  if (ownerWrap) ownerWrap.style.display = isOwner ? 'flex' : 'none';
  if (!isOwner) return;

  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('setAdminTg', state.settings.admin_telegram || 'cabanishoesuz');
  setVal('setChannelTg', state.settings.channel_telegram || 'https://t.me/cabanishoesuz');
  setVal('setInstagram', state.settings.instagram_url || 'https://instagram.com/cabanishoes.uz');
  setVal('setDefaultTheme', state.settings.default_theme || 'light');
  setVal('setWhatsapp', state.settings.whatsapp_url || '');

  dState.draftDesign = state.settings.design_template || 'signature';
  dState.draftHeader = state.settings.header_bg || '#092240';
  dState.draftAccent = state.settings.accent_color || 'auto';
  dState.draftRadius = state.settings.card_radius || 'classic';
  renderOwnerDesignCard();
}

async function saveSiteSettings() {
  if (state.adminRole !== 'owner') { showToast('⛔ Faqat Bosh Admin uchun'); return; }
  const waVal = (document.getElementById('setWhatsapp')?.value || '').trim();
  const payload = {
    id: 1,
    admin_telegram: (document.getElementById('setAdminTg')?.value || '').replace(/^@+/, '').trim() || 'cabanishoesuz',
    channel_telegram: (document.getElementById('setChannelTg')?.value || '').trim() || 'https://t.me/cabanishoesuz',
    instagram_url: (document.getElementById('setInstagram')?.value || '').trim() || 'https://instagram.com/cabanishoes.uz',
    default_theme: document.getElementById('setDefaultTheme')?.value || 'light',
    whatsapp_url: waVal || null
  };
  let { error } = await db.from('site_settings').upsert([payload]);
  if (error && /column|PGRST204|42703/i.test(error.message || '')) {
    const fb = { ...payload };
    delete fb.whatsapp_url;
    error = (await db.from('site_settings').upsert([fb])).error;
  }
  if (error) { showToast('Ошибка: ' + error.message); return; }
  state.settings = { ...state.settings, ...payload };
  applySiteSettingsLinks();
  showToast(t('savedSuccess'));
}

async function saveBotSecrets() {
  if (state.adminRole !== 'owner') return;
  const token = (document.getElementById('setBotToken')?.value || '').trim();
  const chatId = (document.getElementById('setChatId')?.value || '').trim();
  if (!token || !chatId) { showToast('Bot Token va Chat ID ni kiriting'); return; }
  const { error } = await db.from('private_secrets').upsert([
    { key_name: 'tg_bot_token', key_value: token },
    { key_name: 'tg_chat_id', key_value: chatId }
  ], { onConflict: 'key_name' });
  if (error) { showToast('Xato: ' + error.message); return; }
  const tokInp = document.getElementById('setBotToken');
  if (tokInp) tokInp.value = '';
  showToast('🔐 Maxfiy ma’lumotlar bazaga saqlandi!');
}

async function testTelegramBot() {
  if (state.adminRole !== 'owner') return;
  showToast('⏳ Sinov xabari yuborilmoqda...');
  const { data, error } = await db.rpc('send_telegram_order', {
    p_text: '✅ <b>CABANI SHOES:</b> Xavfsiz Telegram bildirishnomasi muvaffaqiyatli ulandi!'
  });
  if (error) { showToast('❌ Xato: ' + error.message); return; }
  if (data && data.ok) showToast('✅ Sinov xabari Telegram’ga yuborildi!');
  else showToast('⚠️ ' + (data?.error || 'Bot token hali kiritilmagan'));
}

// ================= 18. EXACT 3-LANGUAGE ADMIN LOCALIZATION & INIT =================
const ADMIN_EXACT_SELECTORS = [
  ['.admin-tab-btn[data-tab="warehouse"] span', { ru: 'Склад', uz: 'Ombor', en: 'Warehouse' }],
  ['#admTabChatLabel', { ru: 'Чат', uz: 'Chat', en: 'Chat' }],
  ['#admChatHeading', { ru: '💬 Чат с клиентами', uz: '💬 Mijozlar bilan chat', en: '💬 Customer Chat' }],
  ['#admClearAllChatsBtn', { ru: '🧹 Очистить все', uz: '🧹 Barchasini tozalash', en: '🧹 Clear All' }],
  ['#admTabBtnAdmins span:last-child', { ru: 'Админы', uz: 'Adminlar', en: 'Admins' }],
  ['#admTabBtnControl span:nth-of-type(1)', { ru: 'Контроль', uz: 'Nazorat', en: 'Control' }],
  ['#admTabBtnPending span:nth-of-type(1)', { ru: 'Подтверждение', uz: 'Tasdiqlash', en: 'Approvals' }],
  ['#adm-tab-warehouse > div:first-child button:nth-child(2)', { ru: '🏪 Офлайн продажа (Реальная цена)', uz: '🏪 Oflayn sotuv (Real narx)', en: '🏪 Offline Sale (Real Price)' }],
  ['#adm-tab-warehouse > div:first-child button:nth-child(3)', { ru: '📥 Быстрый приход (+)', uz: '📥 Tezkor kirim (+)', en: '📥 Quick Restock (+)' }],
  ['#btnExportWarehouseCsv', { ru: '📥 Скачать Excel (CSV)', uz: '📥 Excel (CSV) yuklab olish', en: '📥 Download Excel (CSV)' }],
  ['#btnExportOrdersCsv', { ru: '📥 Скачать Excel (CSV)', uz: '📥 Excel (CSV) yuklab olish', en: '📥 Download Excel (CSV)' }]
];

const CLEAN_TEXT_PAIRS = [
  ['Ism / F.I.Sh *', 'Имя / Ф.И.О *', 'Full Name *'],
  ['Lavozimi (Rol)', 'Роль (Должность)', 'Role'],
  ['Login yoki haqiqiy Email *', 'Логин или Email *', 'Login or Email *'],
  ['Parol *', 'Пароль *', 'Password *'],
  ['🎲 Login/Parol generatsiya', '🎲 Сгенерировать логин/пароль', '🎲 Generate Login/Password'],
  ['📋 Nusxalash', '📋 Копировать', '📋 Copy'],
  ['Faol (kirishga ruxsat)', 'Активен (доступ разрешён)', 'Active (access allowed)'],
  ['💾 Saqlash', '💾 Сохранить', '💾 Save'],
  ['Tozalash', 'Очистить', 'Clear'],
  ['Hozircha tasdiqlash kutayotgan o‘zgarishlar yo‘q ✅', 'Сейчас нет ожидающих подтверждения изменений ✅', 'No pending changes right now ✅'],
  ['Hali admin faoliyati qayd etilmagan', 'Активность админов пока не зафиксирована', 'No admin activity recorded yet'],
  ['Tarix bo‘sh', 'История пуста', 'History is empty'],
  ['↩️ Asl holiga qaytarish', '↩️ Вернуть как было', '↩️ Undo / Revert'],
  ['📥 Kirim / Tannarx (so‘m)', '📥 Себестоимость / Закуп (сум)', '📥 Cost Price (UZS)'],
  ['🎨 Rang tanlang → Rasm oling → Razmer va sonini kiriting', '🎨 Выберите цвет → Загрузите фото → Укажите размеры и количество', '🎨 Select Color → Upload Photo → Set Sizes & Quantities'],
  ['➕ Yana rang qo‘shish (rasm va razmerlari bilan)', '➕ Добавить ещё цвет (с фото и размерами)', '➕ Add Another Color (with photos & sizes)'],
  ['🏷 Xarakteristikalar (18 ta tayyor + o‘zingiz yozing)', '🏷 Характеристики (18 готовых + своя)', '🏷 Specifications (18 ready + custom)'],
  ['🔥 «Kam qoldi» rejimi', '🔥 Режим «Осталось мало»', '🔥 Low Stock Mode'],
  ['🎯 Eslatma limiti (nechta qolganda)', '🎯 Лимит остатка (при скольки шт.)', '🎯 Low Stock Limit (qty)'],
  ['🌐 Avto-tarjima (Barcha tillarga)', '🌐 Авто-перевод (на все языки)', '🌐 Auto-Translate (All languages)'],
  ['🌐 Avto-tarjima (4 bo‘lim)', '🌐 Авто-перевод (4 раздела)', '🌐 Auto-Translate (4 sections)'],
  ['🌐 Avto-tarjima', '🌐 Авто-перевод', '🌐 Auto-Translate'],
  ['1. Shu rang rasmlari (kamera yoki galereya):', '1. Фото этого цвета (камера или галерея):', '1. Photos of this color (camera or gallery):'],
  ['2. Razmerlarni tanlang va har biridan nechta borligini kiriting:', '2. Выберите размеры и укажите количество пар для каждого:', '2. Select sizes and enter quantity for each:'],
  ['✏️ Ismni o‘zgartirish', '✏️ Изменить имя', '✏️ Change name'],
  ['👟 Mahsulotni tanlang *', '👟 Выберите товар *', '👟 Select Product *'],
  ['🎨 Rangni tanlang *', '🎨 Выберите цвет *', '🎨 Select Color *'],
  ['📏 Razmerni tanlang *', '📏 Выберите размер *', '📏 Select Size *'],
  ['🔢 Miqdori (juft)', '🔢 Количество (пар)', '🔢 Quantity (pairs)'],
  ['💰 Real sotilgan narx (so‘m)', '💰 Реальная цена продажи (сум)', '💰 Actual Sale Price (UZS)'],
  ['📝 Izoh (ixtiyoriy)', '📝 Комментарий (необязательно)', '📝 Note (optional)'],
  ['✅ Tasdiqlash', '✅ Подтвердить', '✅ Confirm'],
  ['🧹 Filtr bo‘yicha tozalash', '🧹 Очистить по фильтру', '🧹 Clear Filtered'],
  ['🗑 Umumiy tozalash', '🗑 Очистить всё', '🗑 Clear All'],
  ['👑 Bosh Admin Nazorat Markazi — Adminlar Faoliyati', '👑 Центр контроля Главного Админа — Активность админов', '👑 Owner Control Center — Admin Activity'],
  ['🔔 Barcha Harakatlar va Bildirishnomalar Tarixi', '🔔 История всех действий и уведомлений', '🔔 All Actions & Notifications History'],
  ['⏳ Tasdiqlash navbati (Yordamchi adminlar o‘zgarishlari)', '⏳ Очередь подтверждения (Изменения помощников)', '⏳ Approval Queue (Assistant Admin Changes)'],
  ['👥 Adminlarni boshqarish', '👥 Управление администраторами', '👥 Manage Administrators'],
  ['📋 Barcha adminlar ro‘yxati', '📋 Список всех админов', '📋 All Admins List'],
  ['👤 Mening profilim', '👤 Мой профиль', '👤 My Profile'],
  ['💾 Maxfiy saqlash', '💾 Сохранить секретно', '💾 Save Secretly'],
  ['↻ Yangilash', '↻ Обновить', '↻ Refresh']
];

function translateAdminPanelNodes() {
  const langIdx = state.lang === 'ru' ? 1 : state.lang === 'en' ? 2 : 0;
  [
    document.getElementById('adminPanel'),
    document.getElementById('productFormModal'),
    document.getElementById('quickWhModal'),
    document.getElementById('detailCommentsSection')
  ].forEach(root => {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(node => {
      let txt = node.nodeValue;
      if (!txt || !txt.trim()) return;
      CLEAN_TEXT_PAIRS.forEach(row => {
        const target = row[langIdx];
        row.forEach((variant, idx) => {
          if (idx !== langIdx && txt.includes(variant)) {
            txt = txt.split(variant).join(target);
          }
        });
      });
      if (txt !== node.nodeValue) node.nodeValue = txt;
    });
  });
}

function applyExactAdminLocalization() {
  const l = state.lang || 'ru';
  const whoBadge = document.getElementById('adminWhoBadge');
  if (whoBadge && state.adminLoggedIn) {
    const isOwner = state.adminRole === 'owner';
    const roleTag = l === 'ru'
      ? (isOwner ? '👑 ГЛАВНЫЙ АДМИН' : '🛡 ПОМОЩНИК')
      : l === 'en'
      ? (isOwner ? '👑 OWNER ADMIN' : '🛡 ASSISTANT')
      : (isOwner ? '👑 BOSH ADMIN' : '🛡 YORDAMCHI');
    const cleanName = String(state.currentAdminName || 'Admin').replace(/\((Главный админ|Bosh admin|Owner)\)/gi, '').trim();
    whoBadge.textContent = `${roleTag} • ${cleanName}`;
  }

  ADMIN_EXACT_SELECTORS.forEach(([sel, map]) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = map[l] || map.ru;
  });

  const profDetails = document.getElementById('myProfileDetails');
  const isOwner = state.adminRole === 'owner';
  if (profDetails && state.adminUser) {
    const loginShort = (state.adminUser?.email || '').replace('@cabani.local', '');
    const cleanName = String(state.currentAdminName || 'Admin').replace(/\((Главный админ|Bosh admin|Owner)\)/gi, '').trim();
    if (l === 'ru') {
      profDetails.innerHTML = `<div><strong>Имя:</strong> ${escapeHtml(cleanName)}</div><div><strong>Логин:</strong> <code>${escapeHtml(loginShort)}</code></div><div><strong>Права:</strong> ${isOwner ? 'Полное управление + Подтверждение' : 'Добавление товаров и заказов (с контролем Главного Админа)'}</div>`;
    } else if (l === 'en') {
      profDetails.innerHTML = `<div><strong>Name:</strong> ${escapeHtml(cleanName)}</div><div><strong>Login:</strong> <code>${escapeHtml(loginShort)}</code></div><div><strong>Permissions:</strong> ${isOwner ? 'Full Management + Approvals' : 'Add Products & Orders (reviewed by Owner Admin)'}</div>`;
    } else {
      profDetails.innerHTML = `<div><strong>Ism:</strong> ${escapeHtml(cleanName)}</div><div><strong>Login:</strong> <code>${escapeHtml(loginShort)}</code></div><div><strong>Huquq:</strong> ${isOwner ? 'To‘liq boshqaruv + Tasdiqlash' : 'Mahsulot/buyurtma kiritish (Bosh Admin tasdiqlaydi)'}</div>`;
    }
  }

  translateAdminPanelNodes();
}

function localizeChatAndBannerV28() {
  const l = state.lang || 'ru';
  const C = {
    ru: {
      tabChat: 'Чат', heading: '💬 Чат с клиентами', clearAll: '🧹 Очистить все',
      replyPh: 'Ответить клиенту...', offerBtn: '🛍 Предложить купить',
      banStatus: '📷 Загрузить GIF, Видео или Фото (Без сжатия, оригинал)',
      banHint: 'GIF и фото загружаются в оригинале без потери качества. Текст писать необязательно.'
    },
    uz: {
      tabChat: 'Chat', heading: '💬 Mijozlar bilan chat', clearAll: '🧹 Barchasini tozalash',
      replyPh: 'Mijozga javob yozish...', offerBtn: '🛍 Xarid taklifi',
      banStatus: '📷 GIF, Video yoki Rasm yuklash (Siqishsiz original sifat)',
      banHint: 'GIF va rasmlar siqilmasdan original sifatda yuklanadi. Matn yozish ixtiyoriy.'
    },
    en: {
      tabChat: 'Chat', heading: '💬 Customer Chat', clearAll: '🧹 Clear All',
      replyPh: 'Reply to customer...', offerBtn: '🛍 Send Offer',
      banStatus: '📷 Upload GIF, Video or Image (Original quality)',
      banHint: 'GIFs and images are uploaded in original quality. Banner text is optional.'
    }
  }[l];

  const tabLbl = document.getElementById('admTabChatLabel'); if (tabLbl) tabLbl.textContent = C.tabChat;
  const headEl = document.getElementById('admChatHeading'); if (headEl) headEl.textContent = C.heading;
  const clrAllBtn = document.getElementById('admClearAllChatsBtn'); if (clrAllBtn) clrAllBtn.textContent = C.clearAll;
  const repInp = document.getElementById('admChatReplyInput'); if (repInp) repInp.placeholder = C.replyPh;
  const offBtn = document.getElementById('admSendOfferBtn'); if (offBtn) offBtn.textContent = C.offerBtn;
  const banSt = document.getElementById('banUploadStatus'); if (banSt && !banSt.textContent.includes('⏳')) banSt.textContent = C.banStatus;
  const banHintEl = document.querySelector('#adm-tab-banners .upload-dropzone .form-hint'); if (banHintEl) banHintEl.textContent = C.banHint;
}

registerV31Interval('bannerHealScan', () => {
  if (typeof scanAndHealBrokenBanners === 'function') scanAndHealBrokenBanners();
}, 1500);

Object.assign(window, {
  startAdminChatPolling, stopAdminChatPolling, loadAdminChatThreads, loadAdminChatMessages,
  openAdminChatThread, sendAdminChatReply, clearSingleChatForAdmin, clearAllChatsForAdmin,
  sendAdminPurchaseOffer, closeAdminOfferModal, onAdmOfferProdChange, onAdmOfferColChange, confirmSendAdminOffer,
  renderAdminCommentsControls, toggleGlobalComments, toggleCategoryComments, loadAdminComments, renderAdminComments,
  logAdminAudit, loadControlCenter, renderControlScorecards, renderControlAuditLogs,
  deleteSingleAuditLog, clearControlAuditLogs, revertAuditAction,
  submitPendingApproval, loadPendingChanges, renderPendingChanges, reviewPendingChange,
  loadManagedAdmins, renderManagedAdmins, generateAdminCredentials, copyAdminCredentials,
  copyTextValue, editManagedAdmin, resetAdminManageForm, toggleManagedAdminActive,
  saveManagedAdmin, deleteManagedAdmin,
  renderOwnerDesignCard, ownerPickDesignDraft, ownerPickHeaderDraft, ownerPickAccentDraft, ownerPickRadiusDraft,
  saveOwnerDesignDefaults, populateSettingsForm, saveSiteSettings, saveBotSecrets, testTelegramBot,
  translateAdminPanelNodes, applyExactAdminLocalization, localizeChatAndBannerV28
});

// ============================================================================
// CABANI SHOES — admin_v3_1.js (4-BOSQICH, 1/2-QISM)
// Original 4_admin_panel.js OXIRIGA ulanadi.
// Admin Mahsulot Formasi: 3-rejimli tur, 5 ta bo‘lim toggle, Gabaritlar,
// Razmersiz Rang Miqdori (.cb-acc-qty-row), Aksessuar Xarakteristikalari va Saqlash.
// ============================================================================

(function () {
  const ACC_SIZES_PRESET = ['S', 'M', 'L', 'XL', '95', '100', '105', '110', '115', '120', '125', '130'];

  function getPfProductType() {
    const val = (document.getElementById('pfProductType')?.value || 'shoes').trim();
    return (val === 'accessory' || val === 'accessory_sized') ? val : 'shoes';
  }

  function localizePfProductTypeLabels() {
    const l = state.lang || 'ru';
    const pt = getPfProductType();
    const L = {
      ru: {
        shoes: '👟 Обувь', acc: '👜 Аксессуар (без размера)', accSized: '🪢 Аксессуар (с размером)',
        colShoes: '🎨 Выберите цвет → Загрузите фото → Укажите размеры и количество',
        colAcc: '🎨 Выберите цвет → Загрузите фото → Укажите количество (шт.)',
        colAccSized: '🎨 Выберите цвет → Загрузите фото → Укажите размеры и количество (шт.)',
        addColShoes: '➕ Добавить ещё цвет (с фото и размерами)',
        addColAcc: '➕ Добавить ещё цвет (с фото и количеством)',
        specsShoes: '🏷 Характеристики обуви (18 готовых + своя)',
        specsAcc: '🏷 Характеристики аксессуара (12 готовых + своя)'
      },
      uz: {
        shoes: '👟 Oyoq kiyim', acc: '👜 Aksessuar (razmersiz)', accSized: '🪢 Aksessuar (razmerli)',
        colShoes: '🎨 Rang tanlang → Rasm oling → Razmer va sonini kiriting',
        colAcc: '🎨 Rang tanlang → Rasm oling → Ombordagi sonini (dona) kiriting',
        colAccSized: '🎨 Rang tanlang → Rasm oling → Razmer va sonini (dona) kiriting',
        addColShoes: '➕ Yana rang qo‘shish (rasm va razmerlari bilan)',
        addColAcc: '➕ Yana rang qo‘shish (rasm va soni bilan)',
        specsShoes: '🏷 Oyoq kiyim xarakteristikalari (18 ta tayyor + o‘zingiz yozing)',
        specsAcc: '🏷 Aksessuar xarakteristikalari (12 ta tayyor + o‘zingiz yozing)'
      },
      en: {
        shoes: '👟 Footwear', acc: '👜 Accessory (No Size)', accSized: '🪢 Accessory (Sized)',
        colShoes: '🎨 Select Color → Upload Photo → Set Sizes & Quantities',
        colAcc: '🎨 Select Color → Upload Photo → Set Stock Quantity (pcs)',
        colAccSized: '🎨 Select Color → Upload Photo → Set Sizes & Quantities (pcs)',
        addColShoes: '➕ Add Another Color (with photos & sizes)',
        addColAcc: '➕ Add Another Color (with photos & quantity)',
        specsShoes: '🏷 Footwear Specifications (18 ready + custom)',
        specsAcc: '🏷 Accessory Specifications (12 ready + custom)'
      }
    }[l];

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setTxt('pfTypeShoesLbl', L.shoes);
    setTxt('pfTypeAccLbl', L.acc);
    setTxt('pfTypeAccSizedLbl', L.accSized);
    setTxt('pfColorBuilderLabel', pt === 'accessory' ? L.colAcc : pt === 'accessory_sized' ? L.colAccSized : L.colShoes);
    setTxt('pfAddAnotherColorBtn', pt === 'accessory' ? L.addColAcc : L.addColShoes);
    setTxt('pfSpecsLabel', pt === 'shoes' ? L.specsShoes : L.specsAcc);
  }

  function syncPfSectionFieldsVisibility() {
    const pt = getPfProductType();
    const isAcc = pt !== 'shoes';
    const unsized = pt === 'accessory';

    const showSizeChart = !!document.getElementById('pfShowSizeChart')?.checked;
    const showMat = !!document.getElementById('pfShowMaterial')?.checked;
    const showSole = !!document.getElementById('pfShowSole')?.checked;
    const showDeliv = !!document.getElementById('pfShowDelivery')?.checked;
    const showStore = !!document.getElementById('pfShowStore')?.checked;

    const sizeToggleEl = document.getElementById('pfShowSizeChart');
    const sizeToggleWrap = sizeToggleEl ? sizeToggleEl.closest('label, .pf-toggle-item, .form-check') : null;
    if (sizeToggleWrap) {
      sizeToggleWrap.style.opacity = unsized ? '0.45' : '1';
      sizeToggleWrap.style.pointerEvents = unsized ? 'none' : '';
    }
    if (unsized && sizeToggleEl) sizeToggleEl.checked = false;

    const setVis = (id, visible) => {
      const el = document.getElementById(id);
      if (el) el.style.display = visible ? '' : 'none';
    };

    setVis('pfSizeStdGroup', !unsized && showSizeChart);
    setVis('pfDimFieldsGroup', isAcc);
    setVis('pfMatFieldsGroup', showMat);
    setVis('pfSoleFieldsGroup', showSole);
    setVis('pfDelivFieldsGroup', showDeliv);
    setVis('pfStoreFieldsGroup', showStore);
  }

  function normalizeColorsForType(targetType) {
    if (!Array.isArray(state.pfColors)) state.pfColors = [];
    state.pfColors.forEach(col => {
      if (!Array.isArray(col.sizes)) col.sizes = [];
      if (targetType === 'accessory') {
        const existingNoSize = col.sizes.find(s => isNoSizeToken(s.size));
        const totalQty = col.sizes.reduce((sum, s) => sum + Math.max(0, Number(s.qty ?? s.physical_qty ?? 0)), 0);
        const totalInit = col.sizes.reduce((sum, s) => sum + Math.max(0, Number(s.initial_qty ?? s.qty ?? 0)), 0);
        const totalSold = col.sizes.reduce((sum, s) => sum + Math.max(0, Number(s.sold_qty ?? 0)), 0);
        const qFinal = col.sizes.length ? totalQty : 5;
        col.sizes = [{
          variant_id: existingNoSize?.variant_id || col.sizes[0]?.variant_id || null,
          size: ONE_SIZE_TOKEN,
          qty: qFinal,
          initial_qty: Math.max(qFinal, totalInit || qFinal),
          sold_qty: totalSold,
          marketing_low_stock: !!(existingNoSize?.marketing_low_stock || col.marketing_low_stock)
        }];
      } else if (targetType === 'shoes') {
        const real = col.sizes.filter(s => !isNoSizeToken(s.size));
        if (!real.length) {
          col.sizes = [
            { size: '40', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
            { size: '41', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
            { size: '42', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }
          ];
        } else {
          col.sizes = real;
        }
      } else if (targetType === 'accessory_sized') {
        const real = col.sizes.filter(s => !isNoSizeToken(s.size));
        if (!real.length) {
          col.sizes = [
            { size: '110', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
            { size: '115', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
            { size: '120', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }
          ];
        } else {
          col.sizes = real;
        }
      }
    });
  }

  function setPfProductType(type, keepToggles = false) {
    const pt = (type === 'accessory' || type === 'accessory_sized') ? type : 'shoes';
    const hidden = document.getElementById('pfProductType');
    if (hidden) hidden.value = pt;

    document.querySelectorAll('#pfProductTypeSwitch button').forEach(btn => {
      const dt = btn.dataset.type || '';
      const oc = btn.getAttribute('onclick') || '';
      const isMatch = dt ? dt === pt : oc.includes(`'${pt}'`);
      btn.classList.toggle('active', isMatch);
    });

    if (!keepToggles) {
      const isShoes = pt === 'shoes';
      const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = !!v; };
      setChk('pfShowSizeChart', isShoes);
      setChk('pfShowMaterial', true);
      setChk('pfShowSole', isShoes);
      setChk('pfShowDelivery', true);
      setChk('pfShowStore', true);
    }

    normalizeColorsForType(pt);
    localizePfProductTypeLabels();
    syncPfSectionFieldsVisibility();
    renderPfColorsList();
    renderPfSpecsPicker();
  }

  // ================= 1. COLOR BUILDER & SPECS OVERRIDES =================
  function buildDefaultSizesForActiveType() {
    const pt = getPfProductType();
    if (pt === 'accessory') {
      return [{ size: ONE_SIZE_TOKEN, qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }];
    }
    if (pt === 'accessory_sized') {
      return [
        { size: '110', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
        { size: '115', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
        { size: '120', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }
      ];
    }
    return [
      { size: '40', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
      { size: '41', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false },
      { size: '42', qty: 5, initial_qty: 5, sold_qty: 0, marketing_low_stock: false }
    ];
  }

  window.addPfColor = function (paletteIdx) {
    const base = COLOR_PALETTE[paletteIdx];
    if (!base) return;
    state.pfColors.push({
      ...base,
      gallery: [],
      marketing_low_stock: false,
      in_stock: true,
      sizes: buildDefaultSizesForActiveType()
    });
    renderPfColorsList();
  };

  window.addCustomPfColor = function () {
    const hex = document.getElementById('pfCustomColorHex')?.value || '#4A5568';
    const nameInp = document.getElementById('pfCustomColorName');
    const name = (nameInp?.value || '').trim();
    if (!name) {
      showToast('Rang nomini yozing / Введите название цвета');
      return;
    }
    state.pfColors.push({
      hex, ru: name, uz: name, en: name,
      gallery: [],
      marketing_low_stock: false,
      in_stock: true,
      sizes: buildDefaultSizesForActiveType()
    });
    if (nameInp) nameInp.value = '';
    renderPfColorsList();
  };

  const _origRenderPfColorsList = window.renderPfColorsList;
  window.renderPfColorsList = function () {
    const pt = getPfProductType();
    if (pt === 'shoes') {
      _origRenderPfColorsList();
      return;
    }

    const wrap = document.getElementById('pfColorsList');
    if (!wrap) return;
    const l = state.lang || 'ru';
    const unit = getUnitLabel(pt, l);

    if (!state.pfColors || state.pfColors.length === 0) {
      const emptyTxt = l === 'uz'
        ? 'Hali rang tanlanmagan. Yuqoridagi ranglardan birini bosing — rasm va ombordagi sonni kiritish oynasi ochiladi.'
        : l === 'en'
        ? 'No colors selected yet. Pick a color above to upload photos and set stock quantity.'
        : 'Цвет ещё не выбран. Выберите цвет выше — откроется загрузка фото и ввод остатка на складе.';
      wrap.innerHTML = `<div class="form-hint" style="padding:10px;border-radius:12px;background:var(--bg-surface-alt);">${emptyTxt}</div>`;
      return;
    }

    const photoHint = l === 'uz' ? '1. Shu rang rasmlari (kamera yoki galereya):' : l === 'en' ? '1. Photos of this color:' : '1. Фото этого цвета (камера или галерея):';
    const qtyLbl = l === 'uz' ? `2. Ombordagi soni (${unit}):` : l === 'en' ? `2. Stock quantity (${unit}):` : `2. Количество на складе (${unit}):`;
    const szHint = l === 'uz' ? `2. O‘lchamlarni tanlang va sonini (${unit}) kiriting:` : l === 'en' ? `2. Select sizes & enter quantity (${unit}):` : `2. Выберите размеры и укажите количество (${unit}):`;
    const lowOnTxt = l === 'uz' ? 'Rang: Kam qoldi ON' : l === 'en' ? 'Color: Low Stock ON' : 'Цвет: Мало ON';
    const lowOffTxt = l === 'uz' ? 'Rang: Kam qoldi' : l === 'en' ? 'Color: Low Stock' : 'Цвет: Мало';

    wrap.innerHTML = state.pfColors.map((c, cIdx) => {
      const cName = getColorName(c);
      const gallery = Array.isArray(c.gallery) ? c.gallery : [];
      if (!Array.isArray(c.sizes) || !c.sizes.length) c.sizes = buildDefaultSizesForActiveType();

      const photosHtml = gallery.map((item, pIdx) => {
        const url = typeof item === 'string' ? item : (item?.url || '');
        return `<div class="cb-media-thumb"><img src="${escapeHtml(url)}" alt="" /><button type="button" class="media-prev-del" onclick="removeColorGalleryPhoto(${cIdx}, ${pIdx})">✕</button></div>`;
      }).join('');

      let stockSectionHtml = '';
      if (pt === 'accessory') {
        const s0 = c.sizes[0] || { size: ONE_SIZE_TOKEN, qty: 0 };
        stockSectionHtml = `
          <div>
            <div class="form-hint" style="margin-bottom:6px;">${qtyLbl}</div>
            <div class="cb-acc-qty-row">
              <div style="display:flex;align-items:center;gap:8px;">
                <strong style="font-size:13.5px;">📦 ${l === 'uz' ? 'Jami qoldiq' : l === 'en' ? 'Stock' : 'Остаток'} (${unit})</strong>
              </div>
              <div class="qty-stepper">
                <button type="button" class="qty-step-btn" onclick="stepColorSizeQty(${cIdx}, 0, -1)">−</button>
                <input type="number" class="qty-step-input" min="0" value="${Number(s0.qty) || 0}" onchange="setColorSizeQty(${cIdx}, 0, this.value)" />
                <button type="button" class="qty-step-btn" onclick="stepColorSizeQty(${cIdx}, 0, 1)">+</button>
              </div>
            </div>
          </div>`;
      } else {
        const selectedSet = new Set(c.sizes.map(s => String(s.size)));
        const chipsHtml = ACC_SIZES_PRESET.map(sz => {
          const active = selectedSet.has(String(sz));
          return `<button type="button" class="size-chip ${active ? 'active' : ''}" style="padding:4px 8px;font-size:12px;min-width:38px;" onclick="toggleColorSizeChip(${cIdx}, '${sz}')">${sz}</button>`;
        }).join('');
        const rowsHtml = c.sizes.map((sItem, sIdx) => `
          <div class="cb-size-row">
            <div style="display:flex;align-items:center;gap:8px;">
              <strong style="font-size:13.5px;min-width:36px;">${escapeHtml(sItem.size)}</strong>
              <button type="button" class="btn-mini ${sItem.marketing_low_stock ? 'gold' : ''}" style="padding:3px 8px;font-size:11px;" onclick="toggleSizeMarketingFlag(${cIdx}, ${sIdx})">
                🔥 ${sItem.marketing_low_stock ? 'ON' : 'Kam'}
              </button>
            </div>
            <div class="qty-stepper">
              <button type="button" class="qty-step-btn" onclick="stepColorSizeQty(${cIdx}, ${sIdx}, -1)">−</button>
              <input type="number" class="qty-step-input" min="0" value="${Number(sItem.qty) || 0}" onchange="setColorSizeQty(${cIdx}, ${sIdx}, this.value)" />
              <button type="button" class="qty-step-btn" onclick="stepColorSizeQty(${cIdx}, ${sIdx}, 1)">+</button>
            </div>
          </div>`).join('');

        stockSectionHtml = `
          <div>
            <div class="form-hint" style="margin-bottom:5px;">${szHint}</div>
            <div class="sizes-picker" style="margin-bottom:8px;">${chipsHtml}</div>
            <div style="display:flex;gap:6px;margin-bottom:8px;">
              <input type="text" id="cb-custom-sz-${cIdx}" class="form-input" style="padding:6px 10px;font-size:12px;max-width:170px;" placeholder="Boshqa (85, 135, XXL)..." />
              <button type="button" class="btn-mini" onclick="addCustomSizeToColor(${cIdx})">+ ${l === 'uz' ? 'O‘lcham' : l === 'en' ? 'Size' : 'Размер'}</button>
            </div>
            <div class="cb-size-rows">${rowsHtml || '<span class="form-hint">—</span>'}</div>
          </div>`;
      }

      return `
        <div class="color-builder-card">
          <div class="color-builder-head">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="color-swatch-inline" style="width:20px;height:20px;background:${escapeHtml(c.hex)};"></span>
              <strong style="font-size:14.5px;">${escapeHtml(cName)}</strong>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" class="btn-mini ${c.marketing_low_stock ? 'gold' : ''}" onclick="toggleColorMarketingFlag(${cIdx})">🔥 ${c.marketing_low_stock ? lowOnTxt : lowOffTxt}</button>
              <button type="button" class="btn-mini danger" onclick="removePfColor(${cIdx})">🗑</button>
            </div>
          </div>
          <div>
            <div class="form-hint" style="margin-bottom:5px;">${photoHint}</div>
            <div class="cb-media-strip">
              ${photosHtml}
              <label class="cb-add-photo-btn">
                <span style="font-size:18px;">📷</span><span>+ Rasm</span>
                <input type="file" accept="image/*" multiple style="display:none;" onchange="handleColorPhotoUpload(${cIdx}, this.files)" />
              </label>
            </div>
          </div>
          ${stockSectionHtml}
        </div>`;
    }).join('');
  };

  function getActiveSpecsCatalog() {
    return getPfProductType() === 'shoes' ? SHOE_SPECS_CATALOG : CABANI_ACC_SPECS_CATALOG;
  }

  window.renderPfSpecsPicker = function () {
    const mount = document.getElementById('pfSpecsPicker');
    const customMount = document.getElementById('pfCustomSpecsList');
    if (!mount) return;

    const cleanSpecs = (state.pfSpecs || []).filter(s => !(s && s._cabani_meta === true));
    const catalog = getActiveSpecsCatalog();
    const selectedKeys = cleanSpecs.filter(s => s && s.key).map(s => s.key);

    mount.innerHTML = catalog.map(sp => {
      const active = selectedKeys.includes(sp.key);
      const label = sp[state.lang] || sp.uz || sp.ru;
      return `<button type="button" class="spec-pick-btn ${active ? 'active' : ''}" onclick="toggleReadySpec('${sp.key}')">${SPEC_SVG_ICONS[sp.icon] || SPEC_SVG_ICONS.check}<span>${escapeHtml(label)}</span></button>`;
    }).join('');

    if (customMount) {
      const customs = cleanSpecs.filter(s => !s.key);
      customMount.innerHTML = customs.map((sp, i) => {
        const label = typeof sp === 'string' ? sp : (sp[state.lang] || sp.uz || sp.ru || sp.label || '');
        const iconKey = (sp && sp.icon && SPEC_SVG_ICONS[sp.icon]) ? sp.icon : detectAutoSpecIcon(label);
        return `<span class="spec-chip">${SPEC_SVG_ICONS[iconKey] || SPEC_SVG_ICONS.check}<span>${escapeHtml(label)}</span><button type="button" style="margin-left:4px;color:var(--danger);font-weight:700;" onclick="removeCustomSpec(${i})">✕</button></span>`;
      }).join('');
    }
  };

  window.toggleReadySpec = function (key) {
    if (!Array.isArray(state.pfSpecs)) state.pfSpecs = [];
    const idx = state.pfSpecs.findIndex(s => s && s.key === key);
    if (idx > -1) {
      state.pfSpecs.splice(idx, 1);
    } else {
      const found = getActiveSpecsCatalog().find(x => x.key === key) || SHOE_SPECS_CATALOG.find(x => x.key === key);
      if (found) state.pfSpecs.push({ ...found });
    }
    renderPfSpecsPicker();
  };

  window.autoTranslateExtraSections = async function () {
    showToast('🌐 Tarjima qilinmoqda...');
    await Promise.all([
      autoTranslateTriplet('pfDimRu', 'pfDimUz', 'pfDimEn'),
      autoTranslateTriplet('pfMatRu', 'pfMatUz', 'pfMatEn'),
      autoTranslateTriplet('pfSoleRu', 'pfSoleUz', 'pfSoleEn'),
      autoTranslateTriplet('pfDelivRu', 'pfDelivUz', 'pfDelivEn'),
      autoTranslateTriplet('pfStoreRu', 'pfStoreUz', 'pfStoreEn')
    ]);
    showToast('✅ Barcha bo‘limlar tarjima qilindi!');
  };

  // ================= 2. OPEN MODAL, SAVE WITH _cabani_meta & PRODUCTS LIST =================
  const _origOpenProductFormModal = window.openProductFormModal;
  window.openProductFormModal = function (prodId = null) {
    _origOpenProductFormModal(prodId);

    const p = prodId ? (state.allProducts || []).find(x => x.id === prodId) : null;
    const meta = p ? getProductMeta(p) : {
      product_type: 'shoes',
      show_size_chart: true,
      show_material: true,
      show_sole: true,
      show_delivery: true,
      show_store: true,
      dim_ru: '',
      dim_uz: '',
      dim_en: ''
    };

    state.pfSpecs = (state.pfSpecs || []).filter(s => !(s && s._cabani_meta === true));

    const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = !!v; };
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };

    setChk('pfShowSizeChart', meta.show_size_chart);
    setChk('pfShowMaterial', meta.show_material);
    setChk('pfShowSole', meta.show_sole);
    setChk('pfShowDelivery', meta.show_delivery);
    setChk('pfShowStore', meta.show_store);
    setVal('pfDimRu', meta.dim_ru);
    setVal('pfDimUz', meta.dim_uz);
    setVal('pfDimEn', meta.dim_en);

    setPfProductType(meta.product_type, true);
  };

  const _origSaveProductFromForm = window.saveProductFromForm;
  window.saveProductFromForm = async function () {
    const pt = getPfProductType();

    // .cb-acc-qty-row ichidagi sonlarni state.pfColors ga o'qib olish
    if (pt === 'accessory') {
      document.querySelectorAll('#pfColorsList .color-builder-card').forEach((cardEl, cIdx) => {
        const inp = cardEl.querySelector('.cb-acc-qty-row .qty-step-input');
        if (inp && state.pfColors[cIdx]) {
          const parsed = Math.max(0, parseInt(inp.value, 10) || 0);
          if (!Array.isArray(state.pfColors[cIdx].sizes) || !state.pfColors[cIdx].sizes.length) {
            state.pfColors[cIdx].sizes = [{ size: ONE_SIZE_TOKEN, qty: parsed, initial_qty: parsed, sold_qty: 0, marketing_low_stock: false }];
          } else {
            state.pfColors[cIdx].sizes[0].size = ONE_SIZE_TOKEN;
            state.pfColors[cIdx].sizes[0].qty = parsed;
            state.pfColors[cIdx].sizes[0].initial_qty = Math.max(Number(state.pfColors[cIdx].sizes[0].initial_qty) || 0, parsed);
          }
        }
      });
    }

    const metaObj = {
      _cabani_meta: true,
      product_type: pt,
      show_size_chart: pt === 'accessory' ? false : !!document.getElementById('pfShowSizeChart')?.checked,
      show_material: !!document.getElementById('pfShowMaterial')?.checked,
      show_sole: !!document.getElementById('pfShowSole')?.checked,
      show_delivery: !!document.getElementById('pfShowDelivery')?.checked,
      show_store: !!document.getElementById('pfShowStore')?.checked,
      dim_ru: (document.getElementById('pfDimRu')?.value || '').trim(),
      dim_uz: (document.getElementById('pfDimUz')?.value || '').trim(),
      dim_en: (document.getElementById('pfDimEn')?.value || '').trim()
    };

    const cleanSpecs = (state.pfSpecs || []).filter(s => !(s && s._cabani_meta === true));
    state.pfSpecs = [...cleanSpecs, metaObj];

    try {
      await _origSaveProductFromForm();
    } finally {
      if (document.getElementById('productFormModal')?.classList.contains('open')) {
        state.pfSpecs = (state.pfSpecs || []).filter(s => !(s && s._cabani_meta === true));
      }
    }
  };

  window.renderAdminProducts = function () {
    const mount = document.getElementById('adminProductsList');
    if (!mount) return;
    const q = (document.getElementById('admProdSearch')?.value || '').trim().toLowerCase();
    const list = (state.allProducts || []).filter(p =>
      !q || `${p.name_ru || ''} ${p.name_uz || ''} ${p.name_en || ''} ${p.article || ''}`.toLowerCase().includes(q)
    );
    if (!list.length) {
      mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:20px;">Пусто / Bo‘sh</p>`;
      return;
    }

    const l = state.lang || 'ru';
    const viewsTitle = l === 'uz' ? 'Ko‘rilganlar soni' : l === 'en' ? 'Product views' : 'Просмотры товара';

    mount.innerHTML = list.map(p => {
      const firstM = (Array.isArray(p.media) && p.media[0]) || null;
      const firstColImg = (!firstM && Array.isArray(p.colors))
        ? (p.colors.find(c => Array.isArray(c.gallery) && c.gallery[0])?.gallery?.[0] || '') : '';
      const isAcc = isAccessoryProduct(p);
      const unsized = isUnsizedAccessory(p);
      const unit = getUnitLabel(p, l);
      const thumb = firstM
        ? (firstM.type === 'video'
          ? `<div style="display:flex;align-items:center;justify-content:center;height:100%;background:#0B192C;color:#fff;">▶</div>`
          : `<img src="${escapeHtml(firstM.url)}" alt="" />`)
        : firstColImg
        ? `<img src="${escapeHtml(typeof firstColImg === 'string' ? firstColImg : firstColImg.url)}" alt="" />`
        : `<div style="display:flex;align-items:center;justify-content:center;height:100%;">${isAcc ? '👜' : '👟'}</div>`;

      const title = getLoc(p, 'name');
      const viewsCnt = Number(p.views_count) || 0;
      const totQty = getProductTotalAvailable(p);
      const dimTxt = getProductDimText(p);

      let metaSub = '';
      if (unsized) {
        metaSub = `👜 ${totQty !== null ? `${totQty} ${unit}` : (l === 'uz' ? 'Aksessuar' : 'Аксессуар')}${dimTxt ? ` • 📐 ${escapeHtml(dimTxt)}` : ''}`;
      } else {
        const cleanSizes = (p.sizes || []).filter(s => !isNoSizeToken(s));
        metaSub = cleanSizes.length ? cleanSizes.join(', ') : (totQty !== null ? `${totQty} ${unit}` : '—');
      }

      return `
        <div class="admin-item-row" style="opacity:${p.is_active === false ? '0.55' : '1'};">
          <div class="admin-item-thumb">${thumb}</div>
          <div class="admin-item-info">
            <div class="admin-item-title">
              ${escapeHtml(title)}
              ${p.article ? `<span style="color:var(--text-muted);font-size:11.5px;">(${escapeHtml(p.article)})</span>` : ''}
              <span class="adm-views-pill" title="${viewsTitle}">👁 ${viewsCnt}</span>
            </div>
            <div class="admin-item-sub">
              <strong>${formatPrice(p.price)}</strong>
              ${p.discount_percent ? `<span style="color:var(--danger);font-weight:700;margin-left:5px;">-${p.discount_percent}%</span>` : ''}
              • ${metaSub}
            </div>
          </div>
          <div class="admin-item-actions">
            <button type="button" class="btn-mini" onclick="openProductFormModal('${p.id}')">✏️</button>
            <button type="button" class="btn-mini" onclick="toggleProductActive('${p.id}', ${p.is_active === false})">${p.is_active === false ? '👁' : '🙈'}</button>
            <button type="button" class="btn-mini danger" onclick="deleteProduct('${p.id}')">🗑</button>
          </div>
        </div>`;
    }).join('');
  };

  Object.assign(window, {
    getPfProductType,
    setPfProductType,
    syncPfSectionFieldsVisibility,
    localizePfProductTypeLabels
  });
})();

// ============================================================================
// CABANI SHOES — admin_v3_2.js (4-BOSQICH, 2/2-QISM)
// admin_v3_1.js DAN KEYIN ulanadi.
// Atomik Ombor, Buyurtmalar, Tezkor Ombor, Chat Xarid Taklifi, CSV Eksport (v3).
// ============================================================================

(function () {
  function formatOrderSpecClean(rawSpec, colorName, prodObj) {
    const parts = String(rawSpec || '').split('|').map(x => x.trim()).filter(Boolean);
    const szPart = parts[0] || '';
    const colPart = colorName || parts[1] || '';
    const cleanSz = formatSizeDisplay(szPart, prodObj);
    if (cleanSz && colPart) return `${cleanSz} | ${colPart}`;
    if (cleanSz) return cleanSz;
    if (colPart) return colPart;
    return '—';
  }

  // ================= 1. ATOMIC INVENTORY ENGINE (UNSIZED & LEGACY SAFE) =================
  window.applyInventoryDeltaToProduct = async function (productId, colorHint, sizeHint, deltaQty, moveType, unitPriceVal, noteText) {
    const p = (state.allProducts || []).find(x => x.id === productId);
    if (!p) return { ok: false, error: 'Mahsulot topilmadi' };

    const unsized = isUnsizedAccessory(p);
    const szTarget = String(sizeHint || '').split('|')[0].trim();
    const colTarget = String(colorHint || (String(sizeHint || '').split('|')[1] || '')).trim().toLowerCase();

    const cols = (Array.isArray(p.colors) && p.colors.length > 0)
      ? JSON.parse(JSON.stringify(p.colors))
      : [{
          id: 'col_' + p.id + '_0',
          hex: '#111111',
          ru: 'Основной', uz: 'Asosiy', en: 'Default',
          in_stock: true,
          sizes: unsized
            ? [{ size: ONE_SIZE_TOKEN, qty: 5, initial_qty: 5, sold_qty: 0 }]
            : (p.sizes || [40, 41, 42, 43]).map(s => ({ size: String(s), qty: 5, initial_qty: 5, sold_qty: 0 }))
        }];

    let matchedColorObj = null;
    if (colTarget) {
      matchedColorObj = cols.find((c, idx) => {
        const cid = String(c.id || ('col_' + p.id + '_' + idx)).toLowerCase();
        if (cid === colTarget) return true;
        return [c.ru, c.uz, c.en, c.name].some(n => n && String(n).trim().toLowerCase() === colTarget);
      });
    }
    if (!matchedColorObj) matchedColorObj = cols[0];

    if (!Array.isArray(matchedColorObj.sizes) || matchedColorObj.sizes.length === 0) {
      matchedColorObj.sizes = unsized
        ? [{ size: ONE_SIZE_TOKEN, qty: 5, initial_qty: 5, sold_qty: 0 }]
        : (p.sizes || [40, 41, 42, 43]).map(s => ({ size: String(s), qty: 5, initial_qty: 5, sold_qty: 0 }));
    }

    let matchedSizeObj = null;
    if (unsized || isNoSizeToken(szTarget)) {
      matchedSizeObj = matchedColorObj.sizes.find(s => isNoSizeToken(s.size)) || matchedColorObj.sizes[0];
    } else {
      matchedSizeObj = matchedColorObj.sizes.find(s => String(s.size).trim() === szTarget);
      if (!matchedSizeObj && szTarget) {
        matchedSizeObj = {
          size: szTarget,
          qty: deltaQty < 0 ? Math.abs(deltaQty) : 0,
          initial_qty: deltaQty < 0 ? Math.abs(deltaQty) : 0,
          sold_qty: 0
        };
        matchedColorObj.sizes.push(matchedSizeObj);
      } else if (!matchedSizeObj) {
        matchedSizeObj = matchedColorObj.sizes[0];
      }
    }

    const prevQty = Math.max(0, Number(matchedSizeObj.qty ?? matchedSizeObj.physical_qty ?? 0));
    const nextQty = Math.max(0, prevQty + deltaQty);
    matchedSizeObj.qty = nextQty;

    if (deltaQty > 0 && (moveType === 'restock' || moveType === 'initial')) {
      matchedSizeObj.initial_qty = Math.max(nextQty, (Number(matchedSizeObj.initial_qty) || prevQty) + deltaQty);
    } else if (deltaQty > 0 && moveType === 'order_cancel_return') {
      matchedSizeObj.sold_qty = Math.max(0, (Number(matchedSizeObj.sold_qty) || 0) - deltaQty);
    } else if (deltaQty < 0) {
      matchedSizeObj.sold_qty = Math.max(0, (Number(matchedSizeObj.sold_qty) || 0) + Math.abs(deltaQty));
    }

    const availSizesSet = new Set();
    cols.forEach(c => {
      const colSum = (c.sizes || []).reduce((sum, s) => {
        const q = Math.max(0, Number(s.qty ?? s.physical_qty ?? 0));
        if (q > 0) availSizesSet.add(isNoSizeToken(s.size) ? String(s.size) : (Number(s.size) || s.size));
        return sum + q;
      }, 0);
      c.in_stock = colSum > 0;
    });

    const allKnownSizes = [...availSizesSet];
    const { error: prodErr } = await db.from('products').update({
      colors: cols,
      sizes: allKnownSizes.length > 0 ? allKnownSizes : (p.sizes || [])
    }).eq('id', p.id);
    if (prodErr) return { ok: false, error: prodErr.message };

    try {
      const dbVar = (state.productVariants || []).find(v =>
        v.product_id === p.id &&
        (!matchedColorObj.id || v.color_id === matchedColorObj.id) &&
        (unsized ? isNoSizeToken(v.size) : String(v.size) === String(matchedSizeObj.size))
      ) || (state.productVariants || []).find(v => v.product_id === p.id && (unsized ? isNoSizeToken(v.size) : String(v.size) === String(matchedSizeObj.size)));

      if (dbVar && /^[0-9a-f-]{36}$/i.test(String(dbVar.id))) {
        await db.from('product_variants').update({
          physical_qty: nextQty,
          initial_qty: matchedSizeObj.initial_qty || nextQty,
          sold_qty: matchedSizeObj.sold_qty || 0
        }).eq('id', dbVar.id);
      }
    } catch (_) {}

    const unitCost = Number(p.cost_price) || 0;
    const unitSell = Number(unitPriceVal) || Number(p.price) || 0;
    const totalProfit = (deltaQty < 0) ? ((unitSell - unitCost) * Math.abs(deltaQty)) : 0;
    const colNameLabel = matchedColorObj.uz || matchedColorObj.ru || matchedColorObj.name || '';
    const logSizeStr = unsized ? '' : String(matchedSizeObj.size || '');

    try {
      await db.from('stock_movements').insert([{
        product_id: p.id,
        product_name: p.name_ru || p.name_uz || 'CABANI',
        color_name: colNameLabel,
        size: logSizeStr,
        change_qty: deltaQty,
        movement_type: moveType === 'order_cancel_return' ? 'adjustment' : moveType,
        unit_cost: unitCost,
        unit_price: unitSell,
        profit: totalProfit,
        admin_name: state.currentAdminName || 'Admin',
        note: noteText || ''
      }]);
    } catch (_) {}

    return {
      ok: true, prevQty, nextQty,
      size: logSizeStr, colorName: colNameLabel,
      unitCost, unitSell, totalProfit
    };
  };

  // ================= 2. ADMIN ORDERS LIST & DECISION OVERRIDES =================
  window.renderAdminOrders = function () {
    const mount = document.getElementById('adminOrdersList');
    if (!mount) return;
    const l = state.lang || 'ru';
    const O = {
      ru: {
        empty: 'Пока нет заказов', confirm: '✅ Подтвердить', ship: '🚚 В пути',
        reject: '❌ Отклонить', noteBtn: '📝 Прим.', by: 'Админ', reason: 'Комментарий / Причина',
        st: { new: '🟡 Новый', contacted: '🔵 Связались', shipping: '🚚 В пути', sold: '🟢 Подтверждён', cancelled: '🔴 Отклонён' }
      },
      uz: {
        empty: 'Hali buyurtmalar yo‘q', confirm: '✅ Tasdiqlash', ship: '🚚 Yo‘lda',
        reject: '❌ Rad etish', noteBtn: '📝 Izoh', by: 'Admin', reason: 'Izoh / Sabab',
        st: { new: '🟡 Yangi', contacted: '🔵 Bog‘lanildi', shipping: '🚚 Yo‘lda', sold: '🟢 Tasdiqlandi', cancelled: '🔴 Rad etildi' }
      },
      en: {
        empty: 'No orders yet', confirm: '✅ Confirm', ship: '🚚 In Transit',
        reject: '❌ Reject', noteBtn: '📝 Note', by: 'Admin', reason: 'Note / Reason',
        st: { new: '🟡 New', contacted: '🔵 Contacted', shipping: '🚚 In Transit', sold: '🟢 Confirmed', cancelled: '🔴 Rejected' }
      }
    }[l];

    if (!state.orders || !state.orders.length) {
      mount.innerHTML = `<p class="form-hint" style="text-align:center;padding:18px;">${O.empty}</p>`;
      return;
    }
    const isOwner = state.adminRole === 'owner';

    mount.innerHTML = state.orders.map(o => {
      const dt = new Date(o.created_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
      const revDt = o.reviewed_at ? new Date(o.reviewed_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
      const p = (state.allProducts || []).find(x => x.id === o.product_id);
      const isAcc = p ? isAccessoryProduct(p) : isNoSizeToken(String(o.selected_size || '').split('|')[0]);
      const unit = getUnitLabel(p || (isAcc ? 'accessory' : 'shoes'), l);

      const rawSpec = String(o.selected_size || '').split('|');
      const colName = (o.color_name || rawSpec[1] || '').trim();
      let colHex = '#111111';
      let thumbUrl = (p?.media?.[0]?.url) || '';
      if (p && Array.isArray(p.colors)) {
        const mc = p.colors.find(c => [c.ru, c.uz, c.en, c.name].some(n => n && n.toLowerCase() === colName.toLowerCase())) || p.colors[0];
        if (mc) {
          colHex = mc.hex || '#111111';
          if (Array.isArray(mc.gallery) && mc.gallery[0]) {
            thumbUrl = typeof mc.gallery[0] === 'string' ? mc.gallery[0] : (mc.gallery[0].url || thumbUrl);
          }
        }
      }
      const pTitle = p ? (getLoc(p, 'name') || o.product_name) : (o.product_name || '—');
      const cleanSpec = formatOrderSpecClean(o.selected_size, o.color_name, p);

      return `
        <div class="admin-item-row" style="${o.status === 'sold' ? 'border-color:rgba(30,126,83,0.45);' : o.status === 'cancelled' ? 'border-color:rgba(201,59,59,0.45);' : ''}">
          <div class="admin-item-thumb">${thumbUrl ? `<img src="${escapeHtml(thumbUrl)}" alt="" />` : `<div style="display:flex;align-items:center;justify-content:center;height:100%;">${isAcc ? '👜' : '👟'}</div>`}</div>
          <div class="admin-item-info">
            <div class="admin-item-title">${escapeHtml(pTitle)} ${o.article ? `(${escapeHtml(o.article)})` : ''}</div>
            ${o.customer_name || o.customer_phone || o.customer_address ? `
              <div style="font-size:12.5px;font-weight:600;color:var(--accent-gold);display:flex;flex-wrap:wrap;gap:6px;">
                ${o.customer_name ? `<span>👤 ${escapeHtml(o.customer_name)}</span>` : ''}
                ${o.customer_phone ? `<span>📞 <a href="tel:${escapeHtml(o.customer_phone)}">${escapeHtml(o.customer_phone)}</a></span>` : ''}
                ${o.customer_address ? `<span>📍 ${escapeHtml(o.customer_address)}</span>` : ''}
              </div>` : ''}
            ${o.customer_note ? `<div style="font-size:11.5px;color:var(--text-secondary);">💬 ${escapeHtml(o.customer_note)}</div>` : ''}
            <div class="admin-item-sub" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              ${colName ? `<span class="color-swatch-inline" style="width:12px;height:12px;background:${escapeHtml(colHex)};"></span>` : ''}
              <span>${isAcc ? '🎨' : '📏🎨'} ${escapeHtml(cleanSpec)} (<strong>${o.qty || 1} ${unit}</strong>)</span>
              <span>• 💰 <strong>${formatPrice(o.price)}</strong>${isOwner && o.status === 'sold' ? ` • <strong style="color:var(--success);">+${Number(o.profit || 0).toLocaleString('ru-RU')}</strong>` : ''} • 🕒 ${dt}</span>
            </div>
            <div style="font-size:12px;font-weight:700;margin-top:2px;">${O.st[o.status] || o.status}</div>
          </div>
          <div class="admin-item-actions">
            ${o.status !== 'sold' ? `<button type="button" class="btn-mini success" onclick="handleAdminOrderDecision('${o.id}', 'sold')">${O.confirm}</button>` : ''}
            ${o.status !== 'shipping' && o.status !== 'sold' ? `<button type="button" class="btn-mini" onclick="handleAdminOrderDecision('${o.id}', 'shipping')">${O.ship}</button>` : ''}
            ${o.status !== 'cancelled' ? `<button type="button" class="btn-mini danger" onclick="handleAdminOrderDecision('${o.id}', 'cancelled')">${O.reject}</button>` : ''}
            <button type="button" class="btn-mini" onclick="handleAdminOrderDecision('${o.id}', 'note_only')">${O.noteBtn}</button>
            <button type="button" class="btn-mini danger" onclick="deleteOrder('${o.id}')">🗑</button>
          </div>
          ${(o.confirmed_by || o.admin_note) ? `
          <div class="order-audit-footer">
            ${o.confirmed_by ? `<div>👤 <strong>${O.by}:</strong> ${escapeHtml(o.confirmed_by)} ${revDt ? `(${revDt})` : ''}</div>` : ''}
            ${o.admin_note ? `<div style="color:${o.status === 'cancelled' ? 'var(--danger)' : 'var(--text-primary)'};">📝 <strong>${O.reason}:</strong> ${escapeHtml(o.admin_note)}</div>` : ''}
          </div>` : ''}
        </div>`;
    }).join('');
  };

  // ================= 3. WAREHOUSE LIST, MOVEMENTS & QUICK MODAL =================
  const _origRenderWarehouseAll = window.renderWarehouseAll;
  window.renderWarehouseAll = function () {
    _origRenderWarehouseAll();
    const cleanDomNoSize = (rootId) => {
      const root = document.getElementById(rootId);
      if (!root) return;
      root.querySelectorAll('strong').forEach(el => {
        if (isNoSizeToken(el.textContent)) {
          const prev = el.previousSibling;
          if (prev && prev.nodeType === 3) prev.nodeValue = prev.nodeValue.replace(/\s*•\s*$/, '');
          el.textContent = '';
        }
      });
    };
    cleanDomNoSize('whOutOfStockList');
    cleanDomNoSize('whLowStockList');
  };

  const _origRenderWarehouseProducts = window.renderWarehouseProducts;
  window.renderWarehouseProducts = function () {
    _origRenderWarehouseProducts();
    const mount = document.getElementById('warehouseProductsList');
    if (!mount) return;
    const l = state.lang || 'ru';
    const stockTxt = l === 'uz' ? '📦 Omborda' : l === 'en' ? '📦 Stock' : '📦 Остаток';
    mount.querySelectorAll('.wh-mini-row strong').forEach(el => {
      const tStr = String(el.textContent || '');
      if (/\b(ONE_SIZE|Количество)\b/i.test(tStr)) {
        el.textContent = stockTxt;
      }
    });
  };

  const _origRenderStockMovements = window.renderStockMovements;
  window.renderStockMovements = function () {
    _origRenderStockMovements();
    const tbody = document.getElementById('whMovementsBody');
    if (!tbody) return;
    tbody.querySelectorAll('span').forEach(sp => {
      if (/\b(ONE_SIZE|Количество)\b/i.test(sp.textContent || '')) {
        sp.textContent = sp.textContent.replace(/\s*•\s*(ONE_SIZE|Количество)/gi, '').replace(/\b(ONE_SIZE|Количество)\b/gi, '').trim();
      }
    });
  };

  const _origOnQwhProductChange = window.onQwhProductChange;
  window.onQwhProductChange = function () {
    _origOnQwhProductChange();
    syncQuickWhForProductType();
  };

  const _origOnQwhColorChange = window.onQwhColorChange;
  window.onQwhColorChange = function () {
    _origOnQwhColorChange();
    syncQuickWhForProductType();
  };

  function syncQuickWhForProductType() {
    const pid = document.getElementById('qwhProductSelect')?.value;
    const p = (state.allProducts || []).find(x => x.id === pid);
    if (!p) return;

    const l = state.lang || 'ru';
    const unsized = isUnsizedAccessory(p);
    const isAcc = isAccessoryProduct(p);
    const unit = getUnitLabel(p, l);

    const szGroup = document.getElementById('qwhSizeGroup');
    const sSel = document.getElementById('qwhSizeSelect');
    const qtyLbl = document.getElementById('qwhQtyLabel');

    if (qtyLbl) {
      qtyLbl.textContent = l === 'uz'
        ? `🔢 Miqdori (${unit})`
        : l === 'en' ? `🔢 Quantity (${unit})` : `🔢 Количество (${unit})`;
    }

    if (unsized) {
      if (szGroup) szGroup.style.display = 'none';
      if (sSel) {
        const colVal = document.getElementById('qwhColorSelect')?.value || '';
        const colId = colVal.startsWith('id:') ? colVal.slice(3) : null;
        const st = getAccessoryColorStock(p, colId);
        sSel.innerHTML = `<option value="${ONE_SIZE_TOKEN}">${st !== null ? st : 0} ${unit}</option>`;
        sSel.value = ONE_SIZE_TOKEN;
      }
      const prevCard = document.getElementById('qwhVisualPreviewCard');
      if (prevCard) {
        const colVal = document.getElementById('qwhColorSelect')?.value || '';
        const colId = colVal.startsWith('id:') ? colVal.slice(3) : null;
        const st = getAccessoryColorStock(p, colId);
        prevCard.querySelectorAll('span').forEach(sp => {
          if ((sp.textContent || '').includes('📏')) {
            sp.innerHTML = `• 📦 <strong>${l === 'uz' ? 'Qoldiq' : l === 'en' ? 'Stock' : 'Остаток'}: ${st !== null ? st : 0} ${unit}</strong>`;
          }
        });
      }
    } else {
      if (szGroup) szGroup.style.display = '';
      if (isAcc && sSel) {
        const opts = Array.from(sSel.options).filter(o => !isNoSizeToken(o.value));
        if (opts.length !== sSel.options.length) {
          sSel.innerHTML = opts.map(o => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.textContent)}</option>`).join('');
        }
      }
    }
  }

  // ================= 4. CHAT PURCHASE OFFER MODAL OVERRIDES =================
  const _origOnAdmOfferProdChange = window.onAdmOfferProdChange;
  window.onAdmOfferProdChange = function () {
    _origOnAdmOfferProdChange();
    syncOfferModalForProductType();
  };

  const _origOnAdmOfferColChange = window.onAdmOfferColChange;
  window.onAdmOfferColChange = function () {
    _origOnAdmOfferColChange();
    syncOfferModalForProductType();
  };

  function syncOfferModalForProductType() {
    const pid = document.getElementById('admOfferProdSel')?.value;
    const p = (state.allProducts || []).find(x => x.id === pid);
    if (!p) return;

    const l = state.lang || 'ru';
    const unsized = isUnsizedAccessory(p);
    const isAcc = isAccessoryProduct(p);
    const szGrp = document.getElementById('admOfferSizeGroup');
    const szSel = document.getElementById('admOfferSizeSel');
    const priceLbl = document.getElementById('admOfferPriceLabel');

    if (priceLbl) {
      priceLbl.textContent = isAcc
        ? (l === 'uz' ? '💰 1 dona narxi (so‘m)' : l === 'en' ? '💰 Price per pc (UZS)' : '💰 Цена за 1 шт. (сум)')
        : (l === 'uz' ? '💰 1 juft narxi (so‘m)' : l === 'en' ? '💰 Price per pair (UZS)' : '💰 Цена за 1 пару (сум)');
    }

    if (unsized) {
      if (szGrp) szGrp.style.display = 'none';
      if (szSel) {
        szSel.innerHTML = `<option value="${ONE_SIZE_TOKEN}">—</option>`;
        szSel.value = ONE_SIZE_TOKEN;
      }
    } else {
      if (szGrp) szGrp.style.display = '';
      if (szSel) {
        const cleanOpts = Array.from(szSel.options).filter(o => !isNoSizeToken(o.value));
        if (cleanOpts.length && cleanOpts.length !== szSel.options.length) {
          szSel.innerHTML = cleanOpts.map(o => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.textContent)}</option>`).join('');
        }
      }
    }
  }

  window.confirmSendAdminOffer = async function () {
    const tid = state.adminActiveThreadId;
    const pid = document.getElementById('admOfferProdSel')?.value;
    const p = (state.allProducts || []).find(x => x.id === pid);
    if (!tid || !p) return;

    const unsized = isUnsizedAccessory(p);
    const colId = document.getElementById('admOfferColSel')?.value || null;
    const colSel = document.getElementById('admOfferColSel');
    const colName = colSel?.selectedOptions?.[0]?.textContent || '';
    const rawSz = document.getElementById('admOfferSizeSel')?.value || '';
    const sizeVal = unsized ? '' : formatSizeDisplay(rawSz, p);
    const qtyVal = Math.max(1, parseInt(document.getElementById('admOfferQtyInp')?.value, 10) || 1);
    const priceVal = Number(document.getElementById('admOfferPriceInp')?.value) || Number(p.price) || 0;
    const offerText = (document.getElementById('admOfferTextInp')?.value || '').trim();

    const photoUrl = getExactColorPhotoUrl(p, colId, colName);
    const offerCard = {
      type: 'purchase_offer',
      productType: getProductMeta(p).product_type,
      status: 'pending',
      id: p.id,
      productId: p.id,
      title: p.name_ru || p.name_uz || 'CABANI',
      title_uz: p.name_uz || p.name_ru || 'CABANI',
      article: p.article || '',
      colorId: colId,
      color: colName === '—' ? '' : colName,
      size: sizeVal,
      qty: qtyVal,
      price: priceVal,
      photo: photoUrl
    };

    await pushAutomatedChatNotice(
      tid, 'admin', state.currentAdminName || 'Admin',
      offerText || '🛍 Предложение к покупке',
      offerCard
    );

    closeAdminOfferModal();
    await loadAdminChatMessages(tid);
    await loadAdminChatThreads(true);
    showToast(state.lang === 'uz' ? '✅ Xarid taklifi mijozga yuborildi!' : '✅ Предложение отправлено клиенту!');
  };

  // ================= 5. CSV EXPORTS & LOCALIZATION HOOK =================
  function csvCellV3(val) {
    const s = val === null || val === undefined ? '' : String(val);
    return /[",\n\r;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function downloadCsvV3(filename, headers, rows) {
    const content = '\uFEFF' + [headers.map(csvCellV3).join(','), ...rows.map(r => r.map(csvCellV3).join(','))].join('\r\n');
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function stampV3() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  window.exportWarehouseCsv = async function () {
    if (!state.allProducts.length) await fetchStorefrontData();
    syncVariantsFromProductsJson();
    const isOwner = state.adminRole === 'owner';
    const headers = ['Mahsulot', 'Turi', 'Artikul', 'Rang', 'Razmer', 'Birlik', 'Qoldiq', 'Sotilgan', 'Tannarx (so‘m)', 'Sotuv narxi (so‘m)'];
    const rows = [];

    state.allProducts.forEach(p => {
      const pName = p.name_uz || p.name_ru || p.name_en || '—';
      const isAcc = isAccessoryProduct(p);
      const typeLbl = isAcc ? 'Aksessuar' : 'Oyoq kiyim';
      const unit = getUnitLabel(p, 'uz');
      const cost = isOwner ? (Number(p.cost_price) || 0) : '';
      const sell = Number(p.price) || 0;
      const pVars = (state.productVariants || []).filter(v => v.product_id === p.id);
      if (pVars.length > 0) {
        pVars.forEach(v => {
          const c = (state.productColors || []).find(x => x.id === v.color_id);
          const szClean = formatSizeDisplay(v.size, p) || '—';
          rows.push([pName, typeLbl, p.article || '', c ? (c.name_uz || c.name_ru || '') : '', szClean, unit, Number(v.physical_qty) || 0, Number(v.sold_qty) || 0, cost, sell]);
        });
      } else {
        const cNames = (Array.isArray(p.colors) && p.colors.length) ? p.colors.map(c => c.uz || c.ru || c.name || '').join(' / ') : '—';
        const cleanSizes = (Array.isArray(p.sizes) ? p.sizes : []).map(s => formatSizeDisplay(s, p)).filter(Boolean);
        (cleanSizes.length ? cleanSizes : ['—']).forEach(sz => {
          rows.push([pName, typeLbl, p.article || '', cNames, sz, unit, '', 0, cost, sell]);
        });
      }
    });

    if (!rows.length) { showToast('Eksport uchun ma’lumot topilmadi'); return; }
    downloadCsvV3(`cabani-ombor-${stampV3()}.csv`, headers, rows);
    showToast('📥 Ombor hisoboti (CSV) yuklab olindi!');
  };

  window.exportOrdersCsv = async function () {
    if (!state.orders.length) await loadAdminOrders();
    const isOwner = state.adminRole === 'owner';
    const stMap = { new: 'Yangi', contacted: 'Bog‘lanildi', shipping: 'Yo‘lda', sold: 'Sotildi', cancelled: 'Bekor qilindi' };
    const headers = ['Sana', 'Mahsulot', 'Artikul', 'Rang / Razmer', 'Miqdor', 'Birlik', 'Narx (so‘m)', 'Jami (so‘m)', 'Foyda (so‘m)', 'Manba', 'Holat', 'Admin'];
    const rows = state.orders.map(o => {
      const dt = o.created_at ? new Date(o.created_at).toLocaleString('ru-RU', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
      const p = (state.allProducts || []).find(x => x.id === o.product_id);
      const qty = Math.max(1, Number(o.qty) || 1);
      const price = Number(o.price) || 0;
      const unit = getUnitLabel(p || (isNoSizeToken(String(o.selected_size || '').split('|')[0]) ? 'accessory' : 'shoes'), 'uz');
      const spec = formatOrderSpecClean(o.selected_size, o.color_name, p);
      return [
        dt, o.product_name || '—', o.article || '', spec, qty, unit, price, price * qty,
        isOwner ? (Number(o.profit) || 0) : '', o.source === 'offline' ? 'Oflayn' : 'Onlayn',
        stMap[o.status] || o.status || '', o.confirmed_by || ''
      ];
    });
    if (!rows.length) { showToast('Buyurtmalar ro‘yxati bo‘sh'); return; }
    downloadCsvV3(`cabani-buyurtmalar-${stampV3()}.csv`, headers, rows);
    showToast('📥 Buyurtmalar hisoboti (CSV) yuklab olindi!');
  };

  const _origApplyExactAdminLocalization = window.applyExactAdminLocalization;
  window.applyExactAdminLocalization = function () {
    _origApplyExactAdminLocalization();
    if (typeof window.localizePfProductTypeLabels === 'function') window.localizePfProductTypeLabels();
  };
})();

// ============================================================================
// CABANI SHOES — 4_admin_panel.js FINAL POLISH PATCH (v3.3)
// ============================================================================
(function () {
  // 1. Omborda prompt oynalaridan ONE_SIZE yozuvini tozalash
  const _origPromptRestock = window.promptWarehouseRestock;
  if (typeof _origPromptRestock === 'function') {
    window.promptWarehouseRestock = function (variantId, label) {
      const cleanLabel = String(label || '').replace(/\s*\bONE_SIZE\b/gi, '').trim();
      return _origPromptRestock.call(this, variantId, cleanLabel);
    };
  }

  const _origPromptOfflineSale = window.promptOfflineSale;
  if (typeof _origPromptOfflineSale === 'function') {
    window.promptOfflineSale = function (variantId, defaultPrice, label) {
      const cleanLabel = String(label || '').replace(/\s*\bONE_SIZE\b/gi, '').trim();
      return _origPromptOfflineSale.call(this, variantId, defaultPrice, cleanLabel);
    };
  }

  // 2. Buyurtma tasdiqlashda aksessuarlar uchun "dona / шт." birligi va toza matn
  window.handleAdminOrderDecision = async function (orderId, decision) {
    const ord = (state.orders || []).find(o => o.id === orderId);
    if (!ord) return;
    const l = state.lang || 'ru';
    const qty = Math.max(1, Number(ord.qty) || 1);
    const p = (state.allProducts || []).find(x => x.id === ord.product_id);
    const isAcc = p ? isAccessoryProduct(p) : isNoSizeToken(String(ord.selected_size || '').split('|')[0]);
    const unitLoc = getUnitLabel(p || (isAcc ? 'accessory' : 'shoes'), l);
    const unitRu = getUnitLabel(p || (isAcc ? 'accessory' : 'shoes'), 'ru');

    let adminNote = ord.admin_note || '';
    let unitPrice = Number(ord.price || 0);
    let nextStatus = decision === 'note_only' ? (ord.status || 'new') : decision;

    if (decision === 'sold') {
      const promptLbl = l === 'uz'
        ? `✅ Buyurtmani tasdiqlash (${qty} ${unitLoc})\n1 ${unitLoc}ning sotilgan narxini tasdiqlang (so‘m):`
        : l === 'en'
        ? `✅ Confirm order (${qty} ${unitLoc})\nConfirm unit price per 1 ${isAcc ? 'pc' : 'pair'} (UZS):`
        : `✅ Подтверждение заказа (${qty} ${unitLoc})\nПодтвердите цену за 1 ${isAcc ? 'шт.' : 'пару'} (сум):`;
      const prStr = prompt(promptLbl, String(unitPrice));
      if (prStr === null) return;
      unitPrice = Number(String(prStr).replace(/[^0-9.]/g, '')) || unitPrice;
    } else if (decision === 'cancelled') {
      const reason = prompt(l === 'uz' ? 'Rad etish sababini yozing:' : l === 'en' ? 'Enter rejection reason:' : 'Укажите причину отказа:', adminNote);
      if (reason === null) return;
      adminNote = reason.trim() || 'Причина не указана';
    } else if (decision === 'shipping') {
      const note = prompt(l === 'uz' ? 'Yetkazib berish izohi:' : l === 'en' ? 'Delivery note:' : 'Комментарий по доставке:', adminNote || 'Заказ в пути');
      if (note === null) return;
      adminNote = note.trim();
    } else if (decision === 'note_only') {
      const note = prompt(l === 'uz' ? 'Admin izohi:' : l === 'en' ? 'Admin note:' : 'Комментарий админа:', adminNote);
      if (note === null) return;
      adminNote = note.trim();
    }

    const adminName = state.currentAdminName || 'Admin';
    const prevStatus = ord.status;
    const wasSold = prevStatus === 'sold';
    const unitCost = Number(p?.cost_price) || 0;
    const calcProfit = nextStatus === 'sold' ? ((unitPrice - unitCost) * qty) : 0;

    if (!wasSold && nextStatus === 'sold' && p) {
      const invRes = await applyInventoryDeltaToProduct(
        p.id,
        ord.color_name || ord.color_id,
        ord.selected_size,
        -qty,
        'online_sale',
        unitPrice,
        `Onlayn buyurtma tasdiqlandi (${ord.customer_name || 'Mijoz'})`
      );
      if (!invRes.ok) {
        showToast('❌ Ombor yangilashda xato: ' + invRes.error);
        return;
      }
    }

    if (wasSold && nextStatus !== 'sold' && p) {
      await applyInventoryDeltaToProduct(
        p.id,
        ord.color_name || ord.color_id,
        ord.selected_size,
        qty,
        'order_cancel_return',
        unitPrice,
        'Buyurtma bekor qilindi — qoldiq omborga qaytarildi'
      );
    }

    let ordUpdated = false;
    try {
      const rpcRes = await db.rpc('admin_decide_order', {
        p_order_id: orderId,
        p_status: nextStatus,
        p_price: unitPrice,
        p_profit: calcProfit,
        p_admin_name: adminName,
        p_admin_note: adminNote
      });
      if (!rpcRes.error) ordUpdated = true;
    } catch (_) {}

    if (!ordUpdated) {
      await db.from('orders').update({
        status: nextStatus,
        price: unitPrice,
        profit: calcProfit,
        confirmed_by: adminName,
        admin_note: adminNote,
        reviewed_at: new Date().toISOString()
      }).eq('id', orderId).then(() => {}, () => {});
    }

    const cleanSpec = String(ord.selected_size || '').replace(/\bONE_SIZE\s*\|\s*/gi, '').replace(/\bONE_SIZE\b/gi, '').trim();
    const decRu = nextStatus === 'sold' ? '✅ ПОДТВЕРДИЛ' : nextStatus === 'shipping' ? '🚚 В ПУТИ' : nextStatus === 'cancelled' ? '❌ ОТКЛОНИЛ' : '📝 ИЗМЕНИЛ ПРИМЕЧАНИЕ';
    if (typeof window.logAdminAudit === 'function') {
      await window.logAdminAudit(
        'order_decision',
        'orders',
        orderId,
        `${decRu}: ${ord.product_name}${cleanSpec ? ` (${cleanSpec})` : ''} × ${qty} ${unitRu} — ${(unitPrice * qty).toLocaleString('ru-RU')} сум${adminNote ? ` | ${adminNote}` : ''}`,
        { prev_status: prevStatus, prev_price: ord.price },
        { status: nextStatus, price: unitPrice, profit: calcProfit, admin_note: adminNote }
      );
    }

    db.rpc('send_telegram_order', {
      p_text: `🔔 <b>Контроль заказов:</b>\n👤 <b>Админ:</b> ${escapeHtml(adminName)}\n📌 <b>Действие:</b> ${decRu}\n👟 <b>Товар:</b> ${escapeHtml(ord.product_name)}${cleanSpec ? ` (${escapeHtml(cleanSpec)})` : ''}\n💰 <b>Сумма:</b> ${(unitPrice * qty).toLocaleString('ru-RU')} сум` +
        (adminNote ? `\n📝 <b>Причина/Прим.:</b> ${escapeHtml(adminNote)}` : '')
    }).then(() => {}, () => {});

    if (ord.device_id && decision !== 'note_only' && nextStatus !== prevStatus && typeof pushAutomatedChatNotice === 'function') {
      try {
        const { data: th } = await db.from('chat_threads').select('customer_lang').eq('device_id', ord.device_id).maybeSingle();
        const T = getOrderChatNoticeTemplates(th?.customer_lang || 'ru');
        const totalSumStr = (unitPrice * qty).toLocaleString('ru-RU');
        const title = ord.product_name || 'CABANI';
        let autoMsg = '';
        if (nextStatus === 'sold') autoMsg = T.confirmed(title, cleanSpec, totalSumStr);
        else if (nextStatus === 'shipping') autoMsg = T.shipping(title, cleanSpec, adminNote);
        else if (nextStatus === 'cancelled') autoMsg = T.rejected(title, cleanSpec, adminNote);
        if (autoMsg) {
          await pushAutomatedChatNotice(ord.device_id, 'admin', adminName || 'CABANI SHOES', autoMsg, null);
        }
      } catch (_) {}
    }

    await fetchStorefrontData();
    syncVariantsFromProductsJson();
    await Promise.all([loadAdminOrders(), loadStockMovements()]);
    renderAllAdminViews();
    renderWarehouseAll();
    renderProducts();
    if (state.adminRole === 'owner' && typeof window.loadControlCenter === 'function') window.loadControlCenter();

    const msgToast = nextStatus === 'sold'
      ? (l === 'uz'
        ? `✅ Tasdiqlandi! Ombordan -${qty} ${unitLoc} ayrildi va tushumga +${(unitPrice * qty).toLocaleString('ru-RU')} so‘m qo‘shildi!`
        : `✅ Подтверждено! Списано -${qty} ${unitLoc}, выручка +${(unitPrice * qty).toLocaleString('ru-RU')} сум!`)
      : t('savedSuccess');
    showToast(msgToast);
  };

  window.quickConfirmOrder = (orderId) => window.handleAdminOrderDecision(orderId, 'sold');
  window.updateOrderStatus = (id, status) => window.handleAdminOrderDecision(id, status);

  // 3. Nazorat markazidan buyurtmani qaytarishda RPC himoyasini ulash
  const _origRevertAuditAction = window.revertAuditAction;
  window.revertAuditAction = async function (logId) {
    if (state.adminRole !== 'owner') return;
    const log = (state.auditLogs || []).find(x => String(x.id) === String(logId));

    if (log && (log.action_type === 'order_decision' || log.action_type === 'order_status') && log.target_id) {
      if (!confirm('Ushbu buyurtma qarorini 1 klikda asl holiga qaytarmoqchimisiz? (Sotilgan bo‘lsa omborga qaytariladi)')) return;
      showToast('⏳ Buyurtma va ombor qoldig‘i asl holiga qaytarilmoqda...');

      const ord = (state.orders || []).find(o => String(o.id) === String(log.target_id));
      const prevStatus = log.before_data?.prev_status || 'new';
      const prevPrice = Number(log.before_data?.prev_price) || Number(ord?.price) || 0;
      const wasSoldNow = (ord && ord.status === 'sold') || (log.after_data?.status === 'sold');

      if (wasSoldNow && prevStatus !== 'sold' && ord && typeof applyInventoryDeltaToProduct === 'function') {
        const qty = Math.max(1, Number(ord.qty) || 1);
        await applyInventoryDeltaToProduct(
          ord.product_id,
          ord.color_name || ord.color_id,
          ord.selected_size,
          qty,
          'order_cancel_return',
          prevPrice,
          'Nazoratdan buyurtma qaytarildi'
        );
      }

      let revertedViaRpc = false;
      try {
        const rpcRes = await db.rpc('admin_decide_order', {
          p_order_id: log.target_id,
          p_status: prevStatus,
          p_price: prevPrice,
          p_profit: 0,
          p_admin_name: state.currentAdminName || 'Owner',
          p_admin_note: 'Nazoratdan qaytarildi'
        });
        if (!rpcRes.error) revertedViaRpc = true;
      } catch (_) {}

      if (!revertedViaRpc) {
        await db.from('orders').update({
          status: prevStatus,
          price: prevPrice,
          profit: 0
        }).eq('id', log.target_id).then(() => {}, () => {});
      }

      await db.from('admin_audit_logs').update({ is_reverted: true }).eq('id', logId).then(() => {}, () => {});

      if (ord && ord.device_id && typeof pushAutomatedChatNotice === 'function') {
        try {
          const { data: th } = await db.from('chat_threads').select('customer_lang').eq('device_id', ord.device_id).maybeSingle();
          const T = getOrderChatNoticeTemplates(th?.customer_lang || 'ru');
          const cleanSpec = String(ord.selected_size || '').replace(/\bONE_SIZE\s*\|\s*/gi, '').replace(/\bONE_SIZE\b/gi, '').trim();
          await pushAutomatedChatNotice(
            ord.device_id,
            'admin',
            state.currentAdminName || 'CABANI SHOES',
            T.reverted(ord.product_name || 'CABANI', cleanSpec),
            null
          );
        } catch (_) {}
      }

      await fetchStorefrontData();
      syncVariantsFromProductsJson();
      await Promise.all([loadAdminOrders(), loadStockMovements(), loadControlCenter()]);
      renderAllAdminViews();
      renderWarehouseAll();
      renderProducts();
      showToast('✅ Buyurtma va ombor qoldig‘i asl holiga qaytarildi!');
      return;
    }

    return _origRevertAuditAction.call(this, logId);
  };
})();
