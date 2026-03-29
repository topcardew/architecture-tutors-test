const pages = {
  home: `
    <section class="page-wrap">
      <div class="hero-grid">
        <div class="hero-title">
          <div class="label">Architecture tuition</div>
          <h1>Portfolio development, design projects, personal statement support, and application preparation.</h1>
        </div>
        <div class="hero-copy">
          <p>One-to-one support for students applying to architecture and related courses, with a focus on stronger visual work, clearer strategy, and more confident presentation.</p>
        </div>
        <div class="hero-image-wrap">
          <img class="hero-image" src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=2000&q=80" alt="Architectural model">
        </div>
      </div>
    </section>

    <section>
      <div class="page-wrap">
        <div class="content-grid">
          <div class="split-left-5">
            <img class="tall-image" src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80" alt="Architectural drawings">
            <div class="caption-row">
              <div class="label">Portfolio development</div>
              <div class="caption-text">Drawings, plans, sections, and the development of a coherent body of work.</div>
            </div>
          </div>
          <div class="split-right-7">
            <div class="card">
              <div class="label">At a glance</div>
              <div class="list-lines">
                <div>Online and one-to-one</div>
                <div>Portfolio preparation and design work</div>
                <div>Personal statement and interview preparation</div>
                <div>University-specific application support</div>
              </div>
            </div>
            <div class="content-grid" style="margin-top:1.5rem;">
              <div class="split-left-5">
                <img class="small-image" src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80" alt="Wall drawing">
              </div>
              <div class="split-right-7">
                <img class="small-image" src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=80" alt="Architectural desk">
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  services: `
    <section class="page-section page-panel">
      <div class="page-wrap">
        <div class="label">Services</div>
        <div class="split-grid">
          <div class="split-left-4 info-large">
            <p>Clear architecture-specific support for parents and students who need more than general tutoring.</p>
          </div>
          <div class="split-right-8">
            <div class="service-grid">
              <div class="service-item">
                <h2>Portfolio development</h2>
                <p>Build a portfolio from scratch or refine an existing one. Focus on project selection, diversity, coherence, and showing genuine architectural potential.</p>
              </div>
              <div class="service-item">
                <h2>Design projects</h2>
                <p>Guidance on drawing, model-making, spatial thinking, concept development, and producing stronger creative work for applications.</p>
              </div>
              <div class="service-item">
                <h2>Personal statement support</h2>
                <p>Help with personal statements, short written reflections, and shaping a clear account of interests, process, and motivation.</p>
              </div>
              <div class="service-item">
                <h2>University-specific preparation</h2>
                <p>Tailoring applications for different schools, preparing interview material, and identifying where additional work may be needed.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  portfolio: `
    <section class="page-section">
      <div class="page-wrap">
        <div class="label">Portfolio</div>
        <div class="portfolio-grid">
          <article class="portfolio-item large">
            <img class="tall-image" src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=2000&q=80" alt="Model studies">
            <div class="caption-row">
              <div class="label">Portfolio development</div>
              <div class="caption-text">Model studies, photographed process work, and visual editing.</div>
            </div>
          </article>
          <article class="portfolio-item small">
            <img class="tall-image" src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80" alt="Design projects">
            <div class="caption-row">
              <div class="label">Design projects</div>
              <div class="caption-text">Drawings, plans, sections, and the development of a coherent body of work.</div>
            </div>
          </article>
          <article class="portfolio-item half">
            <img class="medium-image" src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80" alt="Document design">
            <div class="caption-row">
              <div class="label">Document design</div>
              <div class="caption-text">Layout, sequencing, and how work sits on the page.</div>
            </div>
          </article>
          <article class="portfolio-item half">
            <img class="medium-image" src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=80" alt="Application support">
            <div class="caption-row">
              <div class="label">Application support</div>
              <div class="caption-text">Sketchbooks, references, written preparation, and university-specific strategy.</div>
            </div>
          </article>
          <article class="portfolio-item half">
            <img class="medium-image" src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80" alt="Studio process">
            <div class="caption-row">
              <div class="label">Studio process</div>
              <div class="caption-text">Model photographs, materials, and iterative design thinking.</div>
            </div>
          </article>
          <article class="portfolio-item half">
            <img class="medium-image" src="https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1800&q=80" alt="Preparation">
            <div class="caption-row">
              <div class="label">Preparation</div>
              <div class="caption-text">Calmer structure for parents, tailored development for students.</div>
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
  process: `
    <section class="page-section page-panel">
      <div class="page-wrap">
        <div class="label">Who it is for</div>
        <div class="split-grid">
          <div class="split-left-5">
            <div class="list-lines" style="font-size:17px;line-height:1.8;">
              <div>GCSE and A level students considering architecture</div>
              <div>Foundation and art school applicants</div>
              <div>University applicants preparing architecture portfolios</div>
              <div>Students needing clearer strategy and stronger visual work</div>
            </div>
          </div>
          <div class="split-right-7">
            <img class="tall-image" src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=80" alt="Architectural desk">
            <div class="caption-row">
              <div class="label">Application support</div>
              <div class="caption-text">Sketchbooks, references, written preparation, and university-specific strategy.</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="page-section">
      <div class="page-wrap">
        <div class="label">How it works</div>
        <div class="split-grid">
          <div class="split-left-4 info-large">
            <p>A simple process, structured clearly enough for parents but tailored enough for individual students.</p>
          </div>
          <div class="split-right-8 process-lines">
            <div class="process-row">
              <div class="number">01</div>
              <p>Initial conversation about stage, deadlines, target universities, and current portfolio work.</p>
            </div>
            <div class="process-row">
              <div class="number">02</div>
              <p>A clear plan for portfolio development, application tasks, and areas that need attention.</p>
            </div>
            <div class="process-row">
              <div class="number">03</div>
              <p>Regular one-to-one online sessions with direct feedback and practical next steps.</p>
            </div>
            <div class="process-row">
              <div class="number">04</div>
              <p>A stronger, more coherent application with better work and greater confidence.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  contact: `
    <section class="page-section">
      <div class="page-wrap">
        <div class="label">About</div>
        <div class="split-grid">
          <div class="split-left-5 about-left">
            <p>A cleaner, more practice-like visual language combined with direct, parent-facing information about what the tuition actually covers.</p>
          </div>
          <div class="split-right-7 about-right">
            <p>Replace this section with your real tutoring biography, architecture-related background, student outcomes, and experience guiding applicants through portfolio and university preparation.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="page-section page-panel">
      <div class="page-wrap">
        <div class="label">Contact</div>
        <div class="split-grid">
          <div class="split-left-5 info-large">
            <p>Get in touch with a short message outlining the student's year group, target universities, and the kind of support needed.</p>
          </div>
          <div class="split-right-7">
            <div class="card">
              <div class="label">Enquiries</div>
              <a class="contact-email" href="mailto:hello@yourbrand.co.uk">hello@yourbrand.co.uk</a>
              <div class="contact-phone">+44 (0)000 000 0000</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
};

const content = document.getElementById('page-content');
const buttons = document.querySelectorAll('.nav-button[data-page]');

function setActive(page) {
  buttons.forEach((button) => {
    button.classList.toggle('is-active', button.dataset.page === page);
  });
}

function render(page) {
  const safePage = pages[page] ? page : 'home';
  content.innerHTML = pages[safePage];
  setActive(safePage);
  history.replaceState(null, '', '#' + safePage);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => render(button.dataset.page));
});

const initialPage = window.location.hash.replace('#', '') || 'home';
render(initialPage);
