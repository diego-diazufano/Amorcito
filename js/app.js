const START_DATE = new Date(2026, 5, 7);

function updateDaysTogether() {
  const target = document.querySelector('#days-counter');
  if (!target) return;
  const today = new Date();
  const start = new Date(START_DATE.getFullYear(), START_DATE.getMonth(), START_DATE.getDate());
  const current = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const days = Math.max(0, Math.floor((current - start) / 86400000));
  target.textContent = new Intl.NumberFormat('es-ES').format(days);
}

function setupReveal() {
  const elements = document.querySelectorAll('.timeline-entry, .memory-card, .reason-note');
  elements.forEach(el => el.classList.add('will-reveal'));
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach(el => observer.observe(el));
}

function setupLetter() {
  const button = document.querySelector('#letter-button');
  const paper = document.querySelector('#letter-paper');
  if (!button || !paper) return;
  button.addEventListener('click', () => {
    const opening = paper.hidden;
    paper.hidden = !opening;
    button.classList.toggle('is-open', opening);
    button.setAttribute('aria-expanded', String(opening));
    button.querySelector('.envelope-hint').textContent = opening ? 'carta abierta' : 'toca para abrir';
    if (opening && window.matchMedia('(max-width: 700px)').matches) {
      setTimeout(() => paper.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
    }
  });
}

class MemoryLightbox {
  constructor() {
    this.cards = [...document.querySelectorAll('.memory-open')];
    this.modal = document.querySelector('#lightbox');
    this.media = document.querySelector('#lightbox-media');
    this.caption = document.querySelector('#lightbox-caption');
    this.index = 0;
    if (!this.modal || !this.cards.length) return;
    this.cards.forEach((card, index) => card.addEventListener('click', () => this.open(index)));
    document.querySelector('#lightbox-close').addEventListener('click', () => this.close());
    document.querySelector('#lightbox-prev').addEventListener('click', () => this.move(-1));
    document.querySelector('#lightbox-next').addEventListener('click', () => this.move(1));
    this.modal.addEventListener('click', e => { if (e.target === this.modal) this.close(); });
    document.addEventListener('keydown', e => {
      if (!this.modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') this.close();
      if (e.key === 'ArrowLeft') this.move(-1);
      if (e.key === 'ArrowRight') this.move(1);
    });
  }
  open(index) {
    this.index = index;
    this.render();
    this.modal.classList.add('is-open');
    this.modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    document.querySelector('#lightbox-close').focus();
  }
  render() {
    const card = this.cards[this.index];
    this.media.replaceChildren();
    if (card.dataset.video) {
      const video = document.createElement('video');
      video.src = card.dataset.video;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      this.media.append(video);
    } else {
      const img = document.createElement('img');
      img.src = card.dataset.full;
      img.alt = card.querySelector('img')?.alt || 'Recuerdo';
      this.media.append(img);
    }
    this.caption.textContent = card.dataset.caption || '';
    document.querySelector('#lightbox-prev').disabled = this.index === 0;
    document.querySelector('#lightbox-next').disabled = this.index === this.cards.length - 1;
  }
  move(direction) {
    const next = this.index + direction;
    if (next < 0 || next >= this.cards.length) return;
    this.index = next;
    this.render();
  }
  close() {
    const video = this.media.querySelector('video');
    if (video) video.pause();
    this.modal.classList.remove('is-open');
    this.modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }
}

class CoupleQuiz {
  constructor() {
    this.root = document.querySelector('#quiz-content');
    this.progress = document.querySelector('#quiz-progress');
    this.fill = document.querySelector('#progress-fill');
    this.questions = [];
    this.answers = [];
    this.index = 0;
    this.threshold = 0.8;
    this.passed = false;
  }
  async init() {
    if (!this.root) return;
    try {
      const response = await fetch('./data/questions.json');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      this.questions = data.questions || [];
      this.threshold = Number(data.passingThreshold) || 0.8;
      if (!this.questions.length) throw new Error('El archivo no contiene preguntas');
      this.answers = Array(this.questions.length).fill(null);
      this.render();
    } catch (error) {
      console.error('No se pudo cargar el quiz:', error);
      this.root.innerHTML = '<div class="quiz-error"><strong>El quiz necesita que abras la web desde un servidor local.</strong><p>No abras index.html con doble clic. Inicia Live Server en VS Code o ejecuta <code>npx serve .</code> en la carpeta del proyecto.</p></div>';
      this.progress.textContent = '— / —';
    }
  }
  render() {
    const q = this.questions[this.index];
    const total = this.questions.length;
    this.progress.textContent = `${String(this.index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    this.fill.style.width = `${((this.index + 1) / total) * 100}%`;
    this.root.innerHTML = `
      <p class="question-kicker">PREGUNTA ${this.index + 1}</p>
      <h3 class="question-title">${q.question}</h3>
      <div class="answer-list" role="group" aria-label="Respuestas posibles">
        ${q.options.map((option, i) => `<button type="button" class="answer-option ${this.answers[this.index] === i ? 'selected' : ''}" data-answer="${i}" aria-pressed="${this.answers[this.index] === i}"><span class="answer-letter">${String.fromCharCode(65 + i)}</span><span>${option}</span><span class="answer-check">♡</span></button>`).join('')}
      </div>
      <div class="quiz-actions">${this.index > 0 ? '<button class="text-button" id="quiz-back" type="button">← Anterior</button>' : '<span></span>'}<button class="button button-primary" id="quiz-next" type="button" ${this.answers[this.index] === null ? 'disabled' : ''}>${this.index === total - 1 ? 'Ver resultado' : 'Siguiente'} <span>→</span></button></div>
    `;
    this.root.querySelectorAll('.answer-option').forEach(button => button.addEventListener('click', () => {
      this.answers[this.index] = Number(button.dataset.answer);
      this.render();
    }));
    this.root.querySelector('#quiz-next').addEventListener('click', () => this.next());
    this.root.querySelector('#quiz-back')?.addEventListener('click', () => { this.index--; this.render(); });
  }
  next() {
    if (this.answers[this.index] === null) return;
    if (this.index < this.questions.length - 1) {
      this.index++;
      this.render();
    } else this.showResult();
  }
  showResult() {
    const score = this.answers.reduce((sum, answer, i) => sum + (answer === this.questions[i].correctAnswer ? 1 : 0), 0);
    const percentage = Math.round(score / this.questions.length * 100);
    this.passed = percentage >= this.threshold * 100;
    this.progress.textContent = 'FINAL';
    this.fill.style.width = '100%';
    this.root.innerHTML = `
      <div class="quiz-result ${this.passed ? 'passed' : 'try-again'}"><span class="result-heart">${this.passed ? '♡' : '✿'}</span><p class="question-kicker">TU RESULTADO</p><h3>${this.passed ? '¡Lo has conseguido, amor!' : '¡Casi, casi!'}</h3><strong class="result-score">${score} / ${this.questions.length}</strong><p>${this.passed ? 'Has aprobado nuestro pequeño test y te has ganado una sorpresa. Pero tendrás que esperar hasta el 6 de diciembre de 2026 para descubrirla.' : 'Un poquito más y lo tienes. ¡Seguro que la próxima vez lo consigues!'}</p></div>
      <div class="quiz-actions result-actions"><button class="text-button" id="quiz-retry" type="button">↻ Volver a intentarlo</button>${this.passed ? '<button class="button button-primary" id="unlock-gift" type="button">Ir a mi sorpresa ♡</button>' : ''}</div>
    `;
    this.root.querySelector('#quiz-retry').addEventListener('click', () => { this.index = 0; this.answers = Array(this.questions.length).fill(null); this.passed = false; this.render(); });
    this.root.querySelector('#unlock-gift')?.addEventListener('click', () => {
      const button = document.querySelector('#reveal-surprise');
      button.disabled = false;
      button.textContent = 'Ver cuándo descubriré mi sorpresa ♡';
      document.querySelector('#surprise-copy').textContent = '¡Has conseguido tu sorpresa! Ahora solo queda esperar al 6 de diciembre de 2026.';
      document.querySelector('#sorpresa').scrollIntoView({ behavior: 'smooth' });
      button.focus({ preventScroll: true });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateDaysTogether();
  setupReveal();
  setupLetter();
  new MemoryLightbox();
  new CoupleQuiz().init();
  const revealButton = document.querySelector('#reveal-surprise');
  revealButton?.addEventListener('click', () => {
    if (revealButton.disabled) return;
    document.querySelector('#surprise-reveal').hidden = false;
    document.querySelector('#gift-wrap').classList.add('is-open');
    revealButton.hidden = true;
    document.querySelector('#surprise-copy').textContent = 'Tu sorpresa está guardada para el 6 de diciembre de 2026. ¡Ya queda menos, amor!';
    document.querySelector('#surprise-reveal').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});
