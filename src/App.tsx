
import React from 'react'
import { FaCheckCircle, FaWhatsapp, FaShieldAlt, FaCertificate } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';
import advisorImg from './assets/advisor.jpg'

const WHATSAPP_NUMBER = '+26657229178'
const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^\d]/g,'')}`

const ListItem: React.FC<{text: React.ReactNode}> = ({ text }) => (
  <div className="list-item">
    <FaCheckCircle aria-hidden />
    <div>{text}</div>
  </div>
)

export default function App() {
  return (
    <>
      <header>
        <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
          <div className="brand">
            <div className="logo">A</div>
            <div>ADVISOR THUSO HLANAMI</div>
          </div>
          <a className="btn btn-outline" href={whatsappHref} target="_blank" rel="noreferrer">
            Chat on WhatsApp
          </a>
        </div>
      </header>

      <main className="container">
        <div className="hero">
          <div>
            <span className="badge">Student Advisory</span>
            <h1>
              I help you study at university <br/> from home.
            </h1>
            <div className="subtitle">Services tailored to your goals</div>

            <div className="durations">
              <div>Diploma <strong>3 years</strong></div>
              <div>Bachelor&apos;s degree <strong>4 years</strong></div>
              <div>Masters degree <strong>2 years</strong></div>
            </div>

            <div className="cta">
              <a className="btn btn-primary" href={whatsappHref} target="_blank" rel="noreferrer">
                APPLY NOW
              </a>
              <a className="btn btn-outline" href="#requirements">View Requirements</a>
            </div>
          </div>

          <div className="photo panel">
            <img src="/src/assets/advisor.jpg" alt="Advisor Thuso Hlanami" />
            <div className="ribbon">“Thuto e bula mamati a mesebetsi e metle le katleho.”</div>
          </div>
        </div>

        <section>
          <div className="panel">
            <h2>SERVICES</h2>
            <div className="list">
              <ListItem text={<span>Programme choice guidance.</span>} />
              <ListItem text={<span>Apply for online university.</span>} />
              <ListItem text={<span>Apply for a <strong style={{color:'#b91c1c'}}>100% scholarship</strong>.</span>} />
              <ListItem text={<span>Get guidance on how to learn online.</span>} />
            </div>
          </div>

          <div id="requirements" className="panel">
            <h2>REQUIREMENTS</h2>
            <div className="list">
              <ListItem text={<span>LGCSE / COSC / Bachelor degree.</span>} />
              <ListItem text={<span>Identity document (ID).</span>} />
              <ListItem text={<span>Application fee <strong style={{color:'#b91c1c'}}>R2000 only</strong>.</span>} />
              <ListItem text={<span>Laptop &amp; Internet connection.</span>} />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <div className="loc">
            <FaLocationDot aria-hidden />
            <span>LERIBE, HLEOHENG COUNCIL</span>
          </div>
          <div className="badges">
            <span className="badge-pill"><FaShieldAlt style={{marginRight:6}}/>Trusted</span>
            <span className="badge-pill"><FaCertificate style={{marginRight:6}}/>Verified</span>
            <a className="btn btn-primary" href={whatsappHref} target="_blank" rel="noreferrer">
              <FaWhatsapp style={{marginRight:6}}/> {WHATSAPP_NUMBER}
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
