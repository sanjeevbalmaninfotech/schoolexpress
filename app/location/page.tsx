import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LegacyScope from "@/components/legacy/LegacyScope";
import CtaBand from "@/components/CtaBand";
import FaqSection from "@/components/FaqSection";



export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
      // dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LegacyScope>
        <header className="phero">
          <div className="container">
            <div className="wrap">
              <div>
                <div className="breadcrumb" role="navigation" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/contact#areas">Location</Link>

                </div>
                <span className="label-chip">
                  <Image
                    src="/location/icons/schooltoplocatiuo.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="icon"
                  />
                  School transport in [Town]
                </span>
                <h1>School Transport Services in [Town]</h1>
                <p className="text-lead">
                  [2-3 original sentences: the schools, trusts and colleges you
                  take pupils to in [Town], the council you work with there, and
                  why families choose you.]
                </p>
                <div className="button-group">
                  <Link
                    className="btn btn-primary"
                    href="/contact?service=school-college-transport#quote"
                  >
                    Request a quote
                  </Link>
                  <a className="btn btn-outline" href="tel:01491414040">

                    Call 01491 414040
                  </a>
                </div>
              </div>
              <div className="keyfacts" style={{ alignSelf: "center" }}>
                <div>
                  <Image
                    src="/location/icons/Localfact.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="icon"
                  />
                  <span>
                    <b>[Local fact 1]</b>Monday to Friday, 7am to 5pm
                  </span>
                </div>
                <div>
                  <Image
                    src="/location/icons/Localfact2.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="icon"
                  />
                  <span>
                    <b>[Local fact 2]</b>
                    <Link href="/careers" className="careers-link">
                      Apply on our careers page
                    </Link>
                  </span>
                </div>

              </div>
            </div>
          </div>
          <div className="tiles" aria-hidden="true">
            <i style={{ background: "var(--sky)" }}></i>
            <i style={{ background: "var(--pink)" }}></i>
            <i style={{ background: "var(--green)" }}></i>
            <i style={{ background: "var(--slate)" }}></i>
            <i style={{ background: "var(--cyan)" }}></i>
            <i style={{ background: "var(--lteal)" }}></i>
          </div>
        </header>
        <section className="section-spacing">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Schools and colleges we serve in [Town]</h2>
                <p>[One original sentence introducing the local schools.]</p>
              </div>
            </div>
            <div className="content-grid-3">
              <div className="content-card">
                <Image
                  src="/location/icons/Safetywithoutshortcuts.svg"
                  alt=""
                  width={40}
                  height={40}
                  style={{ width: 40, height: 40, minWidth: 40, minHeight: 40, display: "block", flexShrink: 0, marginBottom: 16 }}
                />
                <h3>Safety, without shortcuts</h3>
                <p>Enhanced DBS checks, SEND and safeguarding training, and vehicles that are MOT compliant, regularly serviced and kept clean. Safety is never where we save time.</p>
              </div>

              <div className="content-card">
                <Image
                  src="/location/icons/Careinthesmallthings.svg"
                  alt=""
                  width={40}
                  height={40}
                  style={{ width: 40, height: 40, minWidth: 40, minHeight: 40, display: "block", flexShrink: 0, marginBottom: 16 }}
                />
                <h3>Care in the small things</h3>
                <p>A warm hello, a patient driver and a calm, comfortable journey. For many passengers, that's what makes the day start well.</p>
              </div>

              <div className="content-card">
                <Image
                  src="/location/icons/Reliablealwaystouch.svg"
                  alt=""
                  width={40}
                  height={40}
                  style={{ width: 40, height: 40, minWidth: 40, minHeight: 40, display: "block", flexShrink: 0, marginBottom: 16 }}
                />
                <h3>Reliable, and always in touch</h3>
                <p>We plan every route with care, and if traffic or anything else affects a journey, we'll let you know straight away. You'll never be left wondering.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="section-spacing section-band">
          <div className="container content-split">
            <div>
              <h2>Getting around [Town]</h2>
              <p style={{ color: "var(--ink2)", marginTop: "16px" }}>
                For many children, the ride to school sets the tone for the whole day. That's why we focus on the small things.
              </p>
              <ul className="checklist">
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>
                  <span>
                    <strong>One familiar driver,</strong> assigned to each regular route
                  </span>
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>
                  <span>
                    <strong>Routes planned around bell times,</strong>, with families and schools kept informed if anything changes
                  </span>
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>
                  <span>
                    <strong>Passenger assistants on hand</strong>,  for children who need extra support
                  </span>
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>
                  <span>
                    <strong>Vetted drivers,</strong> with enhanced DBS checks and safeguarding training
                  </span>
                </li>
                <li>
                  <svg className="icon">
                    <use href="#i-check" />
                  </svg>
                  <span>
                    <strong>Safe handover,</strong> from the moment pupils step in until they're at the school gate or home
                  </span>
                </li>

              </ul>
              <div className="button-group">
                <Link
                  className="btn btn-primary"
                  href="/contact?service=school-college-transport#quote"
                >
                  Request a quote
                </Link>
                <a className="btn btn-outline" href="tel:01491414040">
                  Call 01491 414040
                </a>
              </div>
            </div>
            <figure className="figsm">
              <Image //"C:\repos\SchoolExpress_Client_Website\public\location\images\Gettingaround.jpg"
                src="/location/images/Gettingaround.jpg"
                alt="Pupils with backpacks walking towards their school transport"
                loading="lazy"
                width={370}
                height={240}
              />
              <figcaption>
                <Image
                  src="/location/icons/Timedday.svg"
                  alt=""
                  width={20}
                  height={20}
                  style={{
                    width: 20,
                    height: 20,
                    minWidth: 20,
                    minHeight: 20,
                    display: "block",
                    flexShrink: 0,
                  }}
                />
                Timed to fit the school day
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="section-spacing">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>[How it works in [Town]]</h2>
                <p>[One original sentence.]</p>
              </div>
            </div>
            <ol className="step-list">
              <li>
                <b>Tell us about the passenger</b>
                <span>Routines, communication, mobility, medical needs and anything that helps them feel settled.</span>
              </li>
              <li>
                <b>Agree a travel plan</b>
                <span>We write down pick-up, drop-off and support details and agree them with you.</span>
              </li>
              <li>
                <b>Match the team</b>
                <span>We choose the vehicle, driver and passenger assistant best suited to the passenger.</span>
              </li>
              <li>
                <b>Keep it consistent</b>
                <span>The same faces each day, with any new team member introduced to the family in advance.</span>
              </li>
            </ol>
          </div>
        </section>
        <FaqSection
          heading="School transport in [Town]: your questions"
          description="Getting in touch should be easy. These answers explain what to send us, when we reply and how quickly transport can begin."
          items={[
            {
              question: "What should I include in my enquiry?",
              answer: "The school or destination, the pick-up postcode, the days and times you need, and the number of passengers. If anyone has access, medical or behaviour needs, a short note helps us suggest the right vehicle and staff.",
            }, {
              question: "How can I reach you outside office hours?",
              answer: "Email us at any time and we'll reply when the office opens at 7am. Families on an active route are given a direct number for the morning and afternoon runs.",
            }, {
              question: "How soon can transport start after I accept a quote?",
              answer: "For a straightforward school run, often within a week. Routes that need a passenger assistant or a wheelchair-accessible vehicle can take a little longer while we arrange the right team.",
            },
            {
              question: "Do you charge for a quote?",
              answer: "No. Quotes are free and there's no obligation to book. We'll also explain exactly what the price includes, such as a passenger assistant or waiting time.",
            },

          ]}
        />
        <section className="section-spacing section-band">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Our services in [Town]</h2>
              </div>
              <Link className="link-arrow" href="/services">
                All services{" "}
                <svg className="icon">
                  <use href="#i-arrow" />
                </svg>
              </Link>
            </div>
            <div className="svc5">
              <Link
                className="sv"
                href="/send-transport"
                style={{ "--c": "var(--pink)" } as React.CSSProperties}
              >
                <Image
                  src="/images/boy-in-wheelchair-with-basketball.jpg"
                  alt="Boy in a wheelchair holding a basketball and smiling"
                  width={370}
                  height={240}
                  loading="lazy"
                />
                <div>
                  <b>SEND and additional needs</b>
                  <span>[One original line about this service in [Town]]</span>
                  <em>
                    Find out more{" "}
                    <svg className="icon">
                      <use href="#i-arrow" />
                    </svg>
                  </em>
                </div>
              </Link>
              <Link
                className="sv"
                href="/wheelchair-accessible-transport"
                style={{ "--c": "var(--green)" } as React.CSSProperties}
              >
                <Image
                  src="/images/wheelchair-user-boarding-van-ramp.jpg"
                  alt="Wheelchair user boarding a van by its ramp"
                  width={370}
                  height={240}
                  loading="lazy"
                />
                <div>
                  <b>Wheelchair accessible</b>
                  <span>[One original line about this service in [Town]]</span>
                  <em>
                    Find out more{" "}
                    <svg className="icon">
                      <use href="#i-arrow" />
                    </svg>
                  </em>
                </div>
              </Link>
              <Link
                className="sv"
                href="/adult-social-care-transport"
                style={{ "--c": "var(--slate)" } as React.CSSProperties}
              >
                <Image
                  src="/images/carers-with-older-woman-in-wheelchair.jpg"
                  alt="Two carers smiling with an older woman in a wheelchair"
                  width={370}
                  height={240}
                  loading="lazy"
                />
                <div>
                  <b>Adults and social care</b>
                  <span>[One original line about this service in [Town]]</span>
                  <em>
                    Find out more{" "}
                    <svg className="icon">
                      <use href="#i-arrow" />
                    </svg>
                  </em>
                </div>
              </Link>
              <Link
                className="sv"
                href="/group-travel"
                style={{ "--c": "var(--cyan)" } as React.CSSProperties}
              >
                <Image
                  src="/images/teenagers-on-group-day-out.jpg"
                  alt="Group of smiling teenagers on a day out"
                  width={370}
                  height={240}
                  loading="lazy"
                />
                <div>
                  <b>Group travel and events</b>
                  <span>[One original line about this service in [Town]]</span>
                  <em>
                    Find out more{" "}
                    <svg className="icon">
                      <use href="#i-arrow" />
                    </svg>
                  </em>
                </div>
              </Link>

            </div>
          </div>
        </section>
        <CtaBand
          heading="Ready to get started?"
          body="Tell us about your journey and we'll get back to you with a clear, honest quote."
        />
      </LegacyScope>
    </>
  );
}
