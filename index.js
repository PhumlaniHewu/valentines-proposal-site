document.addEventListener('DOMContentLoaded', () => {
  // Paragraph reveal (all together)
  const paras = document.querySelectorAll('.card p');
  paras.forEach(p => p.classList.add('reveal-start'));
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      paras.forEach(p => p.classList.add('reveal-in'));
    });
  });

  // YES button confetti + delayed navigation
  const yesBtn = document.querySelector('.btn-yes');
  function confettiBurst(x, y) {
    for (let i = 0; i < 24; i++) {
      const dot = document.createElement('span');
      dot.className = 'confetti-dot';
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.setProperty('--dx', `${(Math.random() - 0.5) * 220}px`);
      dot.style.setProperty('--dy', `${-Math.random() * 180 - 30}px`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 900);
    }
  }

  if (yesBtn) {
    yesBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const rect = yesBtn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      confettiBurst(x, y);

      const href = yesBtn.getAttribute('href');
      if (href) {
        setTimeout(() => {
          window.location.href = href;
        }, 450);
      }
    });
  }

  // NO button runs away and cannot be clicked
  const noBtn = document.querySelector('.btn-no');
  if (noBtn) {
    noBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });

    function moveNoButtonAway(clientX, clientY) {
      const rect = noBtn.getBoundingClientRect();
      const btnCenterX = rect.left + rect.width / 2;
      const btnCenterY = rect.top + rect.height / 2;

      let dx = btnCenterX - clientX;
      let dy = btnCenterY - clientY;

      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) {
        dx = (Math.random() - 0.5) * 2;
        dy = (Math.random() - 0.5) * 2;
      }

      const len = Math.hypot(dx, dy) || 1;
      dx /= len;
      dy /= len;

      const jump = 90;
      let newLeft = rect.left + dx * jump;
      let newTop = rect.top + dy * jump;

      const pad = 8;
      newLeft = Math.max(pad, Math.min(window.innerWidth - rect.width - pad, newLeft));
      newTop = Math.max(pad, Math.min(window.innerHeight - rect.height - pad, newTop));

      noBtn.style.position = 'fixed';
      noBtn.style.left = `${newLeft}px`;
      noBtn.style.top = `${newTop}px`;
      noBtn.style.zIndex = '1000';
    }

    noBtn.addEventListener('mouseenter', (e) => {
      moveNoButtonAway(e.clientX, e.clientY);
    });

    document.addEventListener('mousemove', (e) => {
      const rect = noBtn.getBoundingClientRect();
      const near =
        e.clientX > rect.left - 30 &&
        e.clientX < rect.right + 30 &&
        e.clientY > rect.top - 30 &&
        e.clientY < rect.bottom + 30;

      if (near) moveNoButtonAway(e.clientX, e.clientY);
    });

    noBtn.addEventListener(
      'touchstart',
      (e) => {
        const t = e.touches[0];
        moveNoButtonAway(t.clientX, t.clientY);
        e.preventDefault();
      },
      { passive: false }
    );
  }
});
