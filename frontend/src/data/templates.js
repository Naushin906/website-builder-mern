export const templates = [
  {
    id: 'saas-landing',
    name: 'SaaS Startup Landing',
    description: 'A modern, high-converting landing page with a hero section, feature grids, and call-to-actions.',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    html: `
      <section class="hero-section">
        <div class="container">
          <span class="badge">Introducing v2.0</span>
          <h1>Build Beautiful Websites Faster Than Ever</h1>
          <p>Our drag-and-drop builder makes website creation simple, interactive, and premium out of the box.</p>
          <div class="cta-buttons">
            <a href="#" class="btn btn-primary">Get Started Free</a>
            <a href="#" class="btn btn-secondary">Watch Demo</a>
          </div>
        </div>
      </section>

      <section class="features-section">
        <div class="container">
          <div class="section-header">
            <h2>Why Choose Our Builder?</h2>
            <p>Everything you need to ship stunning web designs quickly.</p>
          </div>
          <div class="features-grid">
            <div class="feature-card">
              <div class="icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Built on top of React and optimized code structures for instant loading speed.</p>
            </div>
            <div class="feature-card">
              <div class="icon">🎨</div>
              <h3>Fully Custom</h3>
              <p>Tweak every block, background color, text size, and spacing to your heart's content.</p>
            </div>
            <div class="feature-card">
              <div class="icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Your website automatically adjusts to look stunning on mobile, tablet, and desktops.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="cta-block">
        <div class="container">
          <h2>Ready to Launch Your Brand?</h2>
          <p>Join thousands of creators and startups building with us today.</p>
          <a href="#" class="btn btn-primary">Start Designing Now</a>
        </div>
      </section>
    `,
    css: `
      body {
        font-family: 'Inter', sans-serif;
        color: #f3f4f6;
        background-color: #0b0f19;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
        text-align: center;
      }
      .hero-section {
        padding: 120px 0 80px 0;
        background: radial-gradient(circle at top, #1e1b4b 0%, #0b0f19 70%);
      }
      .badge {
        background-color: rgba(99, 102, 241, 0.15);
        color: #818cf8;
        padding: 6px 12px;
        border-radius: 9999px;
        font-size: 14px;
        font-weight: 600;
        display: inline-block;
        margin-bottom: 24px;
        border: 1px solid rgba(99, 102, 241, 0.3);
      }
      .hero-section h1 {
        font-size: 56px;
        font-weight: 800;
        line-height: 1.1;
        letter-spacing: -0.02em;
        margin-bottom: 24px;
        background: linear-gradient(135deg, #ffffff 0%, #a5b4fc 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .hero-section p {
        font-size: 20px;
        color: #9ca3af;
        max-width: 600px;
        margin: 0 auto 40px auto;
        line-height: 1.6;
      }
      .cta-buttons {
        display: flex;
        justify-content: center;
        gap: 16px;
      }
      .btn {
        display: inline-block;
        padding: 12px 28px;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.2s ease;
      }
      .btn-primary {
        background-color: #4f46e5;
        color: #ffffff;
      }
      .btn-primary:hover {
        background-color: #4338ca;
        transform: translateY(-2px);
      }
      .btn-secondary {
        background-color: rgba(255, 255, 255, 0.05);
        color: #ffffff;
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .btn-secondary:hover {
        background-color: rgba(255, 255, 255, 0.1);
        transform: translateY(-2px);
      }
      .features-section {
        padding: 100px 0;
        border-top: 1px solid rgba(255, 255, 255, 0.05);
      }
      .section-header {
        margin-bottom: 60px;
      }
      .section-header h2 {
        font-size: 36px;
        font-weight: 700;
        margin-bottom: 16px;
      }
      .section-header p {
        color: #9ca3af;
        font-size: 18px;
      }
      .features-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 32px;
        margin-top: 40px;
      }
      .feature-card {
        background-color: #111827;
        border: 1px solid rgba(255, 255, 255, 0.05);
        padding: 40px 32px;
        border-radius: 12px;
        text-align: left;
        transition: all 0.3s ease;
      }
      .feature-card:hover {
        border-color: rgba(99, 102, 241, 0.4);
        transform: translateY(-4px);
      }
      .feature-card .icon {
        font-size: 32px;
        margin-bottom: 24px;
      }
      .feature-card h3 {
        font-size: 20px;
        font-weight: 600;
        margin-bottom: 12px;
        color: #ffffff;
      }
      .feature-card p {
        color: #9ca3af;
        line-height: 1.5;
        font-size: 15px;
        margin: 0;
      }
      .cta-block {
        padding: 100px 0;
        background-color: #0f172a;
        border-top: 1px solid rgba(255, 255, 255, 0.05);
      }
      .cta-block h2 {
        font-size: 36px;
        font-weight: 700;
        margin-bottom: 16px;
      }
      .cta-block p {
        color: #9ca3af;
        font-size: 18px;
        margin-bottom: 32px;
      }
      @media (max-width: 768px) {
        .features-grid {
          grid-template-columns: 1fr;
        }
        .hero-section h1 {
          font-size: 40px;
        }
      }
    `
  },
  {
    id: 'minimal-portfolio',
    name: 'Minimalist Portfolio',
    description: 'A clean and elegant portfolio site for developers, designers, and creatives.',
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    html: `
      <header class="portfolio-header">
        <div class="nav-container">
          <div class="logo">CREATIVE.</div>
          <nav>
            <a href="#">Work</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
        </div>
      </header>

      <section class="intro-section">
        <div class="portfolio-container">
          <h1>Hello, I'm a Digital Creator based in SF.</h1>
          <p>I design premium interfaces and code responsive web experiences for forward-thinking brands.</p>
        </div>
      </section>

      <section class="gallery-section">
        <div class="portfolio-container">
          <div class="gallery-grid">
            <div class="project-card">
              <div class="img-placeholder" style="background-image: url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80')"></div>
              <h3>01 / E-Commerce Redesign</h3>
              <p>UX/UI & Web Development</p>
            </div>
            <div class="project-card">
              <div class="img-placeholder" style="background-image: url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80')"></div>
              <h3>02 / Fintech Dashboard</h3>
              <p>Product Design</p>
            </div>
          </div>
        </div>
      </section>

      <section class="contact-section">
        <div class="portfolio-container">
          <h2>Let's build something together.</h2>
          <p>Have an project in mind or just want to say hi?</p>
          <a href="mailto:hello@example.com" class="contact-link">hello@example.com →</a>
        </div>
      </section>
    `,
    css: `
      body {
        font-family: 'Outfit', sans-serif;
        color: #111827;
        background-color: #fafafa;
        margin: 0;
        padding: 0;
      }
      .portfolio-container {
        max-width: 1100px;
        margin: 0 auto;
        padding: 0 32px;
      }
      .portfolio-header {
        padding: 32px 0;
      }
      .nav-container {
        max-width: 1100px;
        margin: 0 auto;
        padding: 0 32px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .logo {
        font-weight: 800;
        font-size: 20px;
        letter-spacing: 2px;
      }
      nav a {
        margin-left: 32px;
        text-decoration: none;
        color: #4b5563;
        font-weight: 500;
        font-size: 15px;
        transition: color 0.2s ease;
      }
      nav a:hover {
        color: #111827;
      }
      .intro-section {
        padding: 100px 0 60px 0;
      }
      .intro-section h1 {
        font-size: 54px;
        font-weight: 600;
        line-height: 1.15;
        letter-spacing: -0.03em;
        margin-bottom: 24px;
        max-width: 800px;
      }
      .intro-section p {
        font-size: 22px;
        color: #6b7280;
        max-width: 650px;
        line-height: 1.6;
        margin: 0;
      }
      .gallery-section {
        padding: 60px 0 100px 0;
      }
      .gallery-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 48px;
      }
      .project-card {
        cursor: pointer;
      }
      .project-card:hover .img-placeholder {
        transform: scale(0.98);
      }
      .img-placeholder {
        height: 380px;
        background-color: #e5e7eb;
        border-radius: 4px;
        margin-bottom: 20px;
        background-size: cover;
        background-position: center;
        transition: transform 0.3s ease;
      }
      .project-card h3 {
        font-size: 18px;
        font-weight: 600;
        margin: 0 0 6px 0;
      }
      .project-card p {
        color: #6b7280;
        margin: 0;
        font-size: 14px;
      }
      .contact-section {
        padding: 100px 0;
        background-color: #111827;
        color: #ffffff;
        text-align: center;
      }
      .contact-section h2 {
        font-size: 40px;
        font-weight: 600;
        margin-bottom: 16px;
      }
      .contact-section p {
        color: #9ca3af;
        font-size: 18px;
        margin-bottom: 32px;
      }
      .contact-link {
        color: #ffffff;
        font-size: 24px;
        text-decoration: none;
        font-weight: 500;
        border-bottom: 2px solid #ffffff;
        padding-bottom: 4px;
        transition: opacity 0.2s ease;
      }
      .contact-link:hover {
        opacity: 0.8;
      }
      @media (max-width: 768px) {
        .gallery-grid {
          grid-template-columns: 1fr;
        }
        .intro-section h1 {
          font-size: 36px;
        }
      }
    `
  },
  {
    id: 'restaurant-cafe',
    name: 'Gourmet Bistro',
    description: 'A stylish landing page for high-end restaurants, cafes, and bistros.',
    thumbnail: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    html: `
      <section class="restaurant-hero">
        <div class="overlay"></div>
        <div class="bistro-container">
          <span class="sub-logo">EST. 2018</span>
          <h1>THE GOURMET BISTRO</h1>
          <p>Experiencing culinary perfection through fresh ingredients and passion.</p>
          <a href="#" class="bistro-btn">Reserve Table</a>
        </div>
      </section>

      <section class="menu-section">
        <div class="bistro-container">
          <h2 class="title">Bistro Favorites</h2>
          <div class="menu-grid">
            <div class="menu-item">
              <div class="item-header">
                <h3>Pan-Seared Salmon</h3>
                <span class="price">$28</span>
              </div>
              <p>Fresh wild salmon served with asparagus, cherry tomatoes, and a light lemon butter sauce.</p>
            </div>
            <div class="menu-item">
              <div class="item-header">
                <h3>Truffle Ribeye Steak</h3>
                <span class="price">$42</span>
              </div>
              <p>Prime ribeye steak glazed in white truffle butter, served with rosemary roasted baby potatoes.</p>
            </div>
            <div class="menu-item">
              <div class="item-header">
                <h3>Artisanal Burrata Salad</h3>
                <span class="price">$16</span>
              </div>
              <p>Creamy burrata cheese on a bed of fresh heirloom tomatoes, drizzled with aged balsamic glaze.</p>
            </div>
            <div class="menu-item">
              <div class="item-header">
                <h3>Chocolate Fondant</h3>
                <span class="price">$12</span>
              </div>
              <p>Decadent molten lava chocolate cake accompanied by a scoop of organic vanilla bean gelato.</p>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      body {
        font-family: 'Playfair Display', Georgia, serif;
        color: #d1d5db;
        background-color: #121212;
        margin: 0;
        padding: 0;
      }
      .bistro-container {
        max-width: 1000px;
        margin: 0 auto;
        padding: 0 24px;
        text-align: center;
      }
      .restaurant-hero {
        position: relative;
        padding: 160px 0;
        background-image: url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80');
        background-size: cover;
        background-position: center;
        color: #ffffff;
      }
      .overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.7);
        z-index: 1;
      }
      .restaurant-hero .bistro-container {
        position: relative;
        z-index: 2;
      }
      .sub-logo {
        font-family: 'Inter', sans-serif;
        font-size: 13px;
        letter-spacing: 4px;
        color: #c5a880;
        display: block;
        margin-bottom: 16px;
      }
      .restaurant-hero h1 {
        font-size: 50px;
        font-weight: 400;
        letter-spacing: 6px;
        margin: 0 0 20px 0;
      }
      .restaurant-hero p {
        font-size: 18px;
        font-style: italic;
        margin-bottom: 40px;
        color: #e5e7eb;
      }
      .bistro-btn {
        display: inline-block;
        padding: 14px 36px;
        border: 1px solid #c5a880;
        color: #c5a880;
        text-decoration: none;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        letter-spacing: 2px;
        text-transform: uppercase;
        transition: all 0.3s ease;
      }
      .bistro-btn:hover {
        background-color: #c5a880;
        color: #121212;
      }
      .menu-section {
        padding: 100px 0;
        background-color: #181818;
      }
      .menu-section .title {
        font-size: 36px;
        color: #ffffff;
        margin-bottom: 60px;
        letter-spacing: 2px;
      }
      .menu-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 48px;
        text-align: left;
      }
      .menu-item {
        border-bottom: 1px dashed rgba(255,255,255,0.1);
        padding-bottom: 24px;
      }
      .item-header {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-bottom: 10px;
      }
      .item-header h3 {
        font-size: 22px;
        font-weight: 400;
        margin: 0;
        color: #ffffff;
      }
      .item-header .price {
        font-size: 20px;
        color: #c5a880;
      }
      .menu-item p {
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        line-height: 1.6;
        color: #9ca3af;
        margin: 0;
      }
      @media (max-width: 768px) {
        .menu-grid {
          grid-template-columns: 1fr;
        }
      }
    `
  },
  {
    id: 'agency-showcase',
    name: 'Creative Studio Agency',
    description: 'A bold, grid-based agency template showcasing services and team portfolios.',
    thumbnail: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80',
    html: `
      <section class="agency-hero">
        <div class="container">
          <h1>We design digital solutions that matter.</h1>
          <p>We are a multidisciplinary creative studio partnering with forward-thinking brands globally.</p>
          <a href="#" class="cta-link">View Portfolio</a>
        </div>
      </section>

      <section class="services-section">
        <div class="container">
          <h2>Our Core Capabilities</h2>
          <div class="services-list">
            <div class="service-row">
              <h3>Brand Strategy</h3>
              <p>We define unique positions, brand systems, and guidelines that empower digital products to stand out.</p>
            </div>
            <div class="service-row">
              <h3>Creative Web Design</h3>
              <p>Our UX & UI design focuses on clarity, premium visuals, and intuitive user journeys for all devices.</p>
            </div>
            <div class="service-row">
              <h3>Custom Development</h3>
              <p>Engineered layouts using modern libraries and optimized backends ensuring peak stability.</p>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      body {
        font-family: 'Inter', sans-serif;
        color: #ffffff;
        background-color: #000000;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 1100px;
        margin: 0 auto;
        padding: 0 32px;
      }
      .agency-hero {
        padding: 150px 0 100px 0;
      }
      .agency-hero h1 {
        font-size: 64px;
        font-weight: 900;
        line-height: 1.1;
        letter-spacing: -0.04em;
        margin-bottom: 24px;
      }
      .agency-hero p {
        font-size: 22px;
        color: #888888;
        max-width: 600px;
        line-height: 1.6;
        margin-bottom: 40px;
      }
      .cta-link {
        font-size: 18px;
        color: #ffffff;
        text-decoration: none;
        border-bottom: 2px solid #ffffff;
        padding-bottom: 4px;
        font-weight: 600;
        transition: opacity 0.2s ease;
      }
      .cta-link:hover {
        opacity: 0.7;
      }
      .services-section {
        padding: 100px 0;
        border-top: 1px solid #222222;
      }
      .services-section h2 {
        font-size: 32px;
        font-weight: 700;
        margin-bottom: 60px;
      }
      .services-list {
        display: flex;
        flex-direction: column;
      }
      .service-row {
        display: flex;
        border-bottom: 1px solid #222222;
        padding: 40px 0;
        justify-content: space-between;
      }
      .service-row h3 {
        font-size: 24px;
        font-weight: 600;
        margin: 0;
        width: 35%;
      }
      .service-row p {
        font-size: 16px;
        color: #888888;
        margin: 0;
        width: 60%;
        line-height: 1.6;
      }
      @media (max-width: 768px) {
        .agency-hero h1 {
          font-size: 40px;
        }
        .service-row {
          flex-direction: column;
          gap: 16px;
        }
        .service-row h3, .service-row p {
          width: 100%;
        }
      }
    `
  },
  {
    id: 'creative-blog',
    name: 'Creative Blog & Magazine',
    description: 'A grid-based editorial template optimized for clean readability and aesthetics.',
    thumbnail: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    html: `
      <section class="blog-header">
        <div class="blog-container">
          <span class="blog-tag">OUR BLOG</span>
          <h1>Stories & Insights</h1>
          <p>Thoughts, ideas, and design updates from our creative team.</p>
        </div>
      </section>

      <section class="blog-grid-section">
        <div class="blog-container">
          <div class="blog-grid">
            <div class="blog-post">
              <div class="post-image" style="background-image: url('https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80')"></div>
              <span class="post-category">Design</span>
              <h3>The Art of Minimalist Web Design</h3>
              <p>Exploring how whitespace and grid structures create premium, accessible interfaces.</p>
            </div>
            <div class="blog-post">
              <div class="post-image" style="background-image: url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80')"></div>
              <span class="post-category">Engineering</span>
              <h3>Mastering Modern CSS Layouts</h3>
              <p>A complete deep dive into CSS Flexbox, CSS Grid, and responsive token architectures.</p>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      body {
        font-family: 'Merriweather', Georgia, serif;
        color: #2b2b2b;
        background-color: #ffffff;
        margin: 0;
        padding: 0;
      }
      .blog-container {
        max-width: 1100px;
        margin: 0 auto;
        padding: 0 24px;
      }
      .blog-header {
        padding: 100px 0 60px 0;
        border-bottom: 1px solid #eeeeee;
      }
      .blog-tag {
        font-family: 'Inter', sans-serif;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 2px;
        color: #3b82f6;
        display: block;
        margin-bottom: 12px;
      }
      .blog-header h1 {
        font-size: 48px;
        font-weight: 900;
        margin: 0 0 16px 0;
        color: #111111;
      }
      .blog-header p {
        font-size: 18px;
        color: #666666;
        margin: 0;
      }
      .blog-grid-section {
        padding: 80px 0;
      }
      .blog-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 48px;
      }
      .blog-post {
        cursor: pointer;
      }
      .post-image {
        height: 280px;
        background-color: #f3f4f6;
        border-radius: 8px;
        margin-bottom: 20px;
        background-size: cover;
        background-position: center;
      }
      .post-category {
        font-family: 'Inter', sans-serif;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        color: #3b82f6;
        letter-spacing: 1px;
        display: inline-block;
        margin-bottom: 10px;
      }
      .blog-post h3 {
        font-size: 24px;
        font-weight: 700;
        margin: 0 0 12px 0;
        color: #111111;
        line-height: 1.3;
      }
      .blog-post p {
        font-size: 15px;
        color: #555555;
        line-height: 1.6;
        margin: 0;
      }
      @media (max-width: 768px) {
        .blog-grid {
          grid-template-columns: 1fr;
        }
      }
    `
  },
  {
    id: 'fitness-gym',
    name: 'Vigor Fitness & Gym',
    description: 'High-contrast, high-energy layout designed for gyms, fitness clubs, and trainers.',
    thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    html: `
      <section class="gym-hero">
        <div class="gym-container">
          <span class="gym-badge">NO LIMITS</span>
          <h1>SHAPE YOUR ULTIMATE BODY</h1>
          <p>Unleash your true potential with professional trainers, custom diet plans, and premium facilities.</p>
          <a href="#" class="gym-btn">Get A Free Pass</a>
        </div>
      </section>

      <section class="gym-services">
        <div class="gym-container">
          <div class="gym-title-area">
            <h2>WHAT WE OFFER</h2>
            <p>Push your boundaries with our high-intensity training classes</p>
          </div>
          <div class="gym-grid">
            <div class="gym-card">
              <h3>Strength & Conditioning</h3>
              <p>Heavy lifting and custom barbell routines to build solid muscle mass and power.</p>
            </div>
            <div class="gym-card">
              <h3>High Intensity Cardio</h3>
              <p>Engineered HIIT sessions to burn maximum calories and boost cardiovascular health.</p>
            </div>
            <div class="gym-card">
              <h3>Nutritional Coaching</h3>
              <p>One-on-one nutrition planning to fuel your intense workouts and recovery cycles.</p>
            </div>
          </div>
        </div>
      </section>
    `,
    css: `
      body {
        font-family: 'Montserrat', sans-serif;
        color: #ffffff;
        background-color: #0a0a0a;
        margin: 0;
        padding: 0;
      }
      .gym-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
        text-align: center;
      }
      .gym-hero {
        padding: 160px 0;
        background-image: linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80');
        background-size: cover;
        background-position: center;
      }
      .gym-badge {
        font-size: 14px;
        color: #adff2f;
        border: 1px solid #adff2f;
        padding: 4px 12px;
        font-weight: 700;
        letter-spacing: 3px;
        display: inline-block;
        margin-bottom: 24px;
      }
      .gym-hero h1 {
        font-size: 56px;
        font-weight: 900;
        letter-spacing: -1px;
        margin: 0 0 20px 0;
      }
      .gym-hero p {
        font-size: 18px;
        color: #bbbbbb;
        max-width: 650px;
        margin: 0 auto 40px auto;
        line-height: 1.6;
      }
      .gym-btn {
        display: inline-block;
        padding: 16px 36px;
        background-color: #adff2f;
        color: #000000;
        text-decoration: none;
        font-weight: 800;
        font-size: 15px;
        letter-spacing: 1px;
        border-radius: 4px;
        transition: transform 0.2s ease, background-color 0.2s ease;
      }
      .gym-btn:hover {
        transform: scale(1.05);
        background-color: #92e020;
      }
      .gym-services {
        padding: 100px 0;
        background-color: #111111;
      }
      .gym-title-area {
        margin-bottom: 60px;
      }
      .gym-title-area h2 {
        font-size: 36px;
        font-weight: 900;
        margin: 0 0 10px 0;
        color: #ffffff;
      }
      .gym-title-area p {
        color: #adff2f;
        font-size: 16px;
        margin: 0;
      }
      .gym-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 32px;
      }
      .gym-card {
        background-color: #1a1a1a;
        border-top: 4px solid #adff2f;
        padding: 40px 24px;
        text-align: left;
        border-radius: 4px;
      }
      .gym-card h3 {
        font-size: 20px;
        font-weight: 700;
        margin: 0 0 16px 0;
      }
      .gym-card p {
        color: #cccccc;
        font-size: 14px;
        line-height: 1.6;
        margin: 0;
      }
      @media (max-width: 768px) {
        .gym-grid {
          grid-template-columns: 1fr;
        }
        .gym-hero h1 {
          font-size: 38px;
        }
      }
    `
  }
];
