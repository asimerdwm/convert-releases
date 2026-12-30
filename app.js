/* Convert. landing page script. Runs offline; makes no network requests. */
{
  const T = {
    tr: {
      title: 'Convert. · Dosyalarını telefonunda dönüştür',
      mail_copied: 'Adres kopyalandı. E-posta uygulaman açılmadıysa', mail_gmail: 'Gmail ile yaz.', egg_line: 'Beklerken kediyle oynamak ister misin?', egg_play: 'Lazeri aç', egg_on: 'Lazer açık: fareyi gezdir, kedi kovalasın.', egg_stop: 'Kapat',
      nav_how: 'Nasıl çalışır', how_title: 'Nasıl çalışır?', how_sub: "Uygulamanın gerçek ekranları: bir PDF'yi Word'e çeviriyoruz.", t_convert: 'Dönüştür', t_scan: 'Tara', t_sign: 'İmzala', t_draw: 'Yaz ve çiz', t_tools: 'Araçlar', t_theme: 'Tema',
      w_title: 'Adım adım dönüştür.', w_sub: "Uygulamanın gerçek ekranları; bir PDF'yi Word'e çeviriyoruz.",
      w1_t: 'Dosya seç', w1_p: 'Dönüştür sekmesinde "Dosya seç"e dokun. Bir dosyayı başka bir uygulamadan Paylaş → Convert. ile de gönderebilirsin.',
      w2_t: 'Telefonundan bul', w2_p: 'Telefonun kendi dosya seçicisi açılır. Convert. yalnızca senin seçtiğin dosyayı görür.',
      w3_t: 'Dosya eklendi', w3_p: 'Convert. uygun biçimi kendisi önerir: PDF için Word. İstersen daha fazla dosya ekle.',
      w4_t: 'Biçimi seç', w4_p: '"hedef" düğmesine dokun; önerilenlerden ya da tüm listeden seç.',
      w5_t: 'Dönüştür ve kaydet', w5_p: 'İş telefonunda yapılır, birkaç saniye sürer. Sonra önizle ya da istediğin klasöre kaydet.',
      w_note: 'Ekranlar uygulamadan birebir çizildi; dosya adları ve boyutlar örnektir.',
      nav_features: 'Özellikler', nav_privacy: 'Gizlilik', nav_formats: 'Biçimler', nav_get: 'İndir',
      hero_title: 'Dönüştür.<br>Telefonunda.<br>Kimseye göndermeden.',
      hero_lead: 'PDF, Word, fotoğraf, ses ve daha fazlası. Dosyaların telefonundan hiç çıkmaz, internet de gerekmez. Ücretsiz, reklamsız, hesapsız.',
      hero_cta: 'Uygulamayı al', hero_cta2: 'Neden güvenli?',
      pill_ads: 'Reklam yok', pill_acc: 'Hesap yok', pill_off: 'İnternetsiz çalışır',
      demo_where: 'Cihazda · internet gerekmez', demo_ok: 'Hazır ✓',
      pr_title: 'Dosyaların seninle kalır. Bu kadar.',
      pr_sub: 'Çoğu "ücretsiz" dönüştürücü dosyanı bir sunucuya yükler, e-posta ister ya da reklam gösterir. Convert. her işi telefonunun içinde yapar.',
      st_server: 'Sunucuya yüklemez', st_server_p: 'Her dönüştürme telefonunun içinde yapılır.', st_ads: 'Reklam yok', st_ads_p: 'Araya giren reklam da bekleme süresi de yok.', st_acc: 'Hesap gerekmez', st_acc_p: 'E-posta istemez, giriş yapmazsın.', st_fmt: 'dosya biçimi', st_fmt_p: 'Belge, görsel, ses, video ve daha fazlası.',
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
      fm_note: 'Video başka video biçimine, RAR, PDF şifresi ve eski Office biçimleri (DOC, XLS, PPT) telefonda yapılamaz; bunlar Windows uygulamasında var (eski Office biçimleri için ücretsiz LibreOffice gerekir).',
      g_doc: 'Belgeler', g_img: 'Görseller', g_av: 'Ses ve video', g_more: 'Veri ve diğer', g_data: 'Tablo ve veri', g_arc: 'Arşiv ve çizgi roman', g_text: 'Altyazı ve yazı tipi', g_map: 'Harita', g_3d: '3D model', more_n: n => `ve ${n} biçim daha`, fm_more: '{n} biçimin hepsini göster', fm_less: 'Özete dön',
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
      dl_desk_t: 'Windows', dl_desk_s: 'Sürüm 1.0.4',
      dl_desk_p: 'Telefonun yapamadığı ağır işler için bilgisayar uygulaması: video, RAR, PDF şifresi ve daha fazlası.',
      dl_desk_b: 'Windows için indir', dl_desk_size: 'Kurulum dosyası, 195 MB. 64 bit Windows 10 ve 11.', dl_desk_all: 'Tüm sürümler',
      dl_desk_warn: 'Uygulama henüz imzalı olmadığı için Windows bir uyarı gösterebilir. "Ek bilgi"ye, sonra "Yine de çalıştır"a bas.',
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
      mail_copied: 'Address copied. If your e-mail app did not open,', mail_gmail: 'write with Gmail.', egg_line: 'Want to play with the cat while you wait?', egg_play: 'Turn on the laser', egg_on: 'Laser on: move your pointer and the cat will chase it.', egg_stop: 'Turn off',
      nav_how: 'How it works', how_title: 'How it works', how_sub: "The app's real screens: turning a PDF into Word.", t_convert: 'Convert', t_scan: 'Scan', t_sign: 'Sign', t_draw: 'Write and draw', t_tools: 'Tools', t_theme: 'Theme',
      w_title: 'Convert, step by step.', w_sub: "The app's real screens: turning a PDF into Word.",
      w1_t: 'Choose files', w1_p: 'On the Convert tab, tap "Choose files". You can also send a file from another app with Share → Convert.',
      w2_t: 'Find it on your phone', w2_p: "Your phone's own file picker opens. Convert. only sees the file you pick.",
      w3_t: 'File added', w3_p: 'Convert. suggests a fitting format by itself: Word for a PDF. Add more files if you like.',
      w4_t: 'Pick the format', w4_p: 'Tap the "to" button and choose from the suggestions or the full list.',
      w5_t: 'Convert and save', w5_p: 'It runs on your phone and takes a few seconds. Then preview it or save it to the folder you choose.',
      w_note: 'Screens are drawn from the app one to one; file names and sizes are samples.',
      nav_features: 'Features', nav_privacy: 'Privacy', nav_formats: 'Formats', nav_get: 'Get it',
      hero_title: 'Convert.<br>On your phone.<br>Sent to no one.',
      hero_lead: 'PDF, Word, photos, audio and more. Your files never leave your phone, and no internet is needed. Free, no ads, no account.',
      hero_cta: 'Get the app', hero_cta2: 'Why is it safe?',
      pill_ads: 'No ads', pill_acc: 'No account', pill_off: 'Works offline',
      demo_where: 'On device · no internet needed', demo_ok: 'Done ✓',
      pr_title: 'Your files stay with you. That’s it.',
      pr_sub: 'Most "free" converters upload your file to a server, ask for your e-mail or show ads. Convert. does every job inside your phone.',
      st_server: 'Nothing uploaded', st_server_p: 'Every conversion runs inside your phone.', st_ads: 'No ads', st_ads_p: 'No ads in the way, no waiting timers.', st_acc: 'No account', st_acc_p: 'No e-mail, no sign-in.', st_fmt: 'file formats', st_fmt_p: 'Documents, images, audio, video and more.',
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
      fm_note: "Video to another video format, RAR, PDF passwords and old Office formats (DOC, XLS, PPT) can't run on a phone; the Windows app does them (old Office formats need the free LibreOffice).",
      g_doc: 'Documents', g_img: 'Images', g_av: 'Audio and video', g_more: 'Data and more', g_data: 'Sheets and data', g_arc: 'Archives and comics', g_text: 'Subtitles and fonts', g_map: 'Maps', g_3d: '3D models', more_n: n => `and ${n} more`, fm_more: 'Show all {n} formats', fm_less: 'Back to summary',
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
      dl_desk_t: 'Windows', dl_desk_s: 'Version 1.0.4',
      dl_desk_p: "A computer app for the heavy jobs a phone can't do: video, RAR, PDF passwords and more.",
      dl_desk_b: 'Download for Windows', dl_desk_size: 'Installer, 195 MB. 64-bit Windows 10 and 11.', dl_desk_all: 'All releases',
      dl_desk_warn: "The app isn't signed yet, so Windows may show a warning. Choose \"More info\", then \"Run anyway\".",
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
    ['av','MP3',''],['av','WAV',''],['av','M4A',''],['av','AAC',''],['av','OGG',''],['av','OPUS',''],['av','FLAC',''],['av','MP4','video'],['av','MOV','video'],['av','WebM','video'],['av','MKV','video'],['av','M4V','video'],
    ['doc','XLSX','Excel'],['data','ODS',''],['data','CSV',''],['data','JSON',''],['data','XML',''],['data','YAML',''],
    ['map','GPX','map'],['map','KML','map'],['map','KMZ','map'],['map','GeoJSON','map'],['arc','CBZ','comic'],['arc','ZIP',''],['arc','TAR',''],['arc','GZ',''],
    ['text','SRT','sub'],['text','VTT','sub'],['text','ASS','sub'],['text','TTF','font'],['text','OTF','font'],['text','WOFF','font'],
    ['3d','STL','3D'],['3d','OBJ','3D'],['3d','PLY','3D'],['3d','GLB','3D']
  ];
  const ICON = {
    'doc': '<path d="M12 6h16l10 10v26H12z"/><path d="M28 6v10h10M18 26h14M18 33h10"/>',
    'img': '<rect x="6" y="9" width="36" height="30" rx="4"/><circle cx="17" cy="19" r="3.5"/><path d="M6 34l11-10 9 8 6-5 10 9"/>',
    'av': '<path d="M18 36V12l20-5v24"/><circle cx="13" cy="36" r="5"/><circle cx="33" cy="31" r="5"/>',
    'data': '<path d="M8 12c0-3 7-5 16-5s16 2 16 5-7 5-16 5-16-2-16-5z"/><path d="M8 12v24c0 3 7 5 16 5s16-2 16-5V12M8 24c0 3 7 5 16 5s16-2 16-5"/>',
    'arc': '<rect x="8" y="8" width="32" height="34" rx="4"/><path d="M22 8v6h4v6h-4v6h4v4"/>',
    'text': '<path d="M8 38L18 10h2l10 28M11 30h16"/><path d="M32 22h10M32 30h8"/>',
    'map': '<path d="M6 12l11-4 14 5 11-4v27l-11 4-14-5-11 4z"/><path d="M17 8v27M31 13v27"/>',
    '3d': '<path d="M24 5l17 9v20l-17 9-17-9V14z"/><path d="M7 14l17 9 17-9M24 23v20"/>'
  };
  const MAIN = [['doc',['PDF','Word','PowerPoint','Excel']],['img',['JPG','PNG','HEIC','WebP']],['av',['MP3','MP4','WAV','MOV']],['more',['CSV','JSON','ZIP','SRT']]];
  const ALL = ['doc','img','av','data','arc','text','map','3d'];
  const tagColor = {PDF:'#d92d20',HEIC:'#7c3aed',JPG:'#2563eb',PPTX:'#c2410c',DOCX:'#2563eb',XLSX:'#15803d',CSV:'#15803d',MP4:'#0f766e',MP3:'#7c3aed'};

  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.documentElement.classList.add('js');

  let lang = 'tr', di = 0;
  try { lang = localStorage.getItem('convert-lang') || ''; } catch (e) { lang = ''; }
  if (!T[lang]) lang = (navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en';

  let open = false;
  const ic = k => `<svg viewBox="0 0 48 48" aria-hidden="true">${ICON[k] || ICON.data}</svg>`;
  function renderFormats() {
    const L = T[lang];
    if (!open) {
      $('cats').innerHTML = MAIN.map(([k, top]) => {
        const n = (k === 'more' ? F.filter(f => !['doc','img','av'].includes(f[0])).length : F.filter(f => f[0] === k).length) - top.length;
        return `<div class="cat fold k-${k}">${ic(k)}<h3>${esc(L['g_' + k])}</h3><p class="top">${top.map(esc).join(' · ')}</p><p class="rest">${esc(L.more_n(n))}</p></div>`;
      }).join('');
    } else {
      $('cats').innerHTML = ALL.map(k =>
        `<div class="cat fold k-${k}">${ic(k)}<h3>${esc(L['g_' + k])}</h3><ul class="chips">${F.filter(f => f[0] === k).map(f => `<li>${esc(f[1])}</li>`).join('')}</ul></div>`).join('');
    }
    $('all-btn').setAttribute('aria-expanded', String(open));
    $('all-btn').textContent = open ? L.fm_less : L.fm_more.replace('{n}', F.length);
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
    document.querySelectorAll('[data-en]').forEach(el => { el.textContent = el.dataset[l] || el.dataset.en; });
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    renderFormats(); showDemo(false); if (typeof fsize === 'function') fsize();
  }

  // hero demo: a file card that converts on a loop (content still cycles under reduced motion)
  const demo = document.querySelector('.demo');
  let pctRaf = 0;
  const pctText = v => lang === 'tr' ? '%' + v : v + '%';
  function showDemo(animate) {
    const d = T[lang].demo[di % T[lang].demo.length];
    $('d-from').textContent = d[0]; $('d-name').textContent = d[1];
    $('d-to').textContent = d[2]; $('d-out').textContent = d[3];
    $('d-from').style.background = tagColor[d[0]] || '#2563eb';
    $('d-to').style.background = tagColor[d[2]] || '#2563eb';
    const bar = $('d-bar'), pct = $('d-pct');
    cancelAnimationFrame(pctRaf);
    bar.style.transition = 'none';
    if (!animate) { bar.style.transform = 'scaleX(1)'; pct.textContent = pctText(100); demo.classList.remove('run'); demo.classList.add('done'); return; }
    bar.style.transform = 'scaleX(0)'; pct.textContent = pctText(0);
    demo.classList.remove('done'); demo.classList.add('run');
    const t0 = performance.now(), D = 1600;
    const step = now => {
      const k = Math.min(1, (now - t0) / D), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      bar.style.transform = `scaleX(${e.toFixed(3)})`; pct.textContent = pctText(Math.round(e * 100));
      if (k < 1) pctRaf = requestAnimationFrame(step);
      else { demo.classList.remove('run'); demo.classList.add('done'); }
    };
    pctRaf = requestAnimationFrame(step);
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

  // how it works: auto-playing conversion steps beside one phone
  const scrs = [...document.querySelectorAll('#how .app .scr')];
  const items = [...document.querySelectorAll('.steps5 li')];
  const DUR = [3600, 3200, 3200, 3600, 5200];
  let hstep = 0, htimer = 0, visible = false, held = 0, busyT = 0;
  function setStep(n, play) {
    hstep = n; clearTimeout(htimer); clearTimeout(busyT);
    items.forEach((li, i) => { li.classList.toggle('on', i + 1 === n); li.classList.remove('play'); });
    scrs.forEach(s => s.classList.toggle('on', +s.dataset.s === n));
    const s5 = scrs.find(s => s.dataset.s === '5');
    if (s5) { s5.classList.remove('busy'); if (n === 5) { void s5.offsetWidth; s5.classList.add('busy'); busyT = setTimeout(() => s5.classList.remove('busy'), 3200); } }
    const li = items[n - 1];
    if (play && li) {
      li.style.setProperty('--dur', DUR[n - 1] + 'ms'); void li.offsetWidth; li.classList.add('play');
      htimer = setTimeout(() => setStep(n % 5 + 1, true), DUR[n - 1]);
    }
  }
  items.forEach((li, i) => li.querySelector('button').addEventListener('click', () => { held = Date.now(); setStep(i + 1, false); }));
  const howObs = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (!visible) { clearTimeout(htimer); items.forEach(li => li.classList.remove('play')); }
    else if (Date.now() - held > 8000) setStep(hstep || 1, true);
  }, {threshold: .3});
  howObs.observe($('how'));
  setStep(1, false);
  setInterval(() => { if (visible && held && Date.now() - held > 8000) { held = 0; setStep(hstep % 5 + 1, true); } }, 1000);

  // features: one phone whose screens slide sideways on their own; swipe, drag, arrows, dots or keys to move
  const fts = [...document.querySelectorAll('.ft')], track = $('ftrack'), fph = $('fphone'), FD = 4500;
  const fdots = $('fdots');
  fdots.innerHTML = fts.map((f, i) => `<button type="button" id="fd-${i}" aria-label="${i + 1}"><i></i></button>`).join('');
  const fbtn = [...fdots.querySelectorAll('button')];
  let fcur = 0, ftimer = 0, fvis = false, fheld = 0;
  function fgo(i, user) {
    const n = fts.length; i = (i + n) % n;
    const fwd = i > fcur || (fcur === n - 1 && i === 0);
    fts.forEach((f, k) => { f.classList.toggle('on', k === i); f.classList.toggle('left', k !== i && (k === fcur ? fwd : !fwd)); });
    fcur = i;
    track.style.transform = `translateX(${-Math.round(track.parentElement.clientWidth * i)}px)`;
    fbtn.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
    if (user) fheld = Date.now();
    fplay();
  }
  function fplay() {
    clearTimeout(ftimer);
    fdots.classList.remove('play', 'hold');
    const run = fvis && Date.now() - fheld > 8000 && !document.hidden;
    if (!run) { fdots.classList.add('hold'); if (fvis) ftimer = setTimeout(fplay, 1000); return; }
    void fdots.offsetWidth; fdots.style.setProperty('--fd', FD + 'ms'); fdots.classList.add('play');
    ftimer = setTimeout(() => fgo(fcur + 1), FD);
  }
  $('f-prev').addEventListener('click', () => fgo(fcur - 1, true));
  $('f-next').addEventListener('click', () => fgo(fcur + 1, true));
  fbtn.forEach((b, k) => b.addEventListener('click', () => fgo(k, true)));
  $('fstage').addEventListener('keydown', e => { if (e.key === 'ArrowRight') fgo(fcur + 1, true); if (e.key === 'ArrowLeft') fgo(fcur - 1, true); });
  // swipe and mouse drag on the phone
  let px = null, pdx = 0;
  fph.addEventListener('pointerdown', e => { px = e.clientX; pdx = 0; fph.classList.add('drag'); track.classList.add('drag'); fheld = Date.now(); fph.setPointerCapture(e.pointerId); });
  fph.addEventListener('pointermove', e => { if (px === null) return; pdx = e.clientX - px; track.style.transform = `translateX(${Math.round(-track.parentElement.clientWidth * fcur + pdx)}px)`; });
  const pend = () => { if (px === null) return; px = null; fph.classList.remove('drag'); track.classList.remove('drag');
    if (pdx < -40) fgo(fcur + 1, true); else if (pdx > 40) fgo(fcur - 1, true); else fgo(fcur, true); };
  fph.addEventListener('pointerup', pend); fph.addEventListener('pointercancel', pend);
  const fObs = new IntersectionObserver(([en]) => { fvis = en.isIntersecting; fplay(); }, {threshold: .35});
  fObs.observe($('fstage'));
  const fbox = document.querySelector('.ftexts');
  const fsize = () => { fbox.style.height = Math.max(...fts.map(f => f.offsetHeight)) + 'px'; };
  addEventListener('resize', () => { fsize(); track.classList.add('drag'); track.style.transform = `translateX(${-Math.round(track.parentElement.clientWidth * fcur)}px)`; requestAnimationFrame(() => track.classList.remove('drag')); }); fsize();
  fgo(0);

  // gentle reveal on scroll
  const rv = document.querySelectorAll('section:not(.hero) h2, .sub, .stat, .facts li, .card, .flow, details, .show, .fstage');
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

  // easter eggs: "Join the test" offers a laser pointer for the cat; clicking the cat 5 times "converts" its colour
  const egg = $('egg'), robot = document.querySelector('.cards .card svg'), laser = $('laser');
  if (robot) robot.classList.add('robot');
  let laserOn = false, laserT = 0;
  function laserMode(on) {
    laserOn = on; laser.hidden = !on; document.body.classList.toggle('laser', on); clearTimeout(laserT);
    if (on) { addEventListener('touchstart', tmove, {passive: true}); addEventListener('touchmove', tmove, {passive: true}); wakeCat(); secondCat(); }
    else { removeEventListener('touchstart', tmove, {passive: true}); removeEventListener('touchmove', tmove, {passive: true}); }
    const gm = 'https://mail.google.com/mail/?view=cm&to=convertapp.support%40gmail.com&su=Convert.%20test';
    const mailNote = `${esc(T[lang].mail_copied)} <a href="${gm}" target="_blank" rel="noopener">${esc(T[lang].mail_gmail)}</a><br>`;
    egg.innerHTML = on ? `${esc(T[lang].egg_on)}<button type="button" id="egg-stop">${esc(T[lang].egg_stop)}</button>`
                       : `${mailNote}${esc(T[lang].egg_line)}<button type="button" id="egg-play">${esc(T[lang].egg_play)}</button>`;
    const btn = $(on ? 'egg-stop' : 'egg-play'); btn.addEventListener('click', ev => { ev.stopPropagation(); laserMode(!on); });
    if (on) { laser.style.transform = `translate(${mx}px,${my}px)`; C.wake = performance.now(); if (C.mode === 'sleep') setMode('sit'); say('!!', 900); laserT = setTimeout(() => laserMode(false), 30000); }
  }
  $('play-btn').addEventListener('click', () => {
    if (robot) { robot.classList.remove('hop'); void robot.getBoundingClientRect(); robot.classList.add('hop'); }
    try { navigator.clipboard && navigator.clipboard.writeText('convertapp.support@gmail.com').catch(() => {}); } catch (e) {}
    if (!laserOn) laserMode(false);
  });
  addEventListener('keydown', e => { if (laserOn && e.key === 'Escape') laserMode(false); });
  // touch screens: while the laser is on, a held finger moves the dot instead of scrolling the page
  const tmove = e => { if (!laserOn || !e.touches.length || e.target.closest('#pet')) return; const t = e.touches[0]; mx = t.clientX; my = t.clientY; mt = performance.now(); if (C.simple) { laser.style.transform = `translate(${mx}px,${my}px)`; }; if (C.simple) mobChase(); else wakeCat(); };
  // footer contact: mailto does nothing without a mail app, so also copy the address and offer Gmail
  $('contact-link').addEventListener('click', () => {
    try { navigator.clipboard && navigator.clipboard.writeText('convertapp.support@gmail.com').catch(() => {}); } catch (e) {}
    const n = $('contact-note');
    n.innerHTML = `convertapp.support@gmail.com · ${esc(T[lang].mail_copied)} <a href="https://mail.google.com/mail/?view=cm&to=convertapp.support%40gmail.com" target="_blank" rel="noopener">${esc(T[lang].mail_gmail)}</a>`;
    n.hidden = false;
  });

  // a small cat with simple physics: it stands on the tops of cards and buttons, walks, jumps up to ledges,
  // falls off edges, follows the pointer only loosely, naps, and can be picked up and dropped
  const pet = $('pet'), bub = $('pet-bub');
  // phones and tablets: a smaller cat that keeps to the bottom edge, so it never sits on top of text or buttons
  const MOBILE = matchMedia('(pointer: coarse)').matches || innerWidth < 700;
  // the real bottom of the fixed layer, read from a 0-size element pinned to bottom:0 (right on iOS too, toolbars or not);
  // cached and refreshed on resize (Safari's toolbars resize the visual viewport), never read per frame or per scroll
  const vb = document.createElement('div'); vb.style.cssText = 'position:fixed;left:0;bottom:0;width:0;height:0;pointer-events:none;visibility:hidden'; document.body.appendChild(vb);
  let vhCache = 0; const vhRead = () => { vhCache = Math.round(vb.getBoundingClientRect().top) || document.documentElement.clientHeight || innerHeight; };
  vhRead(); addEventListener('resize', vhRead, {passive: true}); if (window.visualViewport) visualViewport.addEventListener('resize', vhRead);
  const VH = () => vhCache;
  if (MOBILE) pet.classList.add('sm');
  const PW = MOBILE ? 54 : 52, PH = MOBILE ? 46 : 44, G = 1700, WALK = MOBILE ? 55 : 75;
  const LEDGES = '.card, .card .btn, .card .state, .mail, .cat, .stat, .facts li, .demo, .pills li, .cta .btn, .more, .fa, .steps5 li.on button, .lang, .faq details summary';
  const C = {x: 60, y: VH(), vx: 0, vy: 0, ground: null, dir: 1, mode: 'sit', last: performance.now(), wake: performance.now(), tx: null, drag: null, plats: [], pt: 0, sayT: 0, jumpT: 0};
  let mx = -1, my = -1, mt = 0;
  function say(t, ms) { bub.textContent = t; bub.classList.add('on'); clearTimeout(C.sayT); C.sayT = setTimeout(() => bub.classList.remove('on'), ms || 1600); }
  function setMode(m) { if (C.mode === m) return; C.mode = m; pet.classList.toggle('walk', m === 'walk'); pet.classList.toggle('sleep', m === 'sleep'); }
  // ledges are measured once in page coordinates and re-measured only on resize and now and then while the page
  // is not scrolling; each frame just subtracts scrollY, so the loop never forces a layout
  let platDoc = [], platT = 0, lastScroll = 0;
  function measurePlats() {
    platDoc = []; const sy = scrollY;
    document.querySelectorAll(LEDGES).forEach(el => { if (el.offsetParent === null) return; const r = el.getBoundingClientRect(); if (r.width > 50) platDoc.push({dt: r.top + sy, left: r.left, right: r.right, el}); });
    platT = performance.now();
  }
  function plats() {
    const out = [{top: VH(), left: -1e4, right: 1e4, el: null}], sy = scrollY, h = VH();
    for (const p of platDoc) { const top = p.dt - sy; if (top > 70 && top < h - 20) out.push({top, left: p.left, right: p.right, el: p.el, dt: p.dt}); }
    return out;
  }
  let rsT = 0; addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => { measurePlats(); wakeCat(); }, 150); }, {passive: true});
  addEventListener('scroll', () => { lastScroll = performance.now(); wakeCat(); }, {passive: true});
  function jumpTo(p, tx) {
    const up = C.y - p.top, v0 = Math.sqrt(2 * G * Math.max(40, up + 34));
    const T = (v0 + Math.sqrt(Math.max(0, v0 * v0 - 2 * G * up))) / G;
    C.vy = -v0; C.vx = Math.max(-260, Math.min(260, (tx - C.x) / T)); C.ground = null; setMode('air');
    pet.classList.remove('jump'); void pet.getBoundingClientRect(); pet.classList.add('jump'); setTimeout(() => pet.classList.remove('jump'), 600);
  }
  function hopHere() { if (C.ground !== undefined && C.mode !== 'air' && !C.drag) { C.vy = -420; C.vx = 0; C.ground = null; setMode('air'); } }
  function petVisit(el) { const r = el.getBoundingClientRect(); C.tx = r.right + 4; C.visit = performance.now(); C.wake = performance.now(); say('♥', 2200); }
  addEventListener('pointermove', e => {
    if (C.drag) { const ddx = e.clientX - C.drag.lx, ddy = e.clientY - C.drag.ly; const sx = Math.sign(ddx), sy = Math.sign(ddy); if (Math.abs(ddx) > 4 && sx && C.drag.sx && sx !== C.drag.sx) C.drag.shake++; if (Math.abs(ddy) > 4 && sy && C.drag.sy && sy !== C.drag.sy) C.drag.shake++; if (Math.abs(ddx) > 4) C.drag.sx = sx; if (Math.abs(ddy) > 4) C.drag.sy = sy; C.drag.vx = (e.clientX - C.drag.lx) * 30; C.drag.vy = (e.clientY - C.drag.ly) * 30; C.drag.lx = e.clientX; C.drag.ly = e.clientY; C.x = Math.max(0, Math.min(innerWidth - PW, e.clientX - PW / 2)); C.y = Math.max(PH + 4, Math.min(VH(), e.clientY + PH / 2)); return; }
    if (e.pointerType !== 'mouse' && !laserOn) return;
    mx = e.clientX; my = e.clientY; mt = performance.now();
    if (laserOn) laser.style.transform = `translate(${mx}px,${my}px)`;
    if (C.mode === 'sleep' && Math.hypot(mx - C.x - PW / 2, my - C.y) < 160) { setMode('sit'); C.wake = mt; say('!', 900); }
  }, {passive: true});
  addEventListener('pointerdown', e => {
    if (laserOn) { mx = e.clientX; my = e.clientY; mt = performance.now(); laser.style.transform = `translate(${mx}px,${my}px)`; return; }
    if (e.pointerType === 'mouse' || e.target.closest('a,button,#pet')) return;
  }, {passive: true});
  pet.addEventListener('pointerdown', e => { if (C.simple) return; wakeCat(); e.preventDefault(); C.drag = {lx: e.clientX, ly: e.clientY, vx: 0, vy: 0, t: performance.now(), shake: 0, sx: 0, sy: 0}; pet.classList.remove('dizzy'); C.ground = null; setMode('air'); say(lang === 'tr' ? 'miyav!' : 'meow!', 1000); pet.setPointerCapture(e.pointerId); });
  const drop = () => { if (!C.drag) return; const d = C.drag; C.drag = null; C.wake = performance.now(); if (d.shake >= 6) { stopAct(); pet.classList.add('dizzy'); say(lang === 'tr' ? 'başım döndü @_@' : 'so dizzy @_@', 2400); clearTimeout(C.dzT); C.dzT = setTimeout(() => pet.classList.remove('dizzy'), 3200); C.nextAct = performance.now() + 5000; }
    if (performance.now() - d.t < 220 && Math.hypot(d.vx, d.vy) < 200) { if (MOBILE) { C.vx = 0; C.vy = -260; purr(); } else { C.vx = 0; C.vy = 0; purr(); } }
    else { C.vx = Math.max(-500, Math.min(500, d.vx)); C.vy = Math.max(-700, Math.min(500, d.vy)); } };
  const COATS = [['#dc9a58', '#c2803f', 'turuncu'], ['#3a3f4b', '#2a2e37', 'siyah'], ['#f0d9b0', '#dcbd88', 'krem'], ['url(#pride)', 'url(#pride)', 'gökkuşağı']];
  let coat = 0, taps = [];
  function recoat() {
    coat = (coat + 1) % COATS.length; const [a, b] = COATS[coat];
    pet.style.setProperty('--fur', a); pet.style.setProperty('--fur2', b); pet.classList.toggle('pride', a[0] === 'u');
    const names = lang === 'tr' ? COATS.map(c => c[2]) : ['orange', 'black', 'cream', 'rainbow'];
    say(`${lang === 'tr' ? 'kedi' : 'cat'}.${names[(coat + 3) % 4]} → .${names[coat]} ✓`, 2200);
  }
  pet.addEventListener('click', () => { if (C.simple) purr(); const t = performance.now(); taps = taps.filter(x => t - x < 1600); taps.push(t); if (taps.length >= 5) { taps = []; recoat(); } });
  // stroke the cat (move the pointer back and forth over it) and it purrs
  let stroke = 0, lastSX = null, loveT = 0, heartT = 0;
  function heart(el) { const hh = document.createElement('span'); hh.className = 'heart'; hh.textContent = '♥'; hh.style.setProperty('--hx', (Math.random() * 30 - 15) + 'px'); el.appendChild(hh); setTimeout(() => hh.remove(), 1400); }
  function purr() {
    stopAct(); C.wake = performance.now();
    if (!pet.classList.contains('love')) say(lang === 'tr' ? 'mırr ♥' : 'purr ♥', 1400);
    pet.classList.add('love'); clearTimeout(loveT); loveT = setTimeout(() => pet.classList.remove('love'), 1800);
    if (performance.now() - heartT > 260) { heartT = performance.now(); heart(pet); }
    C.nextAct = performance.now() + 4000;
  }
  pet.addEventListener('pointermove', e => {
    if (C.drag || e.pointerType !== 'mouse') return;
    if (lastSX !== null) stroke += Math.abs(e.clientX - lastSX);
    lastSX = e.clientX;
    if (stroke > 110) {
      stroke = 0; stopAct(); if (C.mode === 'sleep') setMode('sit'); C.wake = performance.now(); C.tx = null;
      purr();
    }
  });
  pet.addEventListener('pointerleave', () => { lastSX = null; stroke = 0; });
  pet.addEventListener('pointerup', drop); pet.addEventListener('pointercancel', drop);
  // things the cat does by itself: wander along its ledge, hop to another ledge, lick a paw, wash, stretch, look around
  C.nextAct = performance.now() + 4000; C.act = null;
  function stopAct() { if (!C.act) return; pet.classList.remove(C.act); C.act = null; }
  function anim(cls, ms, now) { stopAct(); C.act = cls; pet.classList.add(cls); setTimeout(() => { if (C.act === cls) stopAct(); }, ms); C.nextAct = now + ms + 3500 + Math.random() * 4000; }
  function doSomething(now, cx) {
    const r = Math.random(); C.plats = plats();
    const g = C.ground && C.ground.el ? C.ground : {left: 10, right: innerWidth - 10};
    if (r < .15) {                                  // wander somewhere on this ledge
      const lo = Math.max(4, g.left + 2), hi = Math.min(innerWidth - PW - 4, g.right - PW - 2);
      if (hi - lo > 40) { C.tx = lo + Math.random() * (hi - lo); C.wander = true; }
      C.nextAct = now + 4000 + Math.random() * 4000;
    } else if (r < .2) {                            // now and then, hop to another ledge close by
      const opts = C.plats.filter(p => p.el && p.el !== (C.ground && C.ground.el) && Math.abs(p.top - C.y) > 24 && p.top > C.y - 120 && p.top < C.y + 160 &&
        p.right - p.left > PW + 10 && Math.min(Math.abs(p.left - cx), Math.abs(p.right - cx), (cx > p.left && cx < p.right) ? 0 : 1e9) < 320);
      if (opts.length) { const p = opts[Math.floor(Math.random() * opts.length)]; const tx = Math.max(p.left + 4, Math.min(p.right - PW - 4, cx + (Math.random() - .5) * 120 - PW / 2)); C.jumpT = now; jumpTo(p, tx); C.nextAct = now + 5000 + Math.random() * 3000; }
      else C.nextAct = now + 1500;
    } else if (r < .55) anim('yarnplay', 4400, now); // a little more often than the rest
    else if (r < .7) anim('lick', 3000, now);
    else if (r < .78) anim('wash', 2100, now);
    else if (r < .87) anim('stretch', 1700, now);
    else if (r < .97) anim('lookaround', 1900, now);
    else C.nextAct = now + 4000; // just sit
  }
  function petTick(now) {
    const dt = Math.min(0.05, (now - C.last) / 1000); C.last = now;
    if (now - platT > 2500 && now - lastScroll > 300 && !C.drag) measurePlats();
    if (!C.ground || laserOn || C.drag) C.plats = plats(); // only falling, dragging or chasing needs the ledge list
    if (MOBILE && !C.simple) { C.fs = (C.fs || 0) + (C.last0 ? Math.min(200, now - C.last0) : 16); C.fn = (C.fn || 0) + 1; C.last0 = now; if (C.fn >= 120) { if (C.fs / C.fn > 48) { goSimple(); return; } C.fs = C.fn = 0; } }
    if (!C.drag) {
      if (C.ground) {
        // stay glued to the ledge as the page scrolls
        let top = VH(), left = -1e4, right = 1e4;
        if (C.ground.el) { top = C.ground.dt - scrollY; left = C.ground.left; right = C.ground.right; }
        const cx = C.x + PW / 2;
        if (C.ground.el && (top < 66 || top > VH() || cx < left - 6 || cx > right + 6)) { C.ground = null; C.vy = 0; setMode('air'); }
        else {
          C.y = top;
          // decide where to go: the pointer, loosely, when it is close and moving; otherwise rest
          const idle = now - Math.max(mt, C.wake);
          let goal = C.tx;
          if (laserOn && mt) goal = mx - PW / 2;
          if (goal !== null) {
            const dx = goal - C.x;
            if (Math.abs(dx) > 14) { C.dir = dx > 0 ? 1 : -1; C.x += C.dir * (laserOn ? WALK * 3.2 : (C.tx !== null && C.wander ? WALK * .8 : WALK)) * dt; setMode('walk'); stopAct(); pet.classList.toggle('run', laserOn); pet.classList.remove('crouch'); }
            else { C.tx = null; C.wander = false; setMode('sit'); pet.classList.remove('run');
              if (laserOn && Math.abs(my - C.y) < 60 && now - C.jumpT > 900) { pet.classList.add('crouch'); if (Math.random() < .03) { pet.classList.remove('crouch'); C.jumpT = now; C.vy = -520; C.vx = (Math.random() - .5) * 160; C.ground = null; setMode('air'); say(lang === 'tr' ? 'hap!' : 'got it!', 700); } } }
            // jump up when the pointer is clearly above and a ledge is in reach
            if (laserOn && mt && my < C.y - 60 && now - C.jumpT > 600) {
              const dist = p => mx < p.left ? p.left - mx : mx > p.right ? mx - p.right : 0;
              const up = C.plats.filter(p => p.el && p.top < C.y - 30 && p.top > C.y - (laserOn ? 620 : 190) && p.top > my - 60 && (laserOn || (mx > p.left && mx < p.right)) && Math.abs((p.left + p.right) / 2 - cx) < 420)
                .sort((a, b) => laserOn ? dist(a) - dist(b) || a.top - b.top : b.top - a.top)[0];
              if (up) { C.jumpT = now; jumpTo(up, Math.max(up.left + 4, Math.min(up.right - PW - 4, mx - PW / 2))); } else if (now - C.jumpT > 1600 && Math.abs(mx - cx) < 120) { C.jumpT = now; C.vy = -Math.sqrt(2 * G * Math.min(520, C.y - my)); C.vx = (mx - cx) * 1.2; C.ground = null; setMode('air'); say(lang === 'tr' ? 'hap!' : 'got it!', 700); }
            }
            // laser below: hop down to the ledge under the dot (or the floor), skipping the ledge it stands on
            if (laserOn && mt && my > C.y + 50 && C.ground.el && now - C.jumpT > 700) {
              const dn = C.plats.filter(p => p.el !== C.ground.el && p.top > C.y + 24 && p.top <= my + 80 && mx > p.left - 30 && mx < p.right + 30).sort((a, b) => b.top - a.top)[0] || C.plats[0];
              C.jumpT = now; C.ignoreEl = C.ground.el; jumpTo(dn, Math.max(dn.el ? dn.left + 4 : 4, Math.min(dn.el ? dn.right - PW - 4 : innerWidth - PW - 4, mx - PW / 2)));
            }
          } else if (C.mode === 'walk') setMode('sit');
          if (C.mode === 'sit' && !C.act && idle > 60000 && now > C.nextAct - 500) { setMode('sleep'); say('z z z', 2600); }
          if (C.mode === 'sit' && !C.act && !laserOn && !pet.classList.contains('dizzy') && now > C.nextAct && now - Math.max(mt, C.wake) > 5000) doSomething(now, cx);
        }
      } else {
        const py = C.y;
        C.vy += G * dt; C.x += C.vx * dt; C.y += C.vy * dt; C.vx *= .995;
        if (C.x < 0) { C.x = 0; C.vx = Math.abs(C.vx) * .4; } if (C.x > innerWidth - PW) { C.x = innerWidth - PW; C.vx = -Math.abs(C.vx) * .4; }
        if (C.vy > 0) {
          const cx = C.x + PW / 2;
          const land = C.plats.filter(p => (!C.ignoreEl || p.el !== C.ignoreEl) && py <= p.top + 2 && C.y >= p.top && cx > p.left && cx < p.right).sort((a, b) => a.top - b.top)[0];
          if (land) { C.y = land.top; C.vy = 0; C.vx = 0; C.ground = land; C.ignoreEl = null; setMode('sit'); C.wake = now; }
        }
        if (C.y < 70 && C.vy < 0) C.vy = Math.abs(C.vy) * .2;
        // never fall out of the window: the bottom edge is always a floor
        if (C.y >= VH() && C.vy >= 0) { C.y = VH(); C.vy = 0; C.vx = 0; C.ground = {top: VH(), left: -1e4, right: 1e4, el: null}; C.ignoreEl = null; setMode('sit'); C.wake = now; }
      }
    }
    if (Math.abs(C.vx) > 20 && !C.ground) C.dir = C.vx > 0 ? 1 : -1;
    if (!isFinite(C.x) || !isFinite(C.y) || C.y > VH() + 5 || C.x < -PW || C.x > innerWidth) { C.x = Math.max(0, Math.min(innerWidth - PW, isFinite(C.x) ? C.x : 60)); C.y = VH(); C.vx = C.vy = 0; C.ground = {top: VH(), left: -1e4, right: 1e4, el: null}; setMode('sit'); }
    // over a phone picture, freeze the tail and blink so the picture underneath is not repainted every frame
    if (!MOBILE && now - (C.ovT || 0) > 300) { C.ovT = now; const cx2 = C.x + PW / 2, cy2 = C.y - PH / 2; C.over = [...document.querySelectorAll('.phone')].some(el => { const r = el.getBoundingClientRect(); return cx2 > r.left - 30 && cx2 < r.right + 30 && cy2 > r.top - 30 && cy2 < r.bottom + 30; }); pet.classList.toggle('still', C.over && !C.drag); }
    if (C.flipped !== (C.dir < 0)) { C.flipped = C.dir < 0; pet.classList.toggle('flip', C.flipped); }
    const tf = `translate(${Math.round(C.x)}px,${Math.round(C.y - PH + (MOBILE ? 0 : 2))}px)`;
    if (tf !== C.tf) { C.tf = tf; pet.style.transform = tf; } // write only when it moved
    if (laserOn && (mx !== C.lmx || my !== C.lmy)) { C.lmx = mx; C.lmy = my; laser.style.transform = `translate(${mx}px,${my}px)`; }
    // nothing moving: stop the loop until a scroll, a touch, the laser or the next idle action wakes it
    const calm = C.ground && !C.drag && C.tx === null && !laserOn && C.mode !== 'walk' && C.mode !== 'air' && now - lastScroll > 400 && now - mt > 600;
    if (calm) { catRun = false; C.last0 = 0; clearTimeout(catSleepT); catSleepT = setTimeout(wakeCat, Math.max(250, (C.nextAct || 0) - now)); }
    else requestAnimationFrame(petTick);
  }
  let catRun = false, catSleepT = 0;
  function wakeCat() { if (catRun || C.simple) return; catRun = true; clearTimeout(catSleepT); C.last = performance.now(); C.last0 = 0; requestAnimationFrame(petTick); }
  C.ground = {top: VH(), left: -1e4, right: 1e4, el: null};
  if (MOBILE) C.x = Math.round(Math.min(90, innerWidth * .18));
  measurePlats(); addEventListener('load', measurePlats); wakeCat();
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') wakeCat(); }, {passive: true});
  // if a phone cannot keep up (under ~20 fps on average), fall back to the simple cat below
  function goSimple() {
    C.simple = true; catRun = false; clearTimeout(catSleepT); C.ground = {top: VH(), left: -1e4, right: 1e4, el: null};
    pet.style.transform = '';
    // simple cat: no physics loop. It sits on the bottom edge (pinned with CSS bottom), idles with CSS animations,
    // purrs when tapped, strolls now and then, and walks after the laser with one CSS transition per move.
    pet.classList.add('mob'); let mobX = Math.max(4, Math.min(innerWidth - PW - 4, Math.round(C.x))), mobWalkT = 0;
    const walkTo = (x, speed) => {
      x = Math.max(4, Math.min(innerWidth - PW - 4, x)); const d = Math.abs(x - mobX); if (d < 6) return;
      stopAct(); const dur = d / (speed || 45);
      if (C.flipped !== (x < mobX)) { C.flipped = x < mobX; pet.classList.toggle('flip', C.flipped); }
      pet.style.transitionDuration = dur.toFixed(2) + 's'; pet.style.transform = `translateX(${Math.round(x)}px)`; mobX = x;
      pet.classList.add('walk'); pet.classList.toggle('run', !!laserOn); clearTimeout(mobWalkT);
      mobWalkT = setTimeout(() => pet.classList.remove('walk', 'run'), dur * 1000);
    };
    mobChase = () => { const n = performance.now(); if (n - (C.chT || 0) < 350) return; C.chT = n; walkTo(mx - PW / 2, 220); };
    pet.style.transform = `translateX(${mobX}px)`;
    mobGo = x => { if (Math.abs(x - mobX) >= 6) { walkTo(x, 90); return false; } if (pet.classList.contains('walk')) return false; if (C.flipped) { C.flipped = false; pet.classList.remove('flip'); } return true; };
    setInterval(() => {
      if (document.hidden || laserOn || C.pair || C.act || pet.classList.contains('walk') || pet.classList.contains('love')) return;
      const r = Math.random(), now = performance.now();
      if (r < .2) walkTo(30 + Math.random() * Math.min(170, innerWidth * .45));
      else if (r < .55) anim('yarnplay', 4400, now); else if (r < .72) anim('lick', 3000, now);
      else if (r < .86) anim('stretch', 1700, now); else anim('lookaround', 1900, now);
    }, 7000);
  }
  var mobChase = () => {}, mobGo = () => false;

  // the laser brings a second, rainbow cat that waits in the bottom right corner. When the first cat is rainbow too
  // (and the laser is off) it walks over, the two cuddle for a few seconds, a kitten appears and they nap side by side.
  // Light on purpose: one slow timer, no frame loop, and its tail and blink are paused while it only sits.
  let pet2 = null, pet2X = 0;
  function secondCat() {
    if (pet2) return;
    pet2 = document.createElement('div'); pet2.id = 'pet2'; pet2.className = 'pet mob pride flip walk' + (MOBILE ? ' sm' : '');
    pet2.setAttribute('aria-hidden', 'true');
    const tag = document.createElement('span'); tag.className = 'name'; tag.textContent = 'Eg28';
    const svg = pet.querySelector('.kitty').cloneNode(true); svg.querySelector('defs').remove(); // the gradient id stays unique
    pet2.append(tag, svg); pet2.style.setProperty('--fur', 'url(#pride)'); pet2.style.setProperty('--fur2', 'url(#pride)');
    pet2.style.transform = `translateX(${innerWidth + 20}px)`; document.body.appendChild(pet2); void pet2.offsetWidth;
    pet2.addEventListener('click', () => { heart(pet2); cuddleAgain(); }); pet.addEventListener('click', cuddleAgain);
    pet2.style.transitionDuration = reduce ? '0s' : '1.6s'; placeCat2();
    setTimeout(() => { pet2.classList.remove('walk'); pet2.classList.add('still'); pet2.style.transitionDuration = '0s'; }, reduce ? 0 : 1600);
    setInterval(pairTick, 700);
  }
  function placeCat2() {
    const x = document.documentElement.clientWidth - PW - (MOBILE ? 14 : 28);
    if (x !== pet2X) { pet2X = x; pet2.style.transform = `translateX(${x}px)`; placeKitten(); }
  }
  // like breeding two animals in Minecraft: hearts, and then a kitten pops up next to them (once per visit)
  let kitten = null;
  function placeKitten() { if (kitten) kitten.style.transform = `translateX(${Math.round(pet2X - PW * 1.42)}px)`; }
  function addKitten() {
    if (kitten) return;
    kitten = document.createElement('div'); kitten.id = 'pet3'; kitten.className = 'pet mob still jump'; kitten.setAttribute('aria-hidden', 'true');
    kitten.style.cssText = `width:${Math.round(PW * .56)}px;height:${Math.round(PH * .56)}px;--fur:url(#pride);--fur2:url(#pride)`;
    kitten.append(pet2.querySelector('.kitty').cloneNode(true)); document.body.appendChild(kitten); placeKitten();
    kitten.addEventListener('click', () => heart(kitten));
    for (let i = 0; i < 4; i++) setTimeout(() => heart(i % 2 ? kitten : pet2), i * 160);
  }
  let pairN = 0;
  const nap = on => { pet2.classList.toggle('sleep', on); if (MOBILE) pet.classList.toggle('still', on); if (on !== (C.mode === 'sleep') && (C.simple || C.mode !== 'air')) setMode(on ? 'sleep' : 'sit'); };
  function cuddleAgain() { if (C.pair) { pairN = 0; nap(false); } }
  function pairTick() {
    if (document.hidden) return;
    placeCat2();
    const on = pet.classList.contains('pride') && !laserOn && !C.drag && !pet2.classList.contains('walk');
    if (!on) { if (C.pair) { C.pair = false; C.tx = null; pairN = 0; nap(false); pet2.classList.remove('love'); pet2.classList.add('still'); } return; }
    C.pair = true; C.wake = performance.now(); C.nextAct = C.wake + 5000;
    const goal = pet2X - Math.round(PW * .86);
    let there = false;
    if (C.simple) there = mobGo(goal);
    else if (C.mode !== 'air') {
      if (C.ground && C.ground.el) { C.ignoreEl = C.ground.el; C.plats = plats(); jumpTo({top: VH()}, C.x + 40); }
      else if (Math.abs(goal - C.x) > 14) { C.wander = false; C.tx = goal; }
      else { C.x = goal; C.dir = 1; there = true; }
      wakeCat();
    }
    const cuddling = there && pairN < 15; // about ten seconds
    pet2.classList.toggle('love', cuddling); pet2.classList.toggle('still', !cuddling);
    if (cuddling) { stopAct(); clearTimeout(loveT); pet.classList.add('love'); loveT = setTimeout(() => pet.classList.remove('love'), 1500); if (pairN++ % 2 === 0) heart(pairN % 4 === 1 ? pet : pet2); }
    else if (there) { pet.classList.remove('love'); addKitten(); nap(true); }
  }

  // confetti when someone heads for the download
  function confetti(x, y) {
    const c = document.createElement('canvas'); c.id = 'confetti';
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    document.body.appendChild(c);
    const g = c.getContext('2d'); g.scale(dpr, dpr);
    const cols = ['#2b57c8', '#b5c9ec', '#b0d6bf', '#cbc0e8', '#e9d3a0', '#eab9ab'];
    const ps = Array.from({length: 120}, () => {
      const a = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 4.5;
      return {x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4.5, r: Math.random() * 6.3, vr: (Math.random() - .5) * .4,
        w: 6 + Math.random() * 6, h: 4 + Math.random() * 4, c: cols[Math.floor(Math.random() * cols.length)]};
    });
    const t0 = performance.now();
    const frame = now => {
      const t = now - t0;
      g.clearRect(0, 0, innerWidth, innerHeight);
      g.globalAlpha = Math.max(0, 1 - Math.max(0, t - 2600) / 900);
      ps.forEach(p => {
        p.vy = Math.min(p.vy + .09, 2.4); p.vx *= .99; p.x += Math.sin((t + p.r * 300) / 260) * .6; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c;
        g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2)) + 1); g.restore();
      });
      if (t < 3500) requestAnimationFrame(frame); else c.remove();
    };
    requestAnimationFrame(frame);
  }
  document.querySelectorAll('a[href="#download"]').forEach(a => a.addEventListener('click', e => {
    const r = a.getBoundingClientRect();
    confetti(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
  }));

  setLang(lang);
}
