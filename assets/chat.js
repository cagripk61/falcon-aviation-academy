(function () {
  var ANSWERS = [
    { k: ['discovery', 'intro flight', 'first flight', 'trial', 'experience'], a: 'Our Discovery Flight is a 1-hour flight for $189 all-in. A $25 reservation payment is deducted from the $189, so only $164 is due on flight day. You will see the aircraft and local area, including Bridgeport (KXBP), maneuver areas and airspace, and you can take the controls with the CFI. <a href="/discovery-flight/">See the Discovery Flight page</a> or call <a href="tel:+18174753583">+1 (817) 475-3583</a> to reserve.' },
    { k: ['private', 'ppl', 'license', 'licence', 'certificate'], a: 'Private Pilot packages: Best Value (Cessna 150M or Evektor SportStar Plus) $7,299 with 45 hours of flight training and 15 hours of ground training; Standard $8,750; Premium $9,900. Package pricing is reserved for the first 35 enrolled students. <a href="/private-pilot/">Private Pilot details</a>' },
    { k: ['instrument', 'ifr'], a: 'Instrument Rating packages: Best Value (Cessna 150M or Evektor SportStar Plus) $6,900 including minimum required flight training, CFI fees and 12 hours of ground training; Standard $8,750; Premium $9,900. <a href="/instrument-rating/">Instrument Rating details</a>' },
    { k: ['commercial', 'cpl'], a: 'Commercial Pilot packages: Best Value (Cessna 150M or Evektor SportStar Plus) $5,900; Standard $8,750; Premium $9,900. <a href="/commercial-pilot/">Commercial Pilot details</a>' },
    { k: ['price', 'cost', 'how much', 'package', 'tuition', 'fee'], a: 'Three packages per certificate: Best Value in the Cessna 150M or Evektor SportStar Plus (PPL $7,299, IR $6,900, CPL $5,900), Standard $8,750, and Premium $9,900. Pricing is reserved for the first 35 enrolled students. <a href="/pricing/">See all pricing</a>' },
    { k: ['fleet', 'aircraft', 'plane', 'cessna', 'cherokee', 'rv-12', 'sportstar', 'musketeer'], a: 'Our fleet: Cessna 150M (N6046K), Cessna 172K (N84358), Piper Cherokee, Beechcraft Musketeer A23 (N1470L), Evektor SportStar Plus (N816EV), and Van’s RV-12iS (N616TF) with full glass cockpit and autopilot. <a href="/fleet/">Meet the fleet</a>' },
    { k: ['where', 'location', 'address', 'directions', 'hicks', 'airport'], a: 'We are at Hicks Airfield (T67), 100 Aviator Drive, Fort Worth, TX 76179, beneath the Dallas–Fort Worth Class B airspace with 10+ airports within a 30-minute flight.' },
    { k: ['instructor', 'cfi', 'teacher'], a: 'Our instructor team has 50+ years of combined CFI experience. <a href="/instructors/">Meet the instructors</a>' },
    { k: ['book', 'reserve', 'schedule', 'appointment', 'sign up', 'enroll', 'start'], a: 'To reserve a Discovery Flight or start training, call <a href="tel:+18174753583">+1 (817) 475-3583</a> or email <a href="mailto:falconaviationac@gmail.com">falconaviationac@gmail.com</a>.' },
    { k: ['contact', 'phone', 'email', 'call', 'talk', 'human'], a: 'Call us at <a href="tel:+18174753583">+1 (817) 475-3583</a> or email <a href="mailto:falconaviationac@gmail.com">falconaviationac@gmail.com</a>.' },
    { k: ['part 61', 'part 141', 'about', 'nonprofit', 'club'], a: 'Falcon Aviation Academy is a Cowtown Flying Club flight-training project: a 10-year nonprofit organization offering affordable Part 61 training at Hicks Airfield. <a href="/about/">About us</a>' },
    { k: ['hello', 'hi', 'hey'], a: 'Hello! Ask me about discovery flights, training packages, our fleet, or location.' }
  ];
  ANSWERS.unshift({ k: ['pic', 'time building', 'time-building', 'international', 'abroad', 'foreign'], a: 'International pilots can build PIC time with many aircraft options to choose from — including our RV-12iS (N616TF) with full glass cockpit and autopilot — at incredible unpublished prices. <a href="/pic-time-building/">See PIC Time Building</a> and send the short form for a personal offer.' });
  var FALLBACK = 'I don’t have that answer yet. Call <a href="tel:+18174753583">+1 (817) 475-3583</a> or email <a href="mailto:falconaviationac@gmail.com">falconaviationac@gmail.com</a> and we will help you directly.';
  var launcher = document.createElement('button');
  launcher.className = 'chat-launcher';
  launcher.textContent = 'Ask Falcon';
  launcher.setAttribute('aria-label', 'Open chat');
  var panel = document.createElement('div');
  panel.className = 'chat-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Falcon Aviation Academy chat');
  panel.innerHTML = '<div class="chat-head"><strong>Falcon Aviation Academy</strong><span>Quick answers about training &amp; flights</span></div><div class="chat-msgs"></div><div class="chat-quick"></div><form class="chat-form"><input type="text" placeholder="Type your question…" aria-label="Type your question"><button type="submit">Send</button></form>';
  document.body.appendChild(launcher);
  document.body.appendChild(panel);
  var msgs = panel.querySelector('.chat-msgs');
  var quick = panel.querySelector('.chat-quick');
  var form = panel.querySelector('.chat-form');
  var input = panel.querySelector('input');
  function add(text, who) {
    var d = document.createElement('div');
    d.className = 'chat-msg ' + who;
    d.innerHTML = text;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function reply(q) {
    var t = ' ' + q.toLowerCase() + ' ';
    for (var i = 0; i < ANSWERS.length; i++) {
      for (var j = 0; j < ANSWERS[i].k.length; j++) {
        if (t.indexOf(ANSWERS[i].k[j]) > -1) { add(ANSWERS[i].a, 'bot'); return; }
      }
    }
    add(FALLBACK, 'bot');
  }
  function ask(q) {
    add(q.replace(/</g, '&lt;'), 'user');
    setTimeout(function () { reply(q); }, 350);
  }
  ['Discovery flight', 'Package prices', 'Our fleet', 'Location', 'Contact'].forEach(function (label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.onclick = function () { ask(label); };
    quick.appendChild(b);
  });
  var greeted = false;
  launcher.onclick = function () {
    panel.classList.toggle('open');
    if (panel.classList.contains('open')) {
      if (!greeted) {
        add('Hi! I can answer quick questions about discovery flights, packages, our fleet and location. What would you like to know?', 'bot');
        greeted = true;
      }
      input.focus();
    }
  };
  form.onsubmit = function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q) return;
    input.value = '';
    ask(q);
  };
})();
