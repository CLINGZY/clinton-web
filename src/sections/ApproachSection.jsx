import './ApproachSection.css'

function ApproachSection() {
  return (
    <section className="approach-section" id="approach">
      <div className="approach-top">
        <h2>Clear from<br />first conversation<br />to launch.</h2>

        <p>
          A good website starts with understanding the business. You don't
          need a technical plan before getting in touch — just an idea of
          what you want your website to do.
        </p>
      </div>

      <div className="approach-steps">
        <article className="approach-step">
          <strong>Talk through the project</strong>
          <small>I'll learn about your business, what you need the website to include, and the content you have.</small>
        </article>

        <article className="approach-step">
          <strong>Agree on the direction</strong>
          <small>I'll confirm the structure, visual direction, scope and price before development begins.</small>
        </article>

        <article className="approach-step">
          <strong>Build and refine</strong>
          <small>I'll develop the website, make the agreed refinements and prepare it for launch.</small>
        </article>
      </div>

      <a className="approach-contact" href="#contact">
        Have a project in mind? Get in touch.
      </a>
    </section>
  )
}

export default ApproachSection