// ============================================================
//  WORST UI — script.js
//  Every function is labeled with the UI/UX principle it breaks.
// ============================================================

/* BAD PRACTICE: All logic runs on DOMContentLoaded but is disorganized,
   with no separation of concerns, inline event handlers mixed with
   addEventListener calls, and global variables scattered everywhere.
   BREAKS: Code maintainability, single-responsibility principle */

// BAD PRACTICE: Global state stored as loose variables (no encapsulation)
// BREAKS: Separation of concerns, predictability
var popupCount        = 0;
var fakeSearchRunning = false;
var annoyanceInterval = null;
var randomMoverInterval = null;

document.addEventListener('DOMContentLoaded', function () {

  /* ── 1. RANDOM POPUP BOMBARDMENT ─────────────────────────
     BREAKS: User control & freedom (Nielsen #3),
             attention management, task completion         */
  var popupMessages = [
    "🎉 CONGRATULATIONS! You are our 1,000,000th visitor! Click anywhere to claim prize!",
    "⚠️ WARNING: Your seat is about to expire in 3 seconds! Act NOW!",
    "💌 Subscribe to our newsletter to UNLOCK the BACK button!",
    "🔥 FLASH SALE: 5% off if you enter your credit card number RIGHT NOW!",
    "🛸 Did you know? Aliens fly for free on Tuesdays! Terms apply.",
    "📣 ERROR 404: Good design not found on this page.",
    "🚨 Your session will reset in 99 seconds unless you watch this ad!",
    "🎁 MYSTERY BOX: Click OK to receive a mystery extra fee on your booking!",
  ];

  // BAD PRACTICE: Show first popup immediately on page load — no user action
  // BREAKS: Interruption, user autonomy, task flow
  setTimeout(function () { showRandomPopup(); }, 800);

  // BAD PRACTICE: Show additional popups at random intervals (every 7–15 s)
  // BREAKS: Distraction, WCAG 2.2.2 (interruptions)
  setInterval(function () {
    if (Math.random() > 0.3) { showRandomPopup(); }
  }, 7000 + Math.random() * 8000);

  function showRandomPopup() {
    var overlay = document.getElementById('popup-overlay');
    var msg     = document.getElementById('popup-message');
    if (!overlay || !msg) return;
    // BAD PRACTICE: Popup message chosen randomly — no context relevance
    // BREAKS: Relevance, user trust
    msg.textContent = popupMessages[Math.floor(Math.random() * popupMessages.length)];
    overlay.classList.remove('hidden');
    popupCount++;

    // BAD PRACTICE: Automatically reopen popup if closed "too quickly"
    // BREAKS: User control, hostile UX
    setTimeout(function () {
      if (popupCount % 3 === 0) {
        overlay.classList.remove('hidden');
      }
    }, 2000);
  }

  // BAD PRACTICE: "Fake dismiss" button triggers a second popup instead of closing
  // BREAKS: Deceptive patterns (dark pattern), user freedom
  var fakeDismiss = document.getElementById('popup-close-fake');
  if (fakeDismiss) {
    fakeDismiss.addEventListener('click', function () {
      document.getElementById('popup-message').textContent =
        "⚠️ By dismissing this popup you agree to our 47-page Terms of Service. Proceed?";
      // Shake the popup harder to create urgency
      document.querySelector('.popup-box').style.animation = 'shake 0.2s infinite';
    });
  }

  // BAD PRACTICE: Real dismiss is hidden and hard to find (styled as tiny link)
  // BREAKS: Discoverability, user control
  var realDismiss = document.getElementById('popup-close-real');
  if (realDismiss) {
    realDismiss.addEventListener('click', function () {
      document.getElementById('popup-overlay').classList.add('hidden');
      document.querySelector('.popup-box').style.animation = 'shake 0.5s infinite';
    });
  }

  /* ── 2. MISLEADING BUTTON BEHAVIOR ───────────────────────
     BREAKS: Predictability, label accuracy, error prevention */

  // BAD PRACTICE: "CANCEL" button actually submits the form with a confirmation alert
  // BREAKS: Mental model — cancel should discard, not submit
  var fakeBigBtn = document.getElementById('btn-fake-big');
  if (fakeBigBtn) {
    fakeBigBtn.addEventListener('click', function () {
      // BAD PRACTICE: Alert dialog used for critical confirmation instead of inline validation
      // BREAKS: Modality misuse, flow disruption
      alert("✅ Your flight has been BOOKED! $9,999 charged to your card. Thanks for cancelling!");
    });
  }

  // BAD PRACTICE: "CONFIRM" button navigates to a Wikipedia page instead of confirming
  // BREAKS: Affordance, expected navigation, task completion
  var confirmBtn = document.getElementById('btn-confirm-red');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', function () {
      // BAD PRACTICE: Opens external navigation for an internal action
      // BREAKS: Context preservation, user flow
      window.location.href = 'https://en.wikipedia.org/wiki/Chaos_theory';
    });
  }

  // BAD PRACTICE: "NEXT" and "BACK" swap their roles randomly
  // BREAKS: Consistency, predictability (Nielsen #4)
  var nextBtn = document.getElementById('btn-next');
  var backBtn = document.getElementById('btn-back');
  if (nextBtn && backBtn) {
    // Randomly swap button labels on page load so users can't rely on position
    if (Math.random() > 0.5) {
      nextBtn.textContent = 'BACK';
      backBtn.textContent = 'NEXT';
    }
    nextBtn.addEventListener('click', function () {
      // BAD PRACTICE: Clicking "Next" reloads the page and clears the form
      // BREAKS: Error recovery, data persistence
      window.location.reload();
    });
    backBtn.addEventListener('click', function () {
      // BAD PRACTICE: "Back" scrolls to the bottom instead of going back
      // BREAKS: Navigation mental model
      window.scrollTo(0, document.body.scrollHeight);
    });
  }

  /* ── 3. FAKE SEARCH PROGRESS ──────────────────────────────
     BREAKS: System status visibility (Nielsen #1),
             loading state accuracy                          */
  var searchBtn = document.getElementById('btn-search');
  if (searchBtn) {
    searchBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var progressSection = document.getElementById('progress-section');
      var resultsSection  = document.getElementById('results-section');

      if (progressSection) progressSection.style.display = 'block';
      if (resultsSection)  resultsSection.style.display  = 'none';

      // BAD PRACTICE: Progress bar animation does not correspond to real work
      // BREAKS: Accurate system status (Nielsen #1)
      fakeSearchRunning = true;
      var fakeDelay = 1500 + Math.random() * 4000; // random "completion" time

      setTimeout(function () {
        fakeSearchRunning = false;
        if (progressSection) progressSection.style.display = 'none';
        if (resultsSection)  resultsSection.style.display  = 'block';
        // BAD PRACTICE: Results shown are completely unrelated to form input
        // BREAKS: Relevance, context matching
        showRandomFlights();
        // BAD PRACTICE: Trigger another popup right after results appear
        // BREAKS: Task completion flow
        showRandomPopup();
      }, fakeDelay);
    });
  }

  /* ── 4. RANDOM FLIGHT RESULTS ─────────────────────────────
     BREAKS: Relevance, trust, data integrity               */
  function showRandomFlights() {
    var airlines = ['Chaos Air ✈', 'NightmareJet 🛸', 'YoloFly 🚀', 'MaybeAir ❓', 'OopsAirlines 💥'];
    var container = document.getElementById('flights-container');
    if (!container) return;
    container.innerHTML = '';

    // BAD PRACTICE: Price shown is random and changes on every interaction
    // BREAKS: Price transparency, trust
    var rotations = ['-3deg', '1.5deg', '-5deg', '3deg', '-1deg'];
    for (var i = 0; i < 5; i++) {
      var price    = '$' + (Math.floor(Math.random() * 9000) + 999);
      var airline  = airlines[i];
      var duration = Math.floor(Math.random() * 20) + 1 + 'h ' + Math.floor(Math.random() * 59) + 'm';
      var stops    = Math.floor(Math.random() * 10); // up to 9 stops — absurd

      var card = document.createElement('div');
      card.className = 'flight-card';
      // BAD PRACTICE: Random rotation applied via inline style — ignores layout grid
      // BREAKS: Alignment, grid system
      card.style.setProperty('--rot', rotations[i]);
      card.style.transform = 'rotate(' + rotations[i] + ')';

      // BAD PRACTICE: Important info (stops, duration) smaller than irrelevant info (emoji)
      // BREAKS: Visual hierarchy
      card.innerHTML = [
        '<div class="flight-airline">' + airline + '</div>',
        '<div style="font-size:40px">🌍</div>',
        '<div class="flight-price">Price: <strong>' + price + '</strong></div>',
        '<div style="font-size:7px;color:#555">Duration: ' + duration + '</div>',
        '<div style="font-size:7px;color:#555">Stops: ' + stops + '</div>',
        '<button class="btn-select-flight">DO NOT SELECT THIS FLIGHT</button>',
      ].join('');

      // Use addEventListener instead of inline onclick to avoid XSS risk from string interpolation
      var selectBtn = card.querySelector('.btn-select-flight');
      selectBtn.addEventListener('click', (function (p) {
        return function () { selectFlight(selectBtn, p); };
      }(price)));

      container.appendChild(card);
    }
  }

  /* ── 5. MOVING ELEMENTS ───────────────────────────────────
     BREAKS: Fitts's Law — targets must not move,
             cognitive load, motor accessibility             */

  // BAD PRACTICE: Move the real submit button around the page randomly
  // BREAKS: Target acquisition (Fitts's Law), task completion
  var realSubmit = document.getElementById('btn-real-submit');
  if (realSubmit) {
    randomMoverInterval = setInterval(function () {
      var maxX = Math.max(0, window.innerWidth  - 120);
      var maxY = Math.max(0, window.innerHeight - 40);
      realSubmit.style.position = 'fixed';
      realSubmit.style.left     = Math.floor(Math.random() * maxX) + 'px';
      realSubmit.style.top      = Math.floor(Math.random() * maxY) + 'px';
      realSubmit.style.zIndex   = '9990';
    }, 1200);
  }

  // BAD PRACTICE: Hover over any flight card triggers all cards to re-sort randomly
  // BREAKS: Stability, spatial memory
  document.addEventListener('mouseover', function (e) {
    if (e.target.closest && e.target.closest('.flight-card')) {
      var cards   = document.querySelectorAll('.flight-card');
      var arr     = Array.from(cards);
      var parent  = arr[0] && arr[0].parentNode;
      if (!parent) return;
      // Shuffle cards randomly — every hover re-orders results
      for (var i = arr.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        parent.insertBefore(arr[j], arr[i]);
      }
    }
  });

  /* ── 6. ANNOYING PAGE TITLE CHANGES ──────────────────────
     BREAKS: Wayfinding, tab identification                  */
  // BAD PRACTICE: Page title changes constantly — users can't identify the tab
  // BREAKS: Browser tab wayfinding
  var titleMessages = [
    '⚠️ HURRY!', '🔥 SEATS FILLING!', '💸 PRICE CHANGED!',
    '👀 COME BACK!', '🚨 LAST SEAT!', 'ERROR: BOOK NOW!',
  ];
  var titleIdx = 0;
  setInterval(function () {
    document.title = titleMessages[titleIdx % titleMessages.length];
    titleIdx++;
  }, 1500);

  /* ── 7. FAKE COUNTDOWN TIMER ──────────────────────────────
     BREAKS: Honesty, trust, dark patterns (false urgency)   */
  // BAD PRACTICE: Countdown resets to 10:00 whenever it reaches 0
  // BREAKS: Honest urgency communication, deceptive pattern
  var timerEl = document.getElementById('countdown-timer');
  if (timerEl) {
    var seconds = 600; // 10 minutes
    setInterval(function () {
      seconds--;
      if (seconds <= 0) seconds = 600; // RESET — fake urgency
      var m = Math.floor(seconds / 60);
      var s = seconds % 60;
      timerEl.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }, 1000);
  }

  /* ── 8. FORM VALIDATION CHAOS ─────────────────────────────
     BREAKS: Error prevention, recovery, helpful feedback     */
  var form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // BAD PRACTICE: Validation errors shown as browser alerts, not inline
      // BREAKS: Inline error messages (Nielsen #9), context
      var errors = [];
      var from = document.getElementById('from-city');
      var to   = document.getElementById('to-city');

      if (from && to && from.value === to.value && from.value !== '') {
        // BAD PRACTICE: Error message is condescending and unhelpful
        // BREAKS: Error message tone, clarity (Nielsen #9)
        errors.push("Seriously? You want to fly FROM and TO the same city? 🤦");
      }
      if (errors.length === 0) {
        // BAD PRACTICE: Successful form submission triggers a fake error alert
        // BREAKS: Feedback accuracy, trust
        alert("❌ UNEXPECTED ERROR: Your booking failed because Mercury is in retrograde. Please try again never.");
      } else {
        alert("ERRORS FOUND:\n" + errors.join('\n') + "\n\n(Also your card will be charged $1 for this error.)");
      }
    });
  }

  /* ── 9. CONFUSING INPUT BEHAVIORS ────────────────────────
     BREAKS: Input affordance, error prevention              */

  // BAD PRACTICE: Typing in the "From" field auto-fills "To" with the same value
  // BREAKS: Error prevention — encourages the exact mistake the system should catch
  var fromField = document.getElementById('from-city');
  var toField   = document.getElementById('to-city');
  if (fromField && toField) {
    fromField.addEventListener('input', function () {
      // Copy value to destination — guaranteed to trigger the "same city" error
      toField.value = fromField.value;
    });
  }

  // BAD PRACTICE: Date field auto-sets to yesterday (a past date, always invalid)
  // BREAKS: Error prevention, input defaults should be valid
  var dateField = document.getElementById('travel-date');
  if (dateField) {
    var yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    dateField.value = yesterday.toISOString().split('T')[0];
  }

  // BAD PRACTICE: Passenger count input inverts its value on every keypress
  // BREAKS: Input affordance, predictability, data entry
  var passengersField = document.getElementById('passengers');
  if (passengersField) {
    passengersField.addEventListener('keyup', function () {
      var v = parseInt(passengersField.value);
      if (!isNaN(v)) {
        passengersField.value = -v; // negate the value
      }
    });
  }

  /* ── 10. SEAT SELECTION CHAOS ─────────────────────────────
     BREAKS: State visibility, selection feedback            */
  // BAD PRACTICE: Clicking a seat deselects ALL other seats and selects a RANDOM one
  // BREAKS: Spatial memory, user control, direct manipulation
  document.querySelectorAll('.seat').forEach(function (seat) {
    seat.addEventListener('click', function () {
      // Deselect everything
      document.querySelectorAll('.seat').forEach(function (s) {
        s.classList.remove('selected');
      });
      // Select a random seat instead of the clicked one
      var allSeats = document.querySelectorAll('.seat');
      var randomSeat = allSeats[Math.floor(Math.random() * allSeats.length)];
      randomSeat.classList.add('selected');
      // BAD PRACTICE: Confirmation of wrong selection as if it's correct
      // BREAKS: Feedback honesty
      randomSeat.title = 'Selected! (Not the seat you clicked, though 😈)';
    });
  });

  /* ── 11. SCROLL JACKING ───────────────────────────────────
     BREAKS: Scroll expectation, spatial orientation         */
  // BAD PRACTICE: Every scroll event moves the page in the opposite direction
  // BREAKS: Natural scroll behavior, spatial orientation
  var scrollJackEnabled = true;
  window.addEventListener('wheel', function (e) {
    if (scrollJackEnabled) {
      e.preventDefault();
      // Scroll in the opposite direction of user input
      window.scrollBy(0, -e.deltaY * 1.5);
    }
  }, { passive: false });

  // BAD PRACTICE: Disable scroll-jacking after 5 s to confuse users further
  // BREAKS: Consistency, predictability
  setTimeout(function () { scrollJackEnabled = false; }, 5000);

  /* ── 12. RANDOM ELEMENT SHAKING ──────────────────────────
     BREAKS: Cognitive load, visual stability                */
  // BAD PRACTICE: Randomly shake random elements on the page every 3 seconds
  // BREAKS: Calmness, attentional focus
  setInterval(function () {
    var all = document.querySelectorAll('label, input, button, .flight-card');
    if (all.length === 0) return;
    var el = all[Math.floor(Math.random() * all.length)];
    el.style.animation = 'shake 0.3s 3';
    setTimeout(function () { el.style.animation = ''; }, 1000);
  }, 3000);

  /* ── 13. CURSOR TRAIL ─────────────────────────────────────
     BREAKS: Focus, cognitive load                           */
  // BAD PRACTICE: Brightly colored stars follow the cursor everywhere
  // BREAKS: Visual noise, focus distraction
  document.addEventListener('mousemove', function (e) {
    if (Math.random() > 0.85) {
      var star = document.createElement('div');
      star.textContent = ['⭐','💥','🌈','✨','🔥'][Math.floor(Math.random() * 5)];
      star.style.cssText = [
        'position:fixed',
        'left:' + e.clientX + 'px',
        'top:' + e.clientY + 'px',
        'pointer-events:none',
        'font-size:20px',
        'z-index:99999',
        'transition:opacity 1s',
      ].join(';');
      document.body.appendChild(star);
      setTimeout(function () { star.style.opacity = '0'; }, 100);
      setTimeout(function () {
        if (star.parentNode) star.parentNode.removeChild(star);
      }, 1200);
    }
  });

  /* ── 14. CONTEXT MENU HIJACK ──────────────────────────────
     BREAKS: User control, browser conventions              */
  // BAD PRACTICE: Right-click shows a fake "booking error" instead of context menu
  // BREAKS: Browser conventions, user control
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    var msg = document.getElementById('popup-message');
    var overlay = document.getElementById('popup-overlay');
    if (msg && overlay) {
      msg.textContent = '🚫 Right-clicking is forbidden on this website! Your IP has been logged. Proceeding to charge $5 convenience fee.';
      overlay.classList.remove('hidden');
    }
  });

  /* ── 15. CONSOLE SPAM ─────────────────────────────────────
     BREAKS: Developer experience (meta-bad UX for devs)    */
  // BAD PRACTICE: Console flooded with useless, scary messages
  // BREAKS: DevTools usability
  setInterval(function () {
    console.error('💀 CRITICAL: User is not booking fast enough!');
    console.warn('⚠️ WARNING: This code was written intentionally badly. Really.');
    console.log('📢 FUN FACT: This log message is here for no reason.');
  }, 2000);

});

/* ── GLOBAL HELPERS (exposed as globals — bad practice) ──────
   BREAKS: Encapsulation, namespace pollution               */

// BAD PRACTICE: selectFlight exposed as global function — pollutes window
// BREAKS: Module pattern, encapsulation
function selectFlight(btn, price) {
  // BAD PRACTICE: Selecting a flight changes the price to something higher
  // BREAKS: Price consistency, trust, dark pattern
  var newPrice = '$' + (parseInt(price.replace('$', '')) + Math.floor(Math.random() * 500) + 200);
  // BAD PRACTICE: Browser alert used to notify of price change (not inline UI)
  // BREAKS: Non-modal feedback, context
  alert('🎉 Flight selected!\n\nOriginal price: ' + price + '\nNew price (fees added): ' + newPrice + '\n\n(Price updated while you were reading this alert.)');
  if (btn) {
    btn.textContent = 'SELECTED ✓ (Price: ' + newPrice + ')';
    btn.style.background = '#ff0000';
  }
}
