// ---------------- بيانات الفعاليات  ----------------
const eventsData = [
  { id: 1, title: "معرض الزهورالدولي بدمشق", date: "2025-10-15", time: "19:00", location: "حديقة تشرين", category: "ثقافة", image: "img/event1.jpg", description: " يشمل عرضًا لأنواع الزهور، مسابقات تنسيق الأزهار، ومحاضرات حول النباتات.", featured: true },
  { id: 2, title: "معرض دمشق الدولي", date: "2025-10-20", time: "08:00", location: "مدينة المعارض", category: "ثقافة", image: "img/event2.jpg", description: "أهم وأقدم معرض تجاري دولي في المنطقة، ويشارك فيه العشرات من الدول والشركات من مختلف أنحاء العالم.", featured: true },
  { id: 3, title: "معرض دمشق الدولي للكتاب", date: "2025-10-25", time: "10:00", location: "المكتبة الوطنية", category: "تعليم", image: "img/event3.jpg", description: "أكبر معرض للكتاب في المنطقة، يضم آلاف العناوين ودور النشر المحلية والعالمية.", featured: true },
  { id: 4, title: "معرض الخط العربي تحت عنوان حروف في وجه الرصاص", date: "2025-10-18", time: "16:00", location: "المكتبة الوطنية", category: "تعليم", image: "img/event4.jpg", description: "حدث مهم يركز على فن الخط العربي، حيث يتنافس الخطاطون المحليون والدوليون في إبداع أعمالهم الفنية باستخدام أنواع مختلفة من الخطوط.", featured: false },
  { id: 5, title: "مهرجان الشام السينمائي", date: "2025-10-22", time: "20:00", location: "دار الأوبرا في دمشق", category: "ترفيه", image: "img/event5.jpg", description: "مهرجان يهتم بالسينما السورية والعربية ويُعرض فيه العديد من الأفلام الوثائقية والروائية القصيرة والطويلة. ", featured: false },
  { id: 6, title: "أمسيات شعرية", date: "2025-10-19", time: "20:00", location: "دار الأوبرا في دمشق", category: "موسيقى", image: "img/event6.jpg", description: " هذه الأمسيات تجمع بين الفن الأدبي والموسيقى والأنغام، مما يجعلها تجربة ثقافية ترفيهية فريدة.", featured: false },
  { id: 7, title: "سباق الماراثون", date: "2025-10-27", time: "15:00", location: "الانطلاق من حديقة تشرين ", category: "رياضة", image: "img/event7.jpg", description: "تمثل حدثًا رياضياً مهماً وفرصة للترابط الاجتماعي، حيث تتيح للمشاركين من جميع الأعمار والقدرات التنافس في بيئة مليئة بالحماس والدعم المجتمعي. ", featured: false },
  { id: 8, title: "بطولات الفروسية", date: "2025-10-26", time: "10:00", location: " ميدان الفروسية في دمشق", category: "رياضة", image: "img/event8.jpg", description: "إحدى الفعاليات الرياضية المميزة التي تُقام في دمشق، وتستقطب جمهورًا واسعًا من محبي الفروسية، الرياضيين، والعائلات. تُعد الفروسية من الرياضات التقليدية في سوريا.", featured: false },
  { id: 9, title: "رحلات ميدانية عائلية", date: "2025-10-19", time: "17:00", location: "دمشق القديمة", category: "ثقافة", image: "img/event9.jpg", description: " فرصة ذهبية لاستكشاف تاريخ المدينة العريق والمشاركة في أنشطة تعليمية و ثقافية ممتعة.", featured: false },
  { id: 10, title: "مهرجان الألعاب المائية", date: "2025-10-30", time: "14:00", location: "منتجع دمر العائلي", category: "ترفيه", image: "img/event10.jpg", description: "تتضمن الفعالية مجموعة من الأنشطة المائية المتنوعة، منها مناطق مخصصة للأطفال مجهزة بمسابح آمنة وألعاب مائية ترفيهية تناسب مختلف الأعمار. كما تُنظّم مسابقات تفاعلية وعروضاً مائية حية تعزز من روح المنافسة والمرح بين أفراد العائلة.", featured: false },
  { id: 11, title: "سباق الدراجات الهوائية", date: "2025-10-21", time: "14:00", location: "الانطلاق من حديقة الجاحظ", category: "رياضة", image: "img/event11.jpg", description: "يهدف إلى تعزيز النشاط الرياضي وتشجيع نمط الحياة الصحي بين المواطنين. يُشرف على السباق فريق من المنظمين المحترفين.", featured: false }
];

// ---------------- وظائف عرض الفعاليات  ----------------
var currentPage = 1;
var pageSize = 6; // عدد العناصر في الصفحة
var paginationContainerId = 'eventsPagination';

// رندر بطاقة فعالية واحدة 
function makeEventCard(event) {
  var wrapper = document.createElement('div');
  wrapper.className = 'col-md-6 col-lg-4 mb-4 event-item';
  wrapper.setAttribute('data-category', event.category);
  wrapper.setAttribute('data-id', event.id);

  var inner = ''
    + '<div class="card h-100 event-card" data-id="' + event.id + '">'
    + '<img src="' + event.image + '" class="card-img-top" alt="' + event.title + '">'
    + '<div class="card-body">'
    + '<span class="badge bg-primary mb-2">' + event.category + '</span>'
    + '<h5 class="card-title">' + event.title + '</h5>'
    + '<p class="card-text">' + (event.description.substring(0, 100)) + '...</p>'
    + '</div>'
    + '<div class="card-footer bg-transparent">'
    + '<div class="d-flex justify-content-between align-items-center">'
    + '<small class="text-muted"><i class="far fa-calendar-alt me-1"></i> ' + event.date + '</small>'
    + '<a href="event.html?id=' + event.id + '" class="btn btn-sm btn-primary">التفاصيل</a>'
    + '</div>'
    + '</div>'
    + '</div>';

  wrapper.innerHTML = inner;
  return wrapper;
}

// عرض جميع الفعاليات 
function displayAllEvents() {
  var eventsContainer = document.getElementById('allEvents');
  if (!eventsContainer) return;

  eventsContainer.innerHTML = '';
  for (var i = 0; i < eventsData.length; i++) {
    var ev = eventsData[i];

    var wrapper = document.createElement('div');
    wrapper.className = 'col-md-6 col-lg-4 mb-4 event-item';
    wrapper.setAttribute('data-category', ev.category);
    wrapper.setAttribute('data-id', ev.id);
    wrapper.setAttribute('data-match', '1'); 

    // محتوى البطاقة
    wrapper.innerHTML = ''
      + '<div class="card h-100 event-card" data-id="' + ev.id + '">'
      + '<img src="' + ev.image + '" class="card-img-top" alt="' + ev.title + '">'
      + '<div class="card-body">'
      + '<span class="badge bg-primary mb-2">' + ev.category + '</span>'
      + '<h5 class="card-title">' + ev.title + '</h5>'
      + '<p class="card-text">' + ev.description.substring(0, 100) + '...</p>'
      + '</div>'
      + '<div class="card-footer bg-transparent">'
      + '<div class="d-flex justify-content-between align-items-center">'
      + '<small class="text-muted"><i class="far fa-calendar-alt me-1"></i> ' + ev.date + '</small>'
      + '<a href="event.html?id=' + ev.id + '" class="btn btn-sm btn-primary">التفاصيل</a>'
      + '</div>'
      + '</div></div>';

    eventsContainer.appendChild(wrapper);
  }

  //  ربط النقر للبطاقات
  var cards = document.querySelectorAll('.event-card');
  for (var ci = 0; ci < cards.length; ci++) {
    (function(card){
      card.addEventListener('click', function(e){
        var target = e.target;
        if (target.tagName.toLowerCase() === 'a') return;
        var id = card.getAttribute('data-id');
        if (id) window.location.href = 'event.html?id=' + id;
      });
    })(cards[ci]);
  }

  // أنشئ الترقيم وطبّقه
  createPaginationControls();
  currentPage = 1;
  applyPagination();
}


// ---------------- الترقيم  ----------------
function createPaginationControls() {
  var existing = document.getElementById(paginationContainerId);
  if (existing) existing.parentNode.removeChild(existing);

  var container = document.createElement('div');
  container.id = paginationContainerId;
  container.style.textAlign = 'center';
  container.style.marginTop = '20px';

  var prev = document.createElement('button');
  prev.id = 'page-prev';
  prev.textContent = 'السابق';
  prev.className = 'btn btn-outline-secondary btn-sm me-2';
  prev.addEventListener('click', function(){
    if (currentPage > 1) {
      currentPage--;
      applyPagination();
    }
  });
  container.appendChild(prev);

  var pagesSpan = document.createElement('span');
  pagesSpan.id = 'pages-numbers';
  container.appendChild(pagesSpan);

  var next = document.createElement('button');
  next.id = 'page-next';
  next.textContent = 'التالي';
  next.className = 'btn btn-outline-secondary btn-sm ms-2';
  next.addEventListener('click', function(){
    var total = getFilteredItems().length;
    var totalPages = Math.max(1, Math.ceil(total / pageSize));
    if (currentPage < totalPages) {
      currentPage++;
      applyPagination();
    }
  });
  container.appendChild(next);

  var eventsContainer = document.getElementById('allEvents');
  if (eventsContainer) eventsContainer.parentNode.insertBefore(container, eventsContainer.nextSibling);

  refreshPaginationNumbers();
}

function refreshPaginationNumbers() {
  var pagesSpan = document.getElementById('pages-numbers');
  if (!pagesSpan) return;
  var total = getFilteredItems().length;
  var totalPages = Math.max(1, Math.ceil(total / pageSize));
  pagesSpan.innerHTML = ' صفحة ' + currentPage + ' من ' + totalPages + ' ';
}

// الحصول على العناصر المطابقة حاليا 
function getFilteredItems() {
  var allItems = Array.prototype.slice.call(document.querySelectorAll('.event-item'));
  var visible = [];
  for (var i = 0; i < allItems.length; i++) {
    var it = allItems[i];
    if (it.getAttribute('data-match') === '1') visible.push(it);
  }
  return visible;
}

function applyPagination() {
  var filtered = getFilteredItems();
  var total = filtered.length;
  var totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (currentPage > totalPages) currentPage = totalPages;
  var start = (currentPage - 1) * pageSize;
  var end = start + pageSize;

  // لإخفاء كل العناصر أولاً
  var allItems = Array.prototype.slice.call(document.querySelectorAll('.event-item'));
  for (var i = 0; i < allItems.length; i++) {
    allItems[i].style.display = 'none';
  }

  // اظهار شريحة الصفحة من العناصر المفلترة
  for (var j = start; j < end && j < filtered.length; j++) {
    filtered[j].style.display = '';
  }

  refreshPaginationNumbers();
}

// إعادة تهيئة الترقيم بعد أي فلتر أو تغيير
function resetToFirstPageAndApply() {
  currentPage = 1;
  applyPagination();
}


// سنعتمد على data-category في عناصر .event-item (ثابت)
function setupCategoryFilters() {
  var buttons = document.querySelectorAll('.category-filter');
  for (var i = 0; i < buttons.length; i++) {
    (function(btn){
      btn.addEventListener('click', function(){
        var category = btn.getAttribute('data-category');
        filterEvents(category);
        // بعد الفلتر نعرض الصفحة الأولى من النتائج
        resetToFirstPageAndApply();
      });
    })(buttons[i]);
  }
}
function filterEvents(category) {
  var items = document.querySelectorAll('.event-item');
  for (var i = 0; i < items.length; i++) {
  var item = items[i];

  // **تخطي عناصر الفعالية البارزة** إذا كانت داخل #featuredEvents
  if (item.closest && item.closest('#featuredEvents')) {
    // اتركها كما هي (دائماً مطابقة)
    item.setAttribute('data-match', '1');
    continue;
  }

  var itemCategory = item.getAttribute('data-category') || '';
  if (category === 'all' || itemCategory === category) {
    item.setAttribute('data-match', '1');
  } else {
    item.setAttribute('data-match', '0');
  }
}

  resetToFirstPageAndApply();
}

// تابع الفلترة الكاملة المستعملة في events.html (تصنيفات، تاريخ، بحث)
function setupEventFilters() {
  var categoryFilter = document.getElementById('categoryFilter');
  var dateFilter = document.getElementById('dateFilter');
  var searchInput = document.getElementById('searchInput');

  if (categoryFilter) categoryFilter.addEventListener('change', filterAllEvents);
  if (dateFilter) dateFilter.addEventListener('change', filterAllEvents);
  if (searchInput) searchInput.addEventListener('keyup', filterAllEvents);
}

function filterAllEvents() {
  var categoryValue = (document.getElementById('categoryFilter') && document.getElementById('categoryFilter').value) || 'all';
  var dateValue = (document.getElementById('dateFilter') && document.getElementById('dateFilter').value) || '';
  var searchValue = (document.getElementById('searchInput') && document.getElementById('searchInput').value.toLowerCase()) || '';

  var items = document.querySelectorAll('.event-item');
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
     if (item.closest && item.closest('#featuredEvents')) {
    item.setAttribute('data-match', '1');
    continue;
  }
    var eventCategory = item.getAttribute('data-category') || '';
    var titleEl = item.querySelector('.card-title');
    var descEl = item.querySelector('.card-text');
    var dateEl = item.querySelector('.card-footer small');
    var eventTitle = titleEl ? titleEl.textContent.toLowerCase() : '';
    var eventDescription = descEl ? descEl.textContent.toLowerCase() : '';
    var eventDate = '';
    if (dateEl) {
      eventDate = dateEl.textContent.split(' ')[0] || '';
    }

    var categoryMatch = (categoryValue === 'all') || (eventCategory === categoryValue);
    var dateMatch = (!dateValue) || (eventDate === dateValue);
    var searchMatch = (!searchValue) || (eventTitle.indexOf(searchValue) !== -1) || (eventDescription.indexOf(searchValue) !== -1);

    if (categoryMatch && dateMatch && searchMatch) {
      item.setAttribute('data-match', '1');
    } else {
      item.setAttribute('data-match', '0');
    }
  }
  resetToFirstPageAndApply();
}

// ---------------- عرض الفعاليات المميزة و الاخيرة ----------------
function displayFeaturedEvents() {
  var featuredEventsContainer = document.getElementById('featuredEvents');
  if (!featuredEventsContainer) return;

  featuredEventsContainer.innerHTML = '';

  // نريد على الصفحة الرئيسية: أول 3 فعاليات (نختار المميزة أولاً ثم نملأ)
  var picked = [];
  // نضيف المميزة أولاً
  for (var i = 0; i < eventsData.length && picked.length < 3; i++) {
    if (eventsData[i].featured) picked.push(eventsData[i]);
  }
  // إذا لم تكفِ المميزة نملأ من غير المميزة
  for (var j = 0; j < eventsData.length && picked.length < 3; j++) {
    if (!eventsData[j].featured && picked.indexOf(eventsData[j]) === -1) picked.push(eventsData[j]);
  }

  // ننشئ البطاقات بصيغة event-item حتى تعمل الفلاتر
  for (var k = 0; k < picked.length; k++) {
    var e = picked[k];
    var wrapper = document.createElement('div');
    wrapper.className = 'col-md-4 mb-4 event-item';
    wrapper.setAttribute('data-category', e.category);
    wrapper.setAttribute('data-id', e.id);
    wrapper.setAttribute('data-match', '1');

    wrapper.innerHTML = ''
      + '<div class="card h-100 event-card" data-id="' + e.id + '">'
      + '<img src="' + e.image + '" class="card-img-top" alt="' + e.title + '">'
      + '<div class="card-body">'
      + '<span class="badge bg-primary navbar mb-2">' + e.category + '</span>'
      + '<h5 class="card-title">' + e.title + '</h5>'
      + '<p class="card-text">' + e.description.substring(0, 100) + '...</p>'
      + '</div>'
      + '<div class="card-footer bg-transparent">'
      + '<small class="text-muted"><i class="far fa-calendar-alt me-1"></i> ' + e.date + ' | <i class="far fa-clock me-1"></i> ' + e.time + '</small>'
      + '<br><small class="text-muted"><i class="fas fa-map-marker-alt me-1"></i> ' + e.location + '</small>'
      + '</div></div>';

    featuredEventsContainer.appendChild(wrapper);
  }

  // ربط نقر
  var cards = featuredEventsContainer.querySelectorAll('.event-card');
  for (var c = 0; c < cards.length; c++) {
    (function(cc){
      cc.addEventListener('click', function(){
        var id = cc.getAttribute('data-id');
        if (id) window.location.href = 'event.html?id=' + id;
      });
    })(cards[c]);
  }
}
function displayLatestEvents() {
  var latestEventsContainer = document.getElementById('latestEvents');
  if (!latestEventsContainer) return;

  latestEventsContainer.innerHTML = '';
  // نعرض هنا آخر 3 عناصر غير بالضرورة مميزة 
  var count = 0;
  for (var i = 0; i < eventsData.length && count < 3; i++) {
    if (!eventsData[i].featured) {
      var e = eventsData[i];
      var wrapper = document.createElement('div');
      wrapper.className = 'col-md-4 mb-4 event-item';
      wrapper.setAttribute('data-category', e.category);
      wrapper.setAttribute('data-id', e.id);
      wrapper.setAttribute('data-match', '1');

      wrapper.innerHTML = ''
        + '<div class="card h-100 event-card" data-id="' + e.id + '">'
        + '<img src="' + e.image + '" class="card-img-top" alt="' + e.title + '">'
        + '<div class="card-body">'
        + '<span class="badge bg-primary navbar mb-2">' + e.category + '</span>'
        + '<h5 class="card-title">' + e.title + '</h5>'
        + '<p class="card-text">' + e.description.substring(0, 100) + '...</p>'
        + '</div>'
        + '<div class="card-footer bg-transparent">'
        + '<small class="text-muted"><i class="far fa-calendar-alt me-1"></i> ' + e.date + ' | <i class="far fa-clock me-1"></i> ' + e.time + '</small>'
        + '<br><small class="text-muted"><i class="fas fa-map-marker-alt me-1"></i> ' + e.location + '</small>'
        + '</div></div>';

      latestEventsContainer.appendChild(wrapper);
      count++;
    }
  }

  var cards = latestEventsContainer.querySelectorAll('.event-card');
  for (var z = 0; z < cards.length; z++) {
    (function(c2){
      c2.addEventListener('click', function(){
        var id = c2.getAttribute('data-id');
        if (id) window.location.href = 'event.html?id=' + id;
      });
    })(cards[z]);
  }
}

// ---------------- صفحة تفاصيل الفعالية ----------------
function displayEventDetails() {
  var urlParams = new URLSearchParams(window.location.search);
  var eventId = urlParams.get('id');
  if (!eventId) {
    var d = document.getElementById('eventDetails');
    if (d) d.innerHTML = '<div class="alert alert-danger">لم يتم العثور على الفعالية المطلوبة.</div>';
    return;
  }
  var ev = null;
  for (var i = 0; i < eventsData.length; i++) if (eventsData[i].id == eventId) ev = eventsData[i];
  if (!ev) {
    var d2 = document.getElementById('eventDetails');
    if (d2) d2.innerHTML = '<div class="alert alert-danger">لم يتم العثور على الفعالية المطلوبة.</div>';
    return;
  }

  var holder = document.getElementById('eventDetails');
  if (!holder) return;

  holder.innerHTML = ''
    + '<div class="row"><div class="col-md-8">'
    + '<img src="' + ev.image + '" class="img-fluid rounded mb-4" alt="' + ev.title + '">'
    + '<h1>' + ev.title + '</h1>'
    + '<div class="d-flex align-items-center mb-3">'
    + '<span class="badge bg-primary me-2">' + ev.category + '</span>'
    + '<span class="text-muted"><i class="far fa-calendar-alt me-1"></i> ' + ev.date + '</span>'
    + '<span class="text-muted ms-3"><i class="far fa-clock me-1"></i> ' + ev.time + '</span>'
    + '<span class="text-muted ms-3"><i class="fas fa-map-marker-alt me-1"></i> ' + ev.location + '</span>'
    + '</div>'
    + '<p>' + ev.description + '</p>'
    + '<div class="d-flex mt-4"><button class="btn btn-primary me-2" id="addToCalendar"><i class="far fa-calendar-plus me-1"></i> أضف إلى التقويم</button>'
    + '<button class="btn btn-outline-primary" id="shareEvent"><i class="fas fa-share-alt me-1"></i> مشاركة</button></div>'
    + '</div><div class="col-md-4">'
    + '<div class="card"><div class="card-header"><h5 class="card-title mb-0">معلومات الفعالية</h5></div><div class="card-body">'
    + '<p><strong>التاريخ:</strong> ' + ev.date + '</p>'
    + '<p><strong>الوقت:</strong> ' + ev.time + '</p>'
    + '<p><strong>المكان:</strong> ' + ev.location + '</p>'
    + '<p><strong>التصنيف:</strong> ' + ev.category + '</p>'
    + '</div></div>'
    + '<div class="card mt-4"><div class="card-header"><h5 class="card-title mb-0">فعاليات ذات صلة</h5></div><div class="card-body"><div class="list-group list-group-flush">'
    + getRelatedEvents(ev.id, ev.category).map(function(rel){
        return '<a href="event.html?id=' + rel.id + '" class="list-group-item list-group-item-action"><div class="d-flex w-100 justify-content-between"><h6 class="mb-1">' + rel.title + '</h6><small>' + rel.date + '</small></div><small class="text-muted">' + rel.location + '</small></a>';
      }).join('')
    + '</div></div></div></div></div>';
  
  document.getElementById('addToCalendar')?.addEventListener('click', function(){ alert('تمت إضافة الفعالية إلى تقويمك'); });
  document.getElementById('shareEvent')?.addEventListener('click', function(){
    try {
      if (navigator.share) {
        navigator.share({ title: ev.title, text: ev.description, url: window.location.href });
      } else {
        alert('مشاركة الرابط: ' + window.location.href);
      }
    } catch (e) { console.log(e); alert('مشاركة غير متاحة'); }
  });
}

function getRelatedEvents(currentEventId, category) {
  var list = [];
  for (var i = 0; i < eventsData.length; i++) {
    if (eventsData[i].id != currentEventId && eventsData[i].category === category) list.push(eventsData[i]);
  }
  return list.slice(0, 3);
}

// ---------------- نموذج الاتصال ----------------
function validateContactForm() {
  var form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var name = (document.getElementById('name') && document.getElementById('name').value.trim()) || '';
    var email = (document.getElementById('email') && document.getElementById('email').value.trim()) || '';
    var message = (document.getElementById('message') && document.getElementById('message').value.trim()) || '';
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var isValid = true;
    var errorMessage = '';

    if (name === '') { isValid = false; errorMessage += 'الاسم مطلوب.<br>'; }
    if (email === '' || !emailRegex.test(email)) { isValid = false; errorMessage += 'البريد الإلكتروني غير صحيح.<br>'; }
    if (message === '') { isValid = false; errorMessage += 'الرسالة مطلوبة.<br>'; }

    if (isValid) {
      var successAlert = '<div class="alert alert-success alert-dismissible fade show" role="alert"><strong>تم الإرسال بنجاح!</strong> شكراً لتواصلك معنا، سنرد عليك في أقرب وقت.<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>';
      document.getElementById('formMessages').innerHTML = successAlert;
      form.reset();
    } else {
      var errorAlert = '<div class="alert alert-danger alert-dismissible fade show" role="alert"><strong>خطأ في الإرسال:</strong><br>' + errorMessage + '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>';
      document.getElementById('formMessages').innerHTML = errorAlert;
    }
  });
}

// ---------------- تأثيرات الظهور وNavbar ----------------
function checkFade() {
  var fadeElements = document.querySelectorAll('.fade-in');
  for (var i = 0; i < fadeElements.length; i++) {
    var element = fadeElements[i];
    var elementTop = element.getBoundingClientRect().top;
    var elementVisible = 150;
    if (elementTop < window.innerHeight - elementVisible) element.classList.add('visible');
  }
}
window.addEventListener('scroll', checkFade);
window.addEventListener('load', checkFade);
window.addEventListener('scroll', function(){
  var navbar = document.querySelector('.navbar');
  if (!navbar) return;
  if (window.scrollY > 50) navbar.classList.add('navbar-scrolled'); else navbar.classList.remove('navbar-scrolled');
});

// ------------------ ترجمة النصوص  ------------------
(function(){
  var AR_TO_EN = {
    "دليل فعاليات دمشق": "Damascus Events Guide",
    "الرئيسية": "Home",
    "الفعاليات": "Events",
    "عن الدليل": "About",
    "اتصل بنا": "Contact",
    "ابحث عن فعالية...": "Search for an event...",
    "الاسم الكامل": "Full Name",
    "البريد الإلكتروني": "Email",
    "الرسالة": "Message",
    "أرسل رسالة": "Send Message",
    "جميع الحقوق محفوظة.": "All rights reserved.",
    "أوقات العمل": "Working Hours",
    "الأحد - الخميس:": "Sunday - Thursday:",
    "8:00 ص - 3:00 م": "8:00 AM - 3:00 PM",
    "الجمعة والسبت:": "Friday - Saturday:",
    "مغلق": "Closed",
    "السابق": "Previous",
    "التالي": "Next",
    "تفاصيل الفعالية": "Event Details",
    "مشاركة": "Share",
    "أضف إلى التقويم": "Add to Calendar",
    "دليل فعاليات دمشق": "Damascus Events Guide",
    "شعار دليل فعاليات دمشق": "Damascus Events Guide Logo",
    "شعار دليل فعاليات المدينة": "City Events Guide Logo",
    "الرئيسية": "Home",
    "الفعاليات": "Events",
    "عن الدليل": "About",
    "اتصل بنا": "Contact",
    "اكتشف الفعاليات القادمة في مدينتك": "Discover upcoming events in your city",
    "دليلك الشامل لأهم الفعاليات الثقافية، الرياضية، الفنية والترفيهية في المدينة": "Your comprehensive guide to the city's top cultural, sports, arts, and entertainment events",
    "استعرض جميع الفعاليات": "Browse all events",
    "فعاليات بارزة هذا الأسبوع": "Featured events this week",
    "تصنيفات سريعة": "Quick categories",
    "الكل": "All",
    "ثقافة": "Culture",
    "رياضة": "Sports",
    "موسيقى": "Music",
    "تعليم": "Education",
    "ترفيه": "Entertainment",
    "أحدث الفعاليات": "Latest events",
    "فريق العمل": "Team",
    "مطور الواجهة الأمامية": "Front-end Developer",
    "مديرة المحتوى": "Content Manager",
    "مصمم جرافيك": "Graphic Designer",
    "مطور الواجهة الخلفية": "Back-end Developer",
    "مبرمج اختبار وتكامل": "Test & Integration Developer",
    "مسؤول عن تصميم وتطوير واجهة المستخدم وتجربة المستخدم.": "Responsible for designing and developing the user interface and experience.",
    "مسؤولة عن جمع المعلومات والتحقق من مدى صحتها.": "Responsible for gathering information and verifying its accuracy.",
    "مسؤول عن الجانب البصري لضمان تناسق الهوية البصرية.": "Responsible for the visual side to ensure consistency of the visual identity.",
    "مسؤول عن اختبار وظائف الموقع، والتأكد من أن جميع الأجزاء تعمل معًا بسلاسة.": "Responsible for testing site functions and ensuring all parts work together smoothly.",
    "مسؤول عن السيرفرات والخدمات المستضيفة للموقع.": "Responsible for servers and hosting services.",
    "روابط سريعة": "Quick Links",
    "تواصل معنا": "Contact Us",
    "البريد الإلكتروني:": "Email:",
    "الهاتف:": "Phone:",
    "© 2025 دليل فعاليات دمشق. جميع الحقوق محفوظة.": "© 2025 Damascus Events Guide. All rights reserved.",
    "جميع الفعاليات": "All Events",
    "ابحث عن فعالية...": "Search for an event...",
    "جميع التصنيفات": "All categories",
    "السابق": "Previous",
    "التالي": "Next",
    "تفاصيل الفعالية": "Event Details",
    "فعالية ثقافية": "Cultural event",
    "فعالية رياضية": "Sporting event",
    "فعالية فنية": "Art event",
    "عن دليل فعاليات المدينة": "About City Events Guide",
    "رؤيتنا": "Our Vision",
    "نطمح أن نصبح أهم نصة لكافة الفعاليات في مدينة دمشق، ونرمي إلى تعزير الثقافة العامة من خلال توفير معلومات دقيقة عن كافة الأحداث في مدينتنا الجميلة.": "We aspire to become your go-to source for all events in Damascus, aiming to enhance public culture by providing accurate information about all happenings in our beautiful city.",
    "رسالتنا": "Our Mission",
    "نسعى إلى تسهيل الوصول للمعلومات المتعلقة بالفعاليات، ودعم المنظمين في الإعلان عن فعالياتهم، وجعل الفعاليات معروفة ومتوفرة للجميع.": "We strive to facilitate access to event-related information, support organizers in promoting their events, and make events known and accessible to all.",
    "سياسات الدليل": "Guide Policies",
    "معايير إضافة الفعاليات": "Event Addition Criteria",
    "يجب أن تكون الفعالية مفتوحة للجمهور أو جزء منها.": "The event must be open to the public or part of it.",
    "يجب أن تكون المعلومات المقدمة دقيقة وكاملة.": "The provided information must be accurate and complete.",
    "يجب أن تلتزم الفعالية بالقوانين والأنظمة المحلية.": "The event must comply with local laws and regulations.",
    "يجب ألا تتعارض الفعالية مع القيم المجتمعية.": "The event must not conflict with community values.",
    "سياسة الخصوصية": "Privacy Policy",
    "نحن نحترم خصوصيتك ونسعى لحماية بياناتك الشخصية. لا نشارك معلوماتك مع أطراف ثالثة دون موافقتك إلا في الحالات التي يتطلبها القانون": "We respect your privacy and strive to protect your personal data. We do not share your information with third parties without your consent except in cases required by law",
    "كيفية إضافة فعالية": "How to Add an Event",
    "اذهب إلى صفحة \"اتصل بنا\".": "Go to the \"Contact Us\" page.",
    "املأ النموذج بالمعلومات المطلوبة.": "Fill out the form with the required information.",
    "أرفق صورة مناسبة للفعالية.": "Attach a suitable image for the event.",
    "سيتم مراجعة طلبك خلال 48 ساعة.": "Your request will be reviewed within 48 hours.",
    "سيتم إعلامك بقبول أو رفض إضافة الفعالية.": "You will be notified of the acceptance or rejection of the event addition.",
    "دليل فعاليات دمشق": "Damascus Events Guide",
    "منصة شاملة للتعريف بجميع الفعاليات والأنشطة في دمشق.": "A comprehensive platform to introduce all events and activities in Damascus.",
    "عبادة الحموي": "Obada Al-Hamwi",
    "تسنيم الحمصي": "Tasneem Al-Homsi",
    "ابراهيم الحصري": "Ibrahim Al-Hosari",
    "حسام طه": "Hussam Taha",
    "محمد قديمي": "Mohammad Qudaymi",
    "التاريخ:": "Date:",
    "الوقت:": "Time:",
    "المكان:": "Location:",
    "التصنيف:": "Category:",
    "التفاصيل": "Details",
    "السابق": "Previous",
    "التالي": "Next",
    "معرض الزهورالدولي بدمشق": "Damascus International Flower Exhibition",
    "حديقة تشرين": "Tishreen Park",
    "ثقافة": "Culture",
    " يشمل عرضًا لأنواع الزهور، مسابقات تنسيق الأزهار، ومحاضرات حول النباتات.": "Includes a display of flower types, flower arrangement competitions, and lectures on plants.",
    "معرض دمشق الدولي": "Damascus International Fair",
    "مدينة المعارض": "Exhibition City",
    "أهم وأقدم معرض تجاري دولي في المنطقة، ويشارك فيه العشرات من الدول والشركات من مختلف أنحاء العالم.": "The most important and oldest international trade fair in the region, with dozens of countries and companies from around the world participating.",
    "معرض دمشق الدولي للكتاب": "Damascus International Book Fair",
    "المكتبة الوطنية": "National Library",
    "أكبر معرض للكتاب في المنطقة، يضم آلاف العناوين ودور النشر المحلية والعالمية.": "The largest book fair in the region, featuring thousands of titles and local and international publishers.",
    "معرض الخط العربي تحت عنوان حروف في وجه الرصاص": "Arabic Calligraphy Exhibition titled 'Letters Against Bullets'",
    "حدث مهم يركز على فن الخط العربي، حيث يتنافس الخطاطون المحليون والدوليون في إبداع أعمالهم الفنية باستخدام أنواع مختلفة من الخطوط.": "An important event focusing on the art of Arabic calligraphy, where local and international calligraphers compete in creating their artworks using different types of scripts.",
    "حدث مهم يركز على فن الخط العربي، حيث يتنافس الخطاطون المحليون والدوليون في إبداع أعمالهم الفنية باست..":"An important event focusing on the art of Arabic calligraphy, where local and international calligraphers compete in creating their artworks using different types of scripts.",
    "مهرجان الشام السينمائي": "Al-Sham Film Festival",
    "مهرجان يهتم بالسينما السورية والعربية ويُعرض فيه العديد من الأفلام الوثائقية والروائية القصيرة والطويلة. ": "A festival that focuses on Syrian and Arab cinema, showcasing many short and feature-length documentaries and narrative films.",
    "مهرجان يهتم بالسينما السورية والعربية ويُعرض فيه العديد من الأفلام الوثائقية والروائية القصيرة والطو...":"A festival that focuses on Syrian and Arab cinema, showcasing many short and feature-length documentaries and narrative films.",
    "أمسيات شعرية": "Poetry Evenings",
    " هذه الأمسيات تجمع بين الفن الأدبي والموسيقى والأنغام، مما يجعلها تجربة ثقافية ترفيهية فريدة.": "These evenings combine literary art, music, and melodies, making it a unique cultural and entertainment experience.",
    "هذه الأمسيات تجمع بين الفن الأدبي والموسيقى والأنغام، مما يجعلها تجربة ثقافية ترفيهية فريدة....":"These evenings combine literary art, music, and melodies, making it a unique cultural and entertainment experience.",
    "سباق الماراثون": "Marathon Race",
    "تمثل حدثًا رياضياً مهماً وفرصة للترابط الاجتماعي، حيث تتيح للمشاركين من جميع الأعمار والقدرات التناف...":"Represents an important sporting event and an opportunity for social bonding, allowing participants of all ages and abilities to compete in an environment full of enthusiasm and community support. ",
    "تمثل حدثًا رياضياً مهماً وفرصة للترابط الاجتماعي، حيث تتيح للمشاركين من جميع الأعمار والقدرات التنافس في بيئة مليئة بالحماس والدعم المجتمعي. ": "Represents an important sporting event and an opportunity for social bonding, allowing participants of all ages and abilities to compete in an environment full of enthusiasm and community support. ",
    "بطولات الفروسية": "Equestrian Championships",
    "إحدى الفعاليات الرياضية المميزة التي تُقام في دمشق، وتستقطب جمهورًا واسعًا من محبي الفروسية، الرياضي...":"One of the distinctive sporting events held in Damascus, attracting a wide audience of equestrian enthusiasts, athletes, and families. Equestrianism is considered one of the traditional sports in Syria.",
    "إحدى الفعاليات الرياضية المميزة التي تُقام في دمشق، وتستقطب جمهورًا واسعًا من محبي الفروسية، الرياضيين، والعائلات. تُعد الفروسية من الرياضات التقليدية في سوريا.": "One of the distinctive sporting events held in Damascus, attracting a wide audience of equestrian enthusiasts, athletes, and families. Equestrianism is considered one of the traditional sports in Syria.",
    "رحلات ميدانية عائلية": "Family Field Trips",
    "فرصة ذهبية لاستكشاف تاريخ المدينة العريق والمشاركة في أنشطة تعليمية و ثقافية ممتعة....":"A golden opportunity to explore the city's rich history and participate in enjoyable educational and cultural activities.",
    " فرصة ذهبية لاستكشاف تاريخ المدينة العريق والمشاركة في أنشطة تعليمية و ثقافية ممتعة.": "A golden opportunity to explore the city's rich history and participate in enjoyable educational and cultural activities.",
    "مهرجان الألعاب المائية": "Water Games Festival",
    "تتضمن الفعالية مجموعة من الأنشطة المائية المتنوعة، منها مناطق مخصصة للأطفال مجهزة بمسابح آمنة وألعاب...": "The event includes a variety of water activities, including areas dedicated to children equipped with safe pools and recreational water games suitable for all ages. Interactive competitions and live water shows are also organized to enhance the spirit of competition and fun among family members.",
    "تتضمن الفعالية مجموعة من الأنشطة المائية المتنوعة، منها مناطق مخصصة للأطفال مجهزة بمسابح آمنة وألعاب مائية ترفيهية تناسب مختلف الأعمار. كما تُنظّم مسابقات تفاعلية وعروضاً مائية حية تعزز من روح المنافسة والمرح بين أفراد العائلة.": "The event includes a variety of water activities, including areas dedicated to children equipped with safe pools and recreational water games suitable for all ages. Interactive competitions and live water shows are also organized to enhance the spirit of competition and fun among family members.",
    "سباق الدراجات الهوائية": "Bicycle Race",
    "يهدف إلى تعزيز النشاط الرياضي وتشجيع نمط الحياة الصحي بين المواطنين. يُشرف على السباق فريق من المنظم...":"Aims to promote physical activity and encourage a healthy lifestyle among citizens. The race is supervised by a team of professional organizers.",
    "يهدف إلى تعزيز النشاط الرياضي وتشجيع نمط الحياة الصحي بين المواطنين. يُشرف على السباق فريق من المنظمين المحترفين.": "Aims to promote physical activity and encourage a healthy lifestyle among citizens. The race is supervised by a team of professional organizers.",
    "اتصل بنا": "Contact Us",
    "نموذج الاتصال": "Contact Form",
    "الاسم الكامل": "Full Name",
    "البريد الإلكتروني": "Email",
    "الرسالة": "Message",
    "أرسل رسالة": "Send Message",
    "جميع الحقوق محفوظة.": "All rights reserved.",
    "أخرى": "Other",
    "وسائل التواصل الاجتماعي": "Social Media",
    "العنوان:": "Address:",
    "الهاتف:": "Phone:",
    "فرص تعاون": "Collaboration Opportunities",
    "إضافة فعالية": "Add an Event",
    "شكوى": "Complaint",
    "مقترح": "Suggestions",
    "استفسار عام": "General Inquiry",
    "الموضوع": "Subject:",
    "دمشق - الميدان - الزاهرة القديمة": "Damascus - Al-Midan - Old Zahira",
    "أوقات العمل": "Working Hours",
    "الأحد - الخميس:": "Sunday - Thursday:",
    "8:00 ص - 3:00 م": "8:00 AM - 3:00 PM",
    "الجمعة والسبت:": "Friday - Saturday:",
    "مغلق": "Closed",
    "إرسال": "Submit",
    "مشاركة": "Share",
    "أضف إلى التقويم": "Add to Calendar",
    "فعاليات ذات صلة": "Related Events",
    "معلومات الفعالية": "Event Information",
    "الانطلاق من حديقة الجاحظ": "Starting from Al-Jahiz Park",
    " صفحة 1 من 2 ": "Page 1 of 2",
    " صفحة 2 من 2 ": "Page 2 of 2",
    "دار الأوبرا في دمشق":"Opera House in Damascus",
  };

  var STORAGE_KEY = 'site_lang';
  var DEFAULT_LANG = 'ar';
  var originalTextNodes = [];
  var originalAttrs = [];

  // جمع كل النصوص النصية (مع تجاهل عناصر الفلتر)
  function getTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [], n;
    while (n = walker.nextNode()) {
      var parentTag = n.parentNode && n.parentNode.nodeName ? n.parentNode.nodeName.toLowerCase() : '';
      if (parentTag === 'script' || parentTag === 'style' || parentTag === 'noscript') continue;
      if (!n.nodeValue || n.nodeValue.trim().length === 0) continue;
      //  تجاهل النصوص داخل عناصر الفلتر لتجنب كسر وظائف الفلترة
      if (n.parentNode && n.parentNode.closest && n.parentNode.closest('#categoryFilter, #dateFilter, #searchInput, #filters')) continue;
      nodes.push(n);
    }
    return nodes;
  }

  function captureOriginals() {
    originalTextNodes = [];
    var nodes = getTextNodes(document.body);
    for (var i = 0; i < nodes.length; i++) {
      originalTextNodes.push({ node: nodes[i], text: nodes[i].nodeValue });
    }

    // السمات: placeholder, alt, title, value 
    originalAttrs = [];
    var all = document.getElementsByTagName('*');
    for (var j = 0; j < all.length; j++) {
      var el = all[j];
      // تجاهل عناصر داخل الفلتر أو عناصر تحتوي data-*
      if (el.closest && el.closest('#categoryFilter, #dateFilter, #searchInput, #filters')) continue;
      if (el.hasAttribute('placeholder')) originalAttrs.push({ el: el, attr: 'placeholder', val: el.getAttribute('placeholder') });
      if (el.hasAttribute('alt')) originalAttrs.push({ el: el, attr: 'alt', val: el.getAttribute('alt') });
      if (el.hasAttribute('title')) originalAttrs.push({ el: el, attr: 'title', val: el.getAttribute('title') });
      // حفظ قيمة value لكن تجنينا ترجمة value لعناصر option (حتى تبقى قيم الفلتر ثابتة)
      if (el.hasAttribute('value')) originalAttrs.push({ el: el, attr: 'value', val: el.getAttribute('value') });
    }
  }

  function translateTextString(str) {
    if (!str) return str;
    var trimmed = str.trim();
    if (AR_TO_EN.hasOwnProperty(trimmed)) {
      var startSpace = str.match(/^\s*/)[0];
      var endSpace = str.match(/\s*$/)[0];
      return startSpace + AR_TO_EN[trimmed] + endSpace;
    }
    return null;
  }

  function applyEnglish() {
    for (var i = 0; i < originalTextNodes.length; i++) {
      var item = originalTextNodes[i];
      var newVal = translateTextString(item.text);
      if (newVal !== null) {
        item.node.nodeValue = newVal;
      } else {
        var t = item.text;
        for (var k in AR_TO_EN) {
          if (AR_TO_EN.hasOwnProperty(k) && t.indexOf(k) !== -1) {
            t = t.split(k).join(AR_TO_EN[k]);
          }
        }
        if (t !== item.text) item.node.nodeValue = t;
      }
    }

    for (var j = 0; j < originalAttrs.length; j++) {
      var a = originalAttrs[j];
      if (!a.el) continue;
      // تجاهل عناصر داخل الفلتر
      if (a.el.closest && a.el.closest('#categoryFilter, #dateFilter, #searchInput, #filters')) continue;
      // لا نغيّر value لعنصر option لأن الفلتر يعتمد على value
      if (a.attr === 'value' && a.el.tagName && a.el.tagName.toLowerCase() === 'option') continue;
      var translated = translateTextString(a.val);
      if (translated !== null) {
        a.el.setAttribute(a.attr, translated);
      } else {
        var tv = a.val;
        for (var m in AR_TO_EN) {
          if (AR_TO_EN.hasOwnProperty(m) && tv.indexOf(m) !== -1) tv = tv.split(m).join(AR_TO_EN[m]);
        }
        if (tv !== a.val) a.el.setAttribute(a.attr, tv);
      }
    }

    // title
    var docTitle = document.title;
    if (AR_TO_EN.hasOwnProperty(docTitle)) document.title = AR_TO_EN[docTitle];
    else {
      for (var tk in AR_TO_EN) {
        if (AR_TO_EN.hasOwnProperty(tk) && docTitle.indexOf(tk) !== -1) {
          document.title = docTitle.split(tk).join(AR_TO_EN[tk]);
          break;
        }
      }
    }

    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }

  function restoreArabic() {
    for (var i2 = 0; i2 < originalTextNodes.length; i2++) {
      var it = originalTextNodes[i2];
      it.node.nodeValue = it.text;
    }
    for (var j2 = 0; j2 < originalAttrs.length; j2++) {
      var a2 = originalAttrs[j2];
      if (!a2.el) continue;
      // لا نعيد قيمة option.value لأنها لم تغير أصلاً
      a2.el.setAttribute(a2.attr, a2.val);
    }
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
  }

  function createLangSwitcher() {
    if (document.getElementById('lang-switcher')) return;
    var container = document.createElement('div');
    container.id = 'lang-switcher';
    container.style.position = 'fixed';
    container.style.top = '10px';
    container.style.right = '10px';
    container.style.zIndex = 9999;
    container.style.fontFamily = 'sans-serif';

    var btn = document.createElement('button');
    btn.id = 'lang-toggle';
    btn.type = 'button';
    btn.style.padding = '6px 10px';
    btn.style.borderRadius = '5px';
    btn.style.border = '1px solid rgba(0,0,0,0.12)';
    btn.style.background = '#ffffff';
    btn.style.cursor = 'pointer';
    btn.style.boxShadow = '0 1px 3px rgba(0,0,0,0.12)';
    btn.style.fontSize = '14px';

    container.appendChild(btn);
    document.body.appendChild(container);

    btn.addEventListener('click', function(){
      var cur = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
      if (cur === 'ar') setLanguage('en'); else setLanguage('ar');
    });
  }

  function refreshLangButton() {
    var btn = document.getElementById('lang-toggle');
    if (!btn) return;
    var cur = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    btn.textContent = (cur === 'ar') ? 'EN' : 'ع';
    btn.title = (cur === 'ar') ? 'Switch to English' : 'التبديل إلى العربية';
  }

    function initTranslation() {
    // نخفي الصفحة مؤقتًا لتقليل وميض النصوص 
    var prevVis = document.documentElement.style.visibility;
    document.documentElement.style.visibility = 'hidden';

    
    try {
      // صفحة الرئيسية
      if (typeof displayFeaturedEvents === 'function' && document.getElementById('featuredEvents')) {
        displayFeaturedEvents();
        if (typeof displayLatestEvents === 'function') displayLatestEvents();
        if (typeof setupCategoryFilters === 'function') setupCategoryFilters();
      }

      // صفحة تفاصيل الفعالية
      if (typeof displayEventDetails === 'function' && document.getElementById('eventDetails')) {
        displayEventDetails();
      }

      // صفحة جميع الفعاليات
      if (typeof displayAllEvents === 'function' && document.getElementById('allEvents')) {
        displayAllEvents();
        if (typeof setupEventFilters === 'function') setupEventFilters();
      }

      // نموذج الاتصال
      if (typeof validateContactForm === 'function') {
        validateContactForm();
      }
    } catch (e) {
      // إذا حدث خطأ في أي دالة عرض لا نوقف التهيئة
      console.warn('Page init warning:', e);
    }

    // =========================
    // 2) الآن نلتقط النصوص والسمات الأصلية(بعد وجود كل العناصر)
    // =========================
    captureOriginals();

    // =========================
    // 3)  ننشئ زر لتبديل اللغة وتطبيق الغة المختارة
    // =========================
    createLangSwitcher();

    var saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) saved = DEFAULT_LANG;

    if (saved === 'en') {
      applyEnglish();
    } else {
      restoreArabic();
    }

    refreshLangButton();

    // =========================
    // 4) بعد تطبيق اللغة: نعيد تطبيق الفلاتر و الترقيم
    //    — من أجل ان نضمن التوافق بين الترجمة وحالة العرض الحالية
    // =========================
    try {
      if (typeof filterAllEvents === 'function') filterAllEvents();
      if (typeof applyPagination === 'function') applyPagination();
    } catch (e2) {
      console.warn('Post-translation reflow warning:', e2);
    }

    // اعادة العرض (أزل الإخفاء) بعد تطبيق التعديلات
    setTimeout(function(){
      document.documentElement.style.visibility = prevVis || '';
    }, 30);
  }


  function setLanguage(lang) {
    if (lang === 'en') { applyEnglish(); localStorage.setItem(STORAGE_KEY, 'en'); }
    else { restoreArabic(); localStorage.setItem(STORAGE_KEY, 'ar'); }
    refreshLangButton();
    // بعد تغيير اللغة نعيد تطبيق الفلاتر و الترقيم من أجل ان تظل النتائج صحيحة
    if (typeof filterAllEvents === 'function') filterAllEvents();
    if (typeof applyPagination === 'function') applyPagination();
  }

  function translateCurrent() {
    captureOriginals();
    var cur = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    if (cur === 'en') applyEnglish(); else restoreArabic();
  }

  document.addEventListener('DOMContentLoaded', function(){
    try { initTranslation(); } catch(e) { console.error('Translator init error', e); createLangSwitcher(); refreshLangButton(); }
  });

  window.myTranslator = { setLanguage: setLanguage, translateCurrent: translateCurrent, getLanguage: function(){ return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG; } };

})(); 
// ----------------------**********-----------------------
