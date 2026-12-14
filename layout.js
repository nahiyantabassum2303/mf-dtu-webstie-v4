/* =========================================================
   layout.js  -  markup that is the same on every page:
   icon sprite, header, footer and the branch-finder pin + popup.
   Each page calls these at the spot where the markup used to sit.
   Edit here once and all six pages update.
   ========================================================= */
(function(){
  'use strict';
  var SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="imgIcon" viewBox="0 0 48 48" fill="none">
    <rect x="4" y="7" width="40" height="34" rx="6" stroke="currentColor" stroke-width="2"/>
    <circle cx="16" cy="18" r="4" stroke="currentColor" stroke-width="2"/>
    <path d="M4 33l11-11a3 3 0 0 1 4.2 0L30 33" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22 33l7.5-7.5a3 3 0 0 1 4.2 0L44 35" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol id="quote" viewBox="0 0 30 22">
    <path d="M0 22V13.2C0 8.6 1.2 5.4 3.6 3.2 5.5 1.4 7.9 0.3 10.8 0L11.6 3.4C9.5 3.9 7.9 4.8 6.8 6.1 5.7 7.3 5.1 8.9 5 10.8H10.8V22H0Z" fill="currentColor"/>
    <path d="M17.5 22V13.2C17.5 8.6 18.7 5.4 21.1 3.2 23 1.4 25.4 0.3 28.3 0L29.1 3.4C27 3.9 25.4 4.8 24.3 6.1 23.2 7.3 22.6 8.9 22.5 10.8H28.3V22H17.5Z" fill="currentColor"/>
  </symbol>
  <symbol id="phoneIcon" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="2" width="14" height="20" rx="3" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="18" r="1" fill="currentColor"/>
  </symbol>
  <symbol id="arrowRight" viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol id="chevL" viewBox="0 0 14 14" fill="none">
    <path d="M9 2 4 7l5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol id="chevR" viewBox="0 0 14 14" fill="none">
    <path d="M5 2l5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol id="check" viewBox="0 0 24 24" fill="none">
    <path d="M4 12l5 5L20 6" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol id="qsSaving" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="9" r="5" stroke="currentColor" stroke-width="1.7"/>
    <path d="M12 7v4M10 9h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M4 19c0-2 3.6-3.5 8-3.5s8 1.5 8 3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </symbol>
  <symbol id="qsSpecialSaving" viewBox="0 0 24 24" fill="none">
    <rect x="7" y="11" width="10" height="8" rx="2" stroke="currentColor" stroke-width="1.7"/>
    <path d="M9 11V8a3 3 0 0 1 6 0v3" stroke="currentColor" stroke-width="1.7"/>
    <circle cx="12" cy="15" r="1.2" fill="currentColor"/>
  </symbol>
  <symbol id="qsDue" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="4" width="14" height="17" rx="2" stroke="currentColor" stroke-width="1.7"/>
    <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" stroke="currentColor" stroke-width="1.7"/>
    <path d="M12 10v4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    <circle cx="12" cy="16.5" r="0.9" fill="currentColor"/>
  </symbol>
  <symbol id="qsBundle" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.7"/>
    <path d="M8 9h3M9.5 7.5v3M14 9h3M8 15h3M14 15h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </symbol>
  <symbol id="qsAddMoney" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" stroke-width="1.7"/>
    <path d="M8 10h8M12 10v6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </symbol>
  <symbol id="qsBill" viewBox="0 0 24 24" fill="none">
    <rect x="6" y="3" width="12" height="18" rx="2" stroke="currentColor" stroke-width="1.7"/>
    <path d="M9 8h6M9 12h6M9 16h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </symbol>
  <symbol id="qsRefer" viewBox="0 0 24 24" fill="none">
    <path d="M3 11l17-8-6 17-3-7-8-2Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
  </symbol>
  <symbol id="qsOffer" viewBox="0 0 24 24" fill="none">
    <path d="M12 20s-7-4.4-7-9.5A4.5 4.5 0 0 1 12 8a4.5 4.5 0 0 1 7 2.5C19 15.6 12 20 12 20Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M9.5 13.5l4-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </symbol>
  <symbol id="iconAgami" viewBox="0 0 42 42" fill="none">
    <path d="M14 22c0-6 4-10 10-10 5 0 8 3 9 6h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1l-2 5h-4v-3h-6l-2 3H16v-4c-2-1-2-2-2-4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    <circle cx="28" cy="17" r="1.4" fill="currentColor"/>
  </symbol>
  <symbol id="iconEkota" viewBox="0 0 42 42" fill="none">
    <rect x="10" y="8" width="22" height="27" rx="3" stroke="currentColor" stroke-width="1.7"/>
    <path d="M16 16h10M16 22h10M16 28h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </symbol>
  <symbol id="iconWallet" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="13" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M3 10h18" stroke="currentColor" stroke-width="1.7"/><circle cx="16.5" cy="14.5" r="1.2" fill="currentColor"/></symbol>
  <symbol id="iconShield" viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 12l2.2 2.2L15.5 10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="iconClock" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7"/><path d="M12 7v5l3.2 2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="iconCalc" viewBox="0 0 24 24" fill="none"><rect x="5" y="3" width="14" height="18" rx="2.5" stroke="currentColor" stroke-width="1.7"/><rect x="8" y="6" width="8" height="3.5" rx="1" stroke="currentColor" stroke-width="1.5"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
  <symbol id="iconBell" viewBox="0 0 24 24" fill="none"><path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M10 20.5a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
  <symbol id="iconMapPin" viewBox="0 0 24 24" fill="none"><path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="11" r="2.2" stroke="currentColor" stroke-width="1.7"/></symbol>
  <symbol id="iconUserPlus" viewBox="0 0 24 24" fill="none"><circle cx="10" cy="8" r="3.4" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 19.5c0-3.4 2.9-5.6 6.5-5.6 1.3 0 2.5.3 3.5.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M18 13v6M15 16h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
  <symbol id="iconCoins" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><path d="M14.6 9.3c-.5-.8-1.4-1.3-2.6-1.3-1.5 0-2.5.7-2.5 1.8 0 2.6 5.1 1.2 5.1 3.8 0 1.1-1.1 1.9-2.6 1.9-1.2 0-2.2-.5-2.7-1.4M12 6.5V8M12 16v1.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
  <symbol id="iconUsers" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.2" stroke="currentColor" stroke-width="1.7"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="17" cy="9" r="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M17 14c2.4 0 4.2 1.7 4.2 4.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
  <symbol id="iconCheck" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7"/><path d="M8 12.5l2.7 2.7L16 9.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="iconInfo" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7"/><path d="M12 11v5M12 8v.01" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></symbol>
  <symbol id="iconLock" viewBox="0 0 24 24" fill="none"><rect x="5" y="10.5" width="14" height="10" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="15.5" r="1.2" fill="currentColor"/></symbol>
  <symbol id="iconSms" viewBox="0 0 24 24" fill="none"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4 3.5V17h0A2.5 2.5 0 0 1 4 14.5v-8Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.5 9.5h7M8.5 12.5h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
  <symbol id="iconRocket" viewBox="0 0 24 24" fill="none">
    <path d="M5 19c0-6 3-11 9-14 1 6-1 11-7 14l-2 0Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M5 19l-1 2M9 15l-2-1" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </symbol>
  <symbol id="iconDisbursement" viewBox="0 0 24 24" fill="none">
    <path d="M12 3v12M7 10l5 5 5-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M4 20h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </symbol>
  <symbol id="iconLeaf" viewBox="0 0 24 24" fill="none"><path d="M5 19c0-8.5 5-13.5 14-14 0 9-5 14-13.5 14" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M5 19c3-4.5 6-7.5 10-9.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
  <symbol id="iconHeart" viewBox="0 0 24 24" fill="none"><path d="M12 20s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>
</svg>`;

  var HEADER = `<header>
  <div class="bar">
    <a class="brand" href="{{HOME}}" aria-label="BRAC Microfinance হোম">
      <span class="logo-badge">
        <img src="assets/brac-logo-white-transparent.png" alt="BRAC" width="96" height="32">
      </span>
      <span class="brand-copy">Microfinance<span class="brand-sub">Digital Transformation Unit</span></span>
    </a>

    <div class="divider"></div>

    <nav class="primary" aria-label="মূল মেনু">
      <a href="service.html">সার্ভিস</a>

      <div class="products" data-dropdown>
        <button type="button" aria-expanded="false" aria-controls="menuDigital">
          ডিজিটাল প্ল্যাটফর্ম
          <svg class="chev" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="mega" id="menuDigital">
          <p class="mega-title">ডিজিটাল অ্যাপ সমূহ</p>
          <a class="prod-link" href="agami.html">
            <span class="prod-icon has-logo"><img src="assets/agami-logo.png" alt="" width="40" height="40" onerror="this.remove()"><svg width="18" height="18" aria-hidden="true"><use href="#phoneIcon"/></svg></span>
            <span class="prod-copy"><span class="name">Agami</span><span class="desc">হিসাব, ঋণ ও সঞ্চয় একনজরে</span></span>
            <span class="prod-go" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7.5 3.5 11 7l-3.5 3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </a>
          <a class="prod-link" href="ekota.html">
            <span class="prod-icon has-logo"><img src="assets/ekota-logo.png" alt="" width="40" height="40" onerror="this.remove()"><svg width="18" height="18" aria-hidden="true"><use href="#phoneIcon"/></svg></span>
            <span class="prod-copy"><span class="name">Ekota</span><span class="desc">রেফারার হয়ে লিড সুপারিশ করুন, কমিশন আয় করুন</span></span>
            <span class="prod-go" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7.5 3.5 11 7l-3.5 3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </a>
        </div>
      </div>

    </nav>

    <div class="actions">
      <div class="lang-switch" data-active="bn" role="group" aria-label="Language / ভাষা"><span class="lang-thumb" aria-hidden="true"></span><button type="button" data-lang="bn" aria-pressed="true" lang="bn">বাংলা</button><button type="button" data-lang="en" aria-pressed="false" lang="en">EN</button></div>
      <button class="icon-btn hamburger" id="hamburgerBtn" type="button" aria-label="মেনু খুলুন" aria-expanded="false" aria-controls="menuNav">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
    </div>
  </div>
</header>`;

  var FOOTER = `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <a class="footer-logo" href="{{HOME}}" aria-label="BRAC Microfinance">
        <img class="footer-logo-img" src="assets/brac-logo-pink-transparent.png" alt="BRAC" width="140" height="46">
      </a>
      <div class="social-icons">
        <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none"><path d="M15 8.5h2V5h-2c-2.2 0-4 1.8-4 4v2H9v3.5h2V19h3.5v-4.5H17l.5-3.5h-3V9c0-.6.4-1 1.5-1Z" fill="currentColor"/></svg></a>
        <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.6"/><circle cx="8.3" cy="8.5" r="1" fill="currentColor"/><path d="M8.3 11v6M12 11v6M12 13.5c0-1.4 1-2.5 2.2-2.5S16.5 12 16.5 13.5V17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></a>
        <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3.6" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="7" r="1.1" fill="currentColor"/></svg></a>
        <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="6.5" width="18" height="11" rx="3" stroke="currentColor" stroke-width="1.6"/><path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor"/></svg></a>
      </div>
    </div>

    <div class="footer-main">
      <div class="footer-col footer-address-col">
        <h4>ঠিকানা</h4>
        <address class="footer-address">
          ব্র্যাক সেন্টার, ৭৫ মহাখালী, ঢাকা-১২১২<br>
          ইমেইল: <a href="mailto:info@brac.net">info@brac.net</a>
        </address>
        <p class="footer-hotline">২৪/৭ হটলাইন <strong><a href="tel:16241">16241</a></strong></p>
      </div>

      <nav class="footer-col" aria-label="প্ল্যাটফর্ম লিংক">
        <h4>প্ল্যাটফর্ম</h4>
        <ul>
          <li><a href="agami.html">আগামী অ্যাপ</a></li>
          <li><a href="ekota.html">একতা অ্যাপ</a></li>
          <li><a href="https://explore.brac.net/program/branch-locations/" target="_blank" rel="noopener">শাখা অবস্থান</a></li>
        </ul>
      </nav>

      <!-- TODO: confirm these  -  placeholders to fill out the column, not yet linked to real pages -->
      <nav class="footer-col" aria-label="প্রতিষ্ঠান লিংক">
        <h4>প্রতিষ্ঠান</h4>
        <ul>
          <li><a href="service.html">সার্ভিস</a></li>
          <li><a href="#">ক্যারিয়ার</a></li>
          <li><a href="{{MEDIA}}">মিডিয়া</a></li>
        </ul>
      </nav>

      <!-- TODO: confirm these  -  placeholders to fill out the column, not yet linked to real pages -->
      <nav class="footer-col" aria-label="সহায়তা লিংক">
        <h4>সহায়তা</h4>
        <ul>
          <li><a href="#">যোগাযোগ করুন</a></li>
          <li><a href="#">অভিযোগ ও পরামর্শ</a></li>
          <li><a href="#">সচরাচর জিজ্ঞাসা</a></li>
        </ul>
      </nav>
    </div>

    <div class="footer-bottom">
      <span>© ২০২৬ ব্র্যাক। সর্বস্বত্ব সংরক্ষিত।</span>
    </div>
  </div>
</footer>`;

  var POPUP = `<!-- Branch finder: floating pin + popup card -->
<button type="button" class="bf-pin" id="bfPin" aria-label="নিকটতম শাখা খুঁজুন" aria-haspopup="dialog">
  <span class="bf-pin-label">শাখা খুঁজুন</span>
  <span class="bf-pin-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.5"/></svg></span>
</button>
<div class="bf-modal" id="bfModal" hidden>
  <div class="bf-card" role="dialog" aria-modal="true" aria-labelledby="bfTitle">
    <button type="button" class="bf-x" aria-label="বন্ধ করুন"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <div class="bf-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.5"/></svg></div>
    <h2 id="bfTitle">আপনার নিকটতম ব্র্যাক শাখা খুঁজুন</h2>
    <p>আমরা বর্তমানে বাংলাদেশজুড়ে ৩,১০০টিরও বেশি শাখার মাধ্যমে সেবা প্রদান করছি</p>
    <!-- Currently opens the full branch locator. Wire the input to a real search endpoint when one is available. -->
    <form class="bf-form" action="https://explore.brac.net/program/branch-locations/" method="get" target="_blank" role="search">
      <label for="bfQuery" style="position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0);">জেলা বা উপজেলার নাম</label>
      <input id="bfQuery" name="q" type="search" placeholder="জেলা বা উপজেলার নাম লিখুন" autocomplete="off">
      <button class="btn btn-primary" type="submit">শাখা খুঁজুন</button>
    </form>
    <a class="link-more" href="https://explore.brac.net/program/branch-locations/" target="_blank" rel="noopener">সব শাখার তালিকা দেখুন <svg width="16" height="16" aria-hidden="true"><use href="#arrowRight"/></svg></a>
  </div>
</div>`;

  // pages whose own link in the header is marked aria-current="page"
  var CURRENT = { service:'service.html' };

  window.BRACLayout = {
    sprite: function(){ document.write(SPRITE); },
    header: function(page){
      var h = HEADER.replace('{{HOME}}', page === 'index' ? '#' : 'index.html');
      if(CURRENT[page]) h = h.replace('href="' + CURRENT[page] + '">', 'href="' + CURRENT[page] + '" aria-current="page">');
      document.write(h);
    },
    footer: function(page){
      var home = page === 'index';
      document.write(FOOTER.replace('{{HOME}}', home ? '#' : 'index.html').replace('{{MEDIA}}', home ? '#media' : 'index.html#media'));
    },
    popup: function(){ document.write(POPUP); }
  };
})();