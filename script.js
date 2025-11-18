(function(){
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  function setTheme(mode){
    if (mode === 'light') root.style.colorScheme = 'light';
    if (mode === 'dark') root.style.colorScheme = 'dark';
  }
  let stored = localStorage.getItem('theme');
  if (!stored) stored = prefersDark ? 'dark' : 'light';
  setTheme(stored);
  if (themeToggle){
    themeToggle.addEventListener('click', () => {
      stored = stored === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', stored);
      setTheme(stored);
    });
  }

  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn){
    shareBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const shareData = { title: document.title, text: 'Great read on AI chatbots and conversion', url: location.href };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          await navigator.clipboard.writeText(location.href);
          shareBtn.textContent = 'Copied!';
          setTimeout(() => shareBtn.textContent = 'Share', 1500);
        }
      } catch {}
    });
  }

  const cta = document.getElementById('cta');
  if (cta){
    cta.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'hello@example.com';
      const subject = encodeURIComponent('Interested in AI chatbot to increase conversions');
      const body = encodeURIComponent('Hi team,\n\nWe want to convert more of the traffic we already have. Can you help us implement an AI chatbot?\n\nUse cases:\n- Answer product questions instantly\n- Qualify and book meetings\n- Recover abandoners\n\nThanks!');
      location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    });
  }
})();
