const whatsappUrl =
  "https://wa.me/5521998909952?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20agendar%20minha%20aula%20gratuita.";

const services = [
  { number: '01', title: 'Pilates', text: 'Força, mobilidade, postura e consciência corporal com acompanhamento próximo.' },
  { number: '02', title: 'Funcional', text: 'Movimentos completos para desenvolver condicionamento, equilíbrio e autonomia.' },
  { number: '03', title: 'Fisioterapia', text: 'Avaliação e cuidado individualizado para recuperar movimentos e reduzir desconfortos.' },
  { number: '04', title: 'Quiropraxia', text: 'Cuidado direcionado à mobilidade articular e ao funcionamento do corpo.' },
  { number: '05', title: 'RPG', text: 'Reeducação postural global para organizar o corpo e melhorar padrões de movimento.' },
  { number: '06', title: 'Acupuntura', text: 'Abordagem complementar para promover equilíbrio, conforto e bem-estar.' },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="inicio">
        <header className="site-header shell">
          <a className="brand" href="#inicio" aria-label="Studio R+ — início">
            <img src="/studio-r-logo.png" alt="Studio R+" />
          </a>
          <nav aria-label="Navegação principal">
            <a href="#inicio">Início</a>
            <a href="#modalidades">Modalidades</a>
            <a href="#studio">O Studio</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="header-actions">
            <span className="location">● Piratininga · Niterói</span>
            <a className="button button-small" href={whatsappUrl} target="_blank" rel="noreferrer">
              <span aria-hidden="true">◉</span> Agende sua aula gratuita
            </a>
          </div>
        </header>

        <div className="hero-grid shell">
          <div className="hero-copy">
            <p className="eyebrow">Movimento <i /> Saúde <i /> Qualidade de vida</p>
            <h1>Seu corpo em equilíbrio. Sua vida em movimento.</h1>
            <p className="hero-lead">
              Cuidado integrado para você se mover melhor, aliviar dores e viver com mais qualidade.
            </p>
            <div className="hero-buttons">
              <a className="button" href={whatsappUrl} target="_blank" rel="noreferrer">
                <span aria-hidden="true">◉</span> Agende sua aula gratuita
              </a>
              <a className="text-link" href="#modalidades">Conheça nossas modalidades</a>
            </div>
            <p className="personal-care">
              <span aria-hidden="true">♡</span> Atendimento próximo e personalizado em Piratininga.
            </p>
          </div>
          <div className="hero-photo" role="img" aria-label="Instrutora orientando aluna em exercício de Pilates no reformer" />
        </div>

        <div className="services-strip" aria-label="Modalidades oferecidas">
          {['Funcional', 'Pilates', 'Fisioterapia', 'Quiropraxia', 'RPG', 'Acupuntura'].map((service) => (
            <a href="#modalidades" key={service}>{service}</a>
          ))}
        </div>
      </section>

      <section className="intro-section section" id="studio">
        <div className="shell intro-grid">
          <div>
            <p className="section-kicker">Studio R+ Piratininga</p>
            <h2>Mais do que exercício.<br />Um cuidado que acompanha você.</h2>
          </div>
          <div className="intro-content">
            <p>
              Movimento, prevenção e reabilitação no mesmo espaço. No Studio R+, cada atendimento parte das necessidades do seu corpo e dos objetivos da sua rotina.
            </p>
            <div className="trust-points">
              <div><strong>Atendimento próximo</strong><span>Orientação atenta em cada movimento.</span></div>
              <div><strong>Cuidado integrado</strong><span>Diferentes especialidades em um só lugar.</span></div>
              <div><strong>Evolução com propósito</strong><span>Prática adaptada ao seu momento.</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="modalities section" id="modalidades">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Modalidades</p>
              <h2>Um studio. Diferentes caminhos para o seu bem-estar.</h2>
            </div>
            <p>Escolha sua modalidade ou converse com a equipe para encontrar o melhor ponto de partida.</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Saber mais sobre ${service.title}`}>Saiba mais <b aria-hidden="true">↗</b></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="experience section">
        <div className="shell experience-grid">
          <div className="experience-image" role="img" aria-label="Acompanhamento profissional durante uma prática de Pilates" />
          <div className="experience-copy">
            <p className="section-kicker">Sua experiência</p>
            <h2>Começar pode ser mais simples do que você imagina.</h2>
            <ol>
              <li><span>01</span><div><strong>Fale com a equipe</strong><p>Conte o que você busca e escolha o melhor horário.</p></div></li>
              <li><span>02</span><div><strong>Venha para sua aula gratuita</strong><p>Conheça o espaço, a metodologia e o atendimento.</p></div></li>
              <li><span>03</span><div><strong>Construa sua rotina</strong><p>Siga um caminho compatível com seus objetivos e seu momento.</p></div></li>
            </ol>
            <a className="button" href={whatsappUrl} target="_blank" rel="noreferrer">Quero agendar minha aula</a>
          </div>
        </div>
      </section>

      <section className="local-section section" id="contato">
        <div className="shell local-card">
          <div>
            <p className="section-kicker light">Studio R+ · Região Oceânica</p>
            <h2>Seu momento de cuidar do corpo pode começar hoje.</h2>
            <p className="local-address">Rua Ari Gomes da Silva, 02 · Sala 208<br />Piratininga, Niterói — RJ</p>
          </div>
          <div className="local-actions">
            <a className="button button-coral" href={whatsappUrl} target="_blank" rel="noreferrer">Agende sua aula gratuita</a>
            <a href="https://www.google.com/maps/search/?api=1&query=Studio%20R%2B%20Unidade%20Piratininga" target="_blank" rel="noreferrer">Abrir no Google Maps ↗</a>
            <a href="https://www.instagram.com/_rpilates/" target="_blank" rel="noreferrer">Instagram @_rpilates ↗</a>
          </div>
        </div>
      </section>

      <footer>
        <div className="shell footer-grid">
          <img src="/studio-r-logo.png" alt="Studio R+" />
          <p>Pilates · Funcional · Fisioterapia · Quiropraxia · RPG · Acupuntura</p>
          <div><a href="tel:+5521998909952">(21) 99890-9952</a><span>© 2026 Studio R+</span></div>
        </div>
      </footer>

      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Conversar com o Studio R+ pelo WhatsApp">
        <span aria-hidden="true">◉</span><strong>WhatsApp</strong><span>(21) 99890-9952</span>
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'HealthAndBeautyBusiness',
          name: 'Studio R+ Unidade Piratininga',
          telephone: '+55 21 99890-9952',
          address: { '@type': 'PostalAddress', streetAddress: 'Rua Ari Gomes da Silva, 02, Sala 208', addressLocality: 'Niterói', addressRegion: 'RJ', postalCode: '24350-020', addressCountry: 'BR' },
          areaServed: ['Piratininga', 'Região Oceânica de Niterói'],
          sameAs: ['https://www.instagram.com/_rpilates/'],
        }) }}
      />
    </main>
  );
}
