/* Convert. landing page script. Runs offline; makes no network requests. */
{
  const T = {
    tr: {
      title: 'Convert. · Dosyalarını telefonunda dönüştür',
      nav_features: 'Özellikler', nav_privacy: 'Gizlilik', nav_formats: 'Biçimler', nav_get: 'İndir',
      hero_title: 'Dönüştür.<br>Telefonunda.<br>Kimseye göndermeden.',
      hero_lead: 'PDF, Word, fotoğraf, ses ve daha fazlası. Dosyaların telefonundan hiç çıkmaz, internet de gerekmez. Ücretsiz, reklamsız, hesapsız.',
      hero_cta: 'Uygulamayı al', hero_cta2: 'Neden güvenli?',
      pill_ads: 'Reklam yok', pill_acc: 'Hesap yok', pill_off: 'İnternetsiz çalışır',
      demo_where: 'Cihazda · internet gerekmez', demo_ok: 'Hazır ✓',
      pr_title: 'Dosyaların seninle kalır. Bu kadar.',
      pr_sub: 'Çoğu "ücretsiz" dönüştürücü dosyanı bir sunucuya yükler, e-posta ister ya da reklam gösterir. Convert. her işi telefonunun içinde yapar.',
      st_server: 'sunucuya yüklenen dosya', st_ads: 'reklam', st_acc: 'hesap, e-posta, giriş', st_fmt: 'dosya biçimi',
      fl_phone: 'Telefonun', fl_cloud: 'Sunucu yok',
      f1: 'Analitik, izleme ve çerez yok. Bu sayfada da yok.',
      f2: 'Depolama, konum, mikrofon ya da rehber izni istemez.',
      f3: 'Kamera yalnızca belge taramak içindir.',
      f4: 'Dosyalar sadece senin seçtiğin klasöre kaydedilir.',
      f5: 'İstersen parmak izi, yüz ya da PIN ile kilitle.',
      tour_title: 'Gündelik dosya işlerin, tek uygulamada.',
      s1_t: 'Birçok dosyayı birden dönüştür', s1_p: "Sunum PDF'ye, rapor Word'e, tablo CSV'ye. Biri hata verse de diğerleri devam eder.",
      s2_t: 'Kamerayla belge tara', s2_p: 'Kenarlar düzelir, gölgeler silinir, temiz bir PDF çıkar. Yazıyı da cihazda okur (Türkçe ve İngilizce).',
      s3_t: 'PDF imzala, form doldur', s3_p: 'İmzanı parmağınla at, tarih ve işaret ekle, formu doldur.',
      s4_t: 'Sayfaya yaz ve çiz', s4_p: 'Not al, altını çiz, işaretle. Geri al tek dokunuş.',
      s5_t: 'Tüm araçlar tek yerde', s5_p: 'Birleştir, böl, küçült, döndür, filigran ekle. Ara, bul, kullan.',
      s6_t: 'Senin tarzın', s6_p: 'Açık, koyu ya da sistemle aynı. Türkçe ve İngilizce.',
      tour_note: 'Ekran görüntülerindeki belgeler örnektir.',
      fm_title: 'Hangi dosya olursa olsun.',
      fm_note: 'Video başka video biçimine, RAR, PDF şifresi ve eski Office biçimleri (DOC, XLS, PPT) telefonda yapılamaz; bunlar ileride masaüstü uygulamasıyla gelecek.',
      g_doc: 'Belgeler', g_img: 'Görseller', g_av: 'Ses', g_other: 'Veri ve diğer', more_n: n => `ve ${n} biçim daha`, fm_more: 'Tüm biçimleri göster', fm_less: 'Daha az göster',
      how_title: 'Üç dokunuş.',
      h1_t: 'Dosyayı seç', h1_p: 'Ya da başka bir uygulamadan Paylaş → Convert.',
      h2_t: 'Biçimi seç', h2_p: 'Convert. uygun olanları önüne getirir.',
      h3_t: 'Kaydet', h3_p: 'Senin klasörüne. Sunucu yok, bekleme yok.',
      dl_title: "Convert.'ı al.",
      dl_sub: "Şu an Google Play'de kapalı testte. Herkese açık sürüm testten sonra geliyor.",
      dl_android_s: 'Kapalı test',
      dl_android_p: 'Test etmek istersen bize yaz; seni test listesine ekleyip katılma bağlantısını gönderelim.',
      dl_android_b: 'Teste katıl',
      dl_soon: 'Yakında', dl_soon2: 'Yakında',
      dl_ios_p: "iOS sürümü Android'den sonra geliyor.",
      dl_desk_t: 'Masaüstü',
      dl_desk_p: "Telefonun yapamadığı ağır işler için Windows uygulaması. Çıkınca GitHub'dan indirilecek.",
      dl_desk_b: 'Sürümler sayfası',
      faq_title: 'Sık sorulanlar',
      q1: 'Gerçekten ücretsiz mi?', a1: 'Evet. Abonelik yok, dosya sayısı sınırı yok, reklam yok.',
      q2: 'Dosyalarım nereye gidiyor?', a2: 'Hiçbir yere. Dönüştürme telefonunda yapılır; dosyaların bize ya da başka bir sunucuya gitmez.',
      q3: 'İnternet gerekiyor mu?', a3: 'Hayır. Uçak modunda da çalışır.',
      q4: 'Büyük dosyalar?', a4: "Telefon belleği sınırlı olduğu için 150 MB'tan büyük dosyalar bir mesajla reddedilir. Karmaşık sayfa düzenleri dönüştürmede biraz kayabilir.",
      foot_line: 'Bu sayfa da çerez, analitik ya da dış bağlantı yüklemez.',
      foot_privacy: 'Gizlilik politikası', foot_contact: 'İletişim',
      demo: [['HEIC','tatil.heic','JPG','tatil.jpg'],['PPTX','sunum.pptx','PDF','sunum.pdf'],['PDF','rapor.pdf','DOCX','rapor.docx'],['XLSX','butce.xlsx','CSV','butce.csv'],['MP4','video.mp4','MP3','ses.mp3']]
    },
    en: {
      title: 'Convert. · Convert files right on your phone',
      nav_features: 'Features', nav_privacy: 'Privacy', nav_formats: 'Formats', nav_get: 'Get it',
      hero_title: 'Convert.<br>On your phone.<br>Sent to no one.',
      hero_lead: 'PDF, Word, photos, audio and more. Your files never leave your phone, and no internet is needed. Free, no ads, no account.',
      hero_cta: 'Get the app', hero_cta2: 'Why is it safe?',
      pill_ads: 'No ads', pill_acc: 'No account', pill_off: 'Works offline',
      demo_where: 'On device · no internet needed', demo_ok: 'Done ✓',
      pr_title: 'Your files stay with you. That’s it.',
      pr_sub: 'Most "free" converters upload your file to a server, ask for your e-mail or show ads. Convert. does every job inside your phone.',
      st_server: 'files uploaded to a server', st_ads: 'ads', st_acc: 'accounts, e-mails, sign-ins', st_fmt: 'file formats',
      fl_phone: 'Your phone', fl_cloud: 'No server',
      f1: 'No analytics, tracking or cookies. Not on this page either.',
      f2: 'No storage, location, microphone or contacts permission.',
      f3: 'The camera is only for scanning documents.',
      f4: 'Files are saved only to the folder you choose.',
      f5: 'Lock it with your fingerprint, face or PIN if you like.',
      tour_title: 'Everyday file jobs, in one app.',
      s1_t: 'Convert many files at once', s1_p: 'Slides to PDF, a report to Word, a sheet to CSV. One failing never stops the rest.',
      s2_t: 'Scan documents with the camera', s2_p: 'Edges straightened, shadows removed, a clean PDF out. It reads the text on the device too (Turkish and English).',
      s3_t: 'Sign PDFs, fill in forms', s3_p: 'Sign with your finger, add a date and check marks, fill in the form.',
      s4_t: 'Write and draw on pages', s4_p: 'Take notes, underline, mark up. Undo is one tap.',
      s5_t: 'All your tools in one place', s5_p: 'Merge, split, shrink, rotate, add a watermark. Search, find, use.',
      s6_t: 'Your way', s6_p: 'Light, dark or follow the system. Turkish and English.',
      tour_note: 'Documents in the screenshots are samples.',
      fm_title: 'Whatever the file.',
      fm_note: "Video to another video format, RAR, PDF passwords and old Office formats (DOC, XLS, PPT) can't run on a phone; they'll come later with the desktop app.",
      g_doc: 'Documents', g_img: 'Images', g_av: 'Audio', g_other: 'Data and more', more_n: n => `and ${n} more`, fm_more: 'Show all formats', fm_less: 'Show fewer',
      how_title: 'Three taps.',
      h1_t: 'Pick a file', h1_p: 'Or Share → Convert. from another app.',
      h2_t: 'Pick a format', h2_p: 'Convert. shows you the ones that fit.',
      h3_t: 'Save', h3_p: 'To your folder. No server, no waiting.',
      dl_title: 'Get Convert.',
      dl_sub: 'Convert. is in a closed test on Google Play right now. The public release comes after the test.',
      dl_android_s: 'Closed test',
      dl_android_p: "Want to test it? Write to us, and we'll add you to the tester list and send you the link to join.",
      dl_android_b: 'Join the test',
      dl_soon: 'Coming soon', dl_soon2: 'Coming soon',
      dl_ios_p: 'The iOS version comes after Android.',
      dl_desk_t: 'Desktop',
      dl_desk_p: "A Windows app for heavy jobs a phone can't do. It will be downloadable from GitHub once it's out.",
      dl_desk_b: 'Releases page',
      faq_title: 'Questions',
      q1: 'Is it really free?', a1: 'Yes. No subscription, no limit on files, no ads.',
      q2: 'Where do my files go?', a2: 'Nowhere. Conversion runs on your phone; your files never reach us or any other server.',
      q3: 'Does it need internet?', a3: 'No. It works in airplane mode too.',
      q4: 'Big files?', a4: 'Phones have limited memory, so files over 150 MB are refused with a message. Complex layouts may shift a little when converted.',
      foot_line: 'This page loads no cookies, analytics or outside resources either.',
      foot_privacy: 'Privacy policy', foot_contact: 'Contact',
      demo: [['HEIC','holiday.heic','JPG','holiday.jpg'],['PPTX','slides.pptx','PDF','slides.pdf'],['PDF','report.pdf','DOCX','report.docx'],['XLSX','budget.xlsx','CSV','budget.csv'],['MP4','video.mp4','MP3','sound.mp3']]
    }
  };

  // Formats the phone app handles (from the Play listing, docs/play/listing.md).
  const F = [
    ['doc','PDF',''],['doc','DOCX','Word'],['doc','PPTX','PowerPoint'],['doc','EPUB',''],['doc','MD','Markdown'],['doc','HTML',''],
    ['img','JPG',''],['img','PNG',''],['img','WebP',''],['img','HEIC','iPhone'],['img','TIFF',''],['img','GIF',''],['img','BMP',''],['img','SVG',''],
    ['av','MP3',''],['av','WAV',''],['av','M4A',''],['av','AAC',''],['av','OGG',''],['av','OPUS',''],['av','FLAC',''],
    ['doc','XLSX','Excel'],['other','ODS',''],['other','CSV',''],['other','JSON',''],['other','XML',''],['other','YAML',''],
    ['other','GPX','map'],['other','KML','map'],['other','KMZ','map'],['other','GeoJSON','map'],['other','CBZ','comic'],['other','ZIP',''],['other','TAR',''],['other','GZ',''],
    ['other','SRT','sub'],['other','VTT','sub'],['other','ASS','sub'],['other','TTF','font'],['other','OTF','font'],['other','WOFF','font'],
    ['other','STL','3D'],['other','OBJ','3D'],['other','PLY','3D'],['other','GLB','3D']
  ];
  const G = [
    {k:'doc', top:['PDF','Word','PowerPoint','Excel'], icon:'<path d="M12 6h16l10 10v26H12z"/><path d="M28 6v10h10M18 26h14M18 33h10"/>'},
    {k:'img', top:['JPG','PNG','HEIC','WebP'], icon:'<rect x="6" y="9" width="36" height="30" rx="4"/><circle cx="17" cy="19" r="3.5"/><path d="M6 34l11-10 9 8 6-5 10 9"/>'},
    {k:'av', top:['MP3','WAV','M4A','FLAC'], icon:'<path d="M18 36V12l20-5v24"/><circle cx="13" cy="36" r="5"/><circle cx="33" cy="31" r="5"/>'},
    {k:'other', top:['CSV','JSON','ZIP','SRT'], icon:'<path d="M8 12c0-3 7-5 16-5s16 2 16 5-7 5-16 5-16-2-16-5z"/><path d="M8 12v24c0 3 7 5 16 5s16-2 16-5V12M8 24c0 3 7 5 16 5s16-2 16-5"/>'}
  ];
  const tagColor = {PDF:'#d92d20',HEIC:'#7c3aed',JPG:'#2563eb',PPTX:'#c2410c',DOCX:'#2563eb',XLSX:'#15803d',CSV:'#15803d',MP4:'#0f766e',MP3:'#7c3aed'};

  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.documentElement.classList.add('js');

  let lang = 'tr', di = 0;
  try { lang = localStorage.getItem('convert-lang') || ''; } catch (e) { lang = ''; }
  if (!T[lang]) lang = (navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en';

  let open = false;
  function renderFormats() {
    const L = T[lang];
    $('cats').innerHTML = G.map(g => {
      const n = F.filter(f => f[0] === g.k).length - g.top.length;
      return `<div class="cat"><svg viewBox="0 0 48 48" aria-hidden="true">${g.icon}</svg><h3>${esc(L['g_' + g.k])}</h3><p class="top">${g.top.map(esc).join(' · ')}</p><p class="rest">${esc(L.more_n(n))}</p></div>`;
    }).join('');
    $('all-list').innerHTML = G.map(g =>
      `<p><b>${esc(L['g_' + g.k])}</b>${F.filter(f => f[0] === g.k).map(f => esc(f[1])).join(', ')}</p>`).join('');
    $('all-list').hidden = !open;
    $('all-btn').setAttribute('aria-expanded', String(open));
    $('all-btn').textContent = open ? L.fm_less : L.fm_more;
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem('convert-lang', l); } catch (e) {}
    document.documentElement.lang = l;
    document.title = T[l].title;
    document.querySelectorAll('[data-i]').forEach(el => {
      const v = T[l][el.dataset.i];
      if (typeof v !== 'string') return;
      if (v.includes('<br>')) el.innerHTML = v; else el.textContent = v;
    });
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    renderFormats(); showDemo(false);
  }

  // hero demo: a file card that converts on a loop (content still cycles under reduced motion)
  const demo = document.querySelector('.demo');
  function showDemo(animate) {
    const d = T[lang].demo[di % T[lang].demo.length];
    $('d-from').textContent = d[0]; $('d-name').textContent = d[1];
    $('d-to').textContent = d[2]; $('d-out').textContent = d[3];
    $('d-from').style.background = tagColor[d[0]] || '#2563eb';
    $('d-to').style.background = tagColor[d[2]] || '#2563eb';
    const bar = $('d-bar');
    bar.style.transition = 'none';
    if (!animate) { bar.style.width = '100%'; demo.classList.remove('run'); demo.classList.add('done'); return; }
    bar.style.width = '0';
    demo.classList.remove('done'); demo.classList.add('run');
    void bar.offsetWidth;
    bar.style.transition = 'width 1.6s cubic-bezier(.4,0,.2,1)'; bar.style.width = '100%';
    setTimeout(() => { demo.classList.remove('run'); demo.classList.add('done'); }, 1650);
  }
  function cycle() {
    if (!document.hidden) {
      const files = demo.querySelectorAll('.file');
      files.forEach(f => f.classList.add('swap'));
      setTimeout(() => { di++; showDemo(true); files.forEach(f => f.classList.remove('swap')); }, 300);
    }
  }
  setTimeout(() => { showDemo(true); setInterval(cycle, 3600); }, 900);

  // language buttons and format tabs
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  $('all-btn').addEventListener('click', () => { open = !open; renderFormats(); });

  // nav turns light once past the hero
  const nav = document.querySelector('.nav');
  const heroObs = new IntersectionObserver(([en]) => nav.classList.toggle('scrolled', !en.isIntersecting), {rootMargin: '-64px 0px 0px 0px'});
  heroObs.observe($('hero'));

  // count-ups in the privacy band
  $('fmt-count').dataset.to = F.length;
  $('fmt-count').textContent = F.length;
  function count(el) {
    const from = +(el.dataset.from || 0), to = +el.dataset.to, t0 = performance.now(), dur = 1400;
    const tick = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3;
      el.textContent = Math.round(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  if (!reduce) {
    const statObs = new IntersectionObserver((ens, o) => ens.forEach(en => {
      if (en.isIntersecting) { en.target.querySelectorAll('.num').forEach(count); o.unobserve(en.target); }
    }), {threshold: .4});
    statObs.observe(document.querySelector('.stats'));
  }

  // feature tour: swap the sticky phone's screenshot as steps pass the middle
  const a = $('shot-a'), b = $('shot-b');
  let front = a, cur = 'home';
  const steps = [...document.querySelectorAll('.step')];
  const stepObs = new IntersectionObserver(ens => ens.forEach(en => {
    if (!en.isIntersecting) return;
    steps.forEach(s => s.classList.toggle('on', s === en.target));
    const shot = en.target.dataset.shot;
    if (shot === cur) return;
    cur = shot;
    const back = front === a ? b : a;
    back.src = 'img/' + shot + '.webp';
    back.classList.add('on'); front.classList.remove('on'); front = back;
  }), {rootMargin: '-45% 0px -45% 0px'});
  steps.forEach(s => stepObs.observe(s));

  // gentle reveal on scroll
  const rv = document.querySelectorAll('section:not(.hero) h2, .sub, .stat, .facts li, .s3, .card, .flow, details');
  if (reduce || !('IntersectionObserver' in window)) rv.forEach(el => el.classList.add('in'));
  else {
    const rvObs = new IntersectionObserver((ens, o) => ens.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); o.unobserve(en.target); }
    }), {rootMargin: '0px 0px -8% 0px'});
    rv.forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; rvObs.observe(el); });
  }

  // subtle tilt of the hero phone toward the pointer (desktop only)
  const ph = document.querySelector('.hero .phone');
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    document.querySelector('.hero').addEventListener('pointermove', e => {
      const r = innerWidth, h = innerHeight;
      const x = (e.clientX / r - .5) * 10, y = (e.clientY / h - .5) * -8;
      ph.style.animation = 'none';
      ph.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg) rotate(-3deg)`;
    });
  }

  setLang(lang);
}
