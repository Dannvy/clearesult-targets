import { useState } from "react";
 
const companies = [
  {
    name: "Ecosave",
    location: "Philadelphia, PA",
    revenue: "$201M",
    description:
      "Full-service ESCO delivering turnkey net-zero energy solutions for commercial and institutional buildings. Services include energy retrofits, BAS, renewable generation (solar, geothermal), and proprietary monitoring software (EcosaveWatch). No-upfront-capital Energy Service Agreement. 3,500+ project sites across the US.",
    fit:
      "Directly aligned with CLEAResult's commercial and C&I energy efficiency programs. Ecosave's BAS expertise, funded project model, and multi-sector reach (healthcare, education, real estate) mirror CLEAResult's trade ally and program delivery needs. A strong candidate for co-delivery on utility programs or as a referral partner.",
    website: "https://ecosaveinc.com",
    contacts: [
      { name: "Kevin Madden", title: "President & CEO", email: "kmadden@ecosaveinc.com" },
      { name: "Marcelo Rouco", title: "Founder & Non-Exec Board Member", email: "N/A" },
    ],
  },
  {
    name: "Efficiency Manitoba",
    location: "Winnipeg, MB, Canada",
    revenue: "$176M",
    description:
      "Crown corporation and Manitoba's mandated energy efficiency organization. Delivers financial incentives, rebate programs, and technical advice to homeowners, businesses, and community organizations. Legislatively required to reduce provincial electricity consumption by 1.5% and natural gas by 0.75% annually.",
    fit:
      "A government-backed program administrator that mirrors CLEAResult's core utility program management work. If CLEAResult is expanding into Canadian markets or seeking benchmark partnerships with publicly mandated DSM bodies, Efficiency Manitoba offers a direct analog and potential collaboration model.",
    website: "https://efficiencymb.ca",
    contacts: [
      { name: "Colleen Kuruluk", title: "Chief Executive Officer", email: "colleen.kuruluk@efficiencymb.ca" },
    ],
  },
  {
    name: "Pacific Energy Concepts (PEC)",
    location: "Vancouver, WA",
    revenue: "$169M",
    description:
      "North American energy optimization company specializing in commercial and industrial LED lighting retrofits, smart motor systems, EV charging, and energy monitoring. End-to-end project delivery from audit and 3D design to installation and incentives management. 8,000+ projects in all 50 states. Repeat Inc. 5000 honoree.",
    fit:
      "Strong overlap with CLEAResult's C&I prescriptive and midstream lighting programs. PEC's contractor network, rebate management expertise, and national project footprint make it a natural trade ally for CLEAResult utility programs targeting commercial and industrial customers.",
    website: "https://www.pecnw.com",
    contacts: [
      { name: "Keith Scott", title: "Founder & CEO", email: "keith@pecnw.com" },
      { name: "Jay Davis", title: "President", email: "jay.davis@pecnw.com" },
    ],
  },
  {
    name: "Optimum Energy",
    location: "Seattle, WA",
    revenue: "$80M",
    description:
      "Software-driven HVAC optimization company with patented cloud-based analytics that cut chiller and cooling system energy use by up to 50%. Serves commercial and institutional customers across four continents. Offerings include real-time commissioning, asset management, and fault detection.",
    fit:
      "Complements CLEAResult's Strategic Energy Management and custom C&I program offerings. Optimum's software-based HVAC savings documentation and M&V capabilities are directly usable in utility-sponsored SEM programs. A potential technology partner or trade ally for complex custom projects.",
    website: "https://optimumenergyco.com",
    contacts: [
      { name: "Lisa Roy", title: "CEO & President", email: "lisa.roy@optimumenergyco.com" },
      { name: "Sarah Greenewald", title: "Chief Financial Officer", email: "N/A" },
    ],
  },
  {
    name: "CMC Energy Services",
    location: "Fort Washington, PA",
    revenue: "$73M",
    description:
      "Women-owned full-service energy efficiency firm with nearly 50 years of experience. Manages utility and state energy efficiency and electrification programs end-to-end — outreach, field services, call center, QA/QC, engineering, and audits. Serves utilities, government agencies, and residential and multifamily customers across 10 states.",
    fit:
      "One of the closest structural analogs to CLEAResult in the market. CMC's program management model for utility clients, community engagement focus, and residential/multifamily expertise align tightly with CLEAResult's own program delivery capabilities. Worth monitoring as both a competitor and potential acquisition or partnership target.",
    website: "https://cmcenergy.com",
    contacts: [
      { name: "Lisa Stotts", title: "President & CEO", email: "lstotts@cmcenergy.com" },
      { name: "Blaine W. Fox", title: "VP, Business Development", email: "bfox@cmcenergy.com" },
    ],
  },
  {
    name: "Next Level EMS",
    location: "Long Beach, CA",
    revenue: "$68M",
    description:
      "Minority-owned (SBE/MBE) BAS and controls contractor serving commercial and institutional facilities. Specializes in BAS design, programming, integration, installation, and ongoing support via Tridium, Siemens, and Honeywell platforms. Strong footprint in California education and healthcare campuses.",
    fit:
      "Fits CLEAResult's contractor/trade ally network for BAS-heavy C&I programs. Their SBE/MBE certification and California base support CLEAResult's supplier diversity commitments. Relevant for utility programs requiring certified local contractors in underserved or specialized market segments.",
    website: "https://nextlevelems.com",
    contacts: [
      { name: "Jacob Burrola", title: "President", email: "jb@nextlevelems.com" },
      { name: "Eric Kim", title: "Principal", email: "ekim@nextlevelems.com" },
    ],
  },
  {
    name: "South Shore Energy",
    location: "Chicago, IL",
    revenue: "$60M",
    description:
      "Energy procurement broker and risk management advisory with 80+ years of combined trading experience. Provides customized gas and electricity procurement strategies for commercial and institutional customers, community solar programs, and demand response. Founded by a former Chicago Mercantile Exchange floor trader.",
    fit:
      "Less direct overlap with CLEAResult's core program delivery, but relevant for CLEAResult's energy transition and sustainability consulting practice. South Shore's procurement expertise and community solar programs could complement CLEAResult in markets where energy cost management is a gateway to broader efficiency engagement.",
    website: "https://www.southshoreenergy.com",
    contacts: [
      { name: "Glenn Miller", title: "Founder, CEO & President", email: "glenn@shoretrading.com" },
    ],
  },
  {
    name: "Paradigm Energy Services",
    location: "Somerville, MA",
    revenue: "$58M",
    description:
      "Massachusetts-based ESCO delivering turnkey energy efficiency upgrades for single-family and multifamily residential buildings. Licensed in-house as an electrical contractor, sheet metal contractor, and plumber/gas fitter. Key Mass Save program partner. Services span audits, insulation, air sealing, lighting, heating, and electrification. 100,000+ MA households served.",
    fit:
      "Directly aligned with CLEAResult's residential and LMI program portfolios. Paradigm's in-house trade capabilities and Mass Save program relationships make them a strong trade ally for CLEAResult's New England utility clients. Their multifamily focus is particularly relevant to CLEAResult's growing multifamily program investments.",
    website: "https://paradigm-esco.com",
    contacts: [
      { name: "Michael Hogan", title: "Founder & CEO", email: "mike@paradigm-esco.com" },
    ],
  },
  {
    name: "Harris Integrated Solutions",
    location: "West Columbia, SC",
    revenue: "$41M",
    description:
      "Authorized Automated Logic dealer providing BAS installation, integration, and service for commercial and institutional facilities in South Carolina and Western North Carolina. Serves K-12, higher education, healthcare, government, and hospitality. Founded in 1965; 7 offices across the Carolinas.",
    fit:
      "Regional BAS specialist that fits CLEAResult's contractor network for commercial program delivery in the Southeast. Harris's deep institutional client base (schools, hospitals, government) overlaps with CLEAResult's government and C&I program segments. A practical trade ally for utility programs requiring ongoing monitoring and commissioning services.",
    website: "https://www.harrisintegration.com",
    contacts: [
      { name: "Michael A. Harris", title: "President", email: "mikeharris@harrisisi.com" },
      { name: "Shirley Harris", title: "Executive", email: "shirl eyharris@harrisisi.com" },
    ],
  },
  {
    name: "ES2 — Engineered Systems & Energy Solutions",
    location: "Oklahoma City, OK",
    revenue: "$33M",
    description:
      "Engineering firm specializing in BAS, HVAC systems, Test & Balance (TAB), commissioning, and energy management for commercial and institutional buildings. Operates across 11 states with offices in Oklahoma City, Tulsa, and Bentonville, AR. Full lifecycle services from design through ongoing operations.",
    fit:
      "Strong fit for CLEAResult's C&I and custom program contractor network in the South-Central US. ES2's multi-state reach and commissioning credentials support CLEAResult program QA/QC and M&V requirements in a region where CLEAResult's utility partnerships may need local BAS and commissioning expertise.",
    website: "https://www.es2built.com",
    contacts: [
      { name: "Bill Kinser", title: "Principal Owner", email: "bkinser@es2ok.com" },
    ],
  },
];
 
export default function TargetTable() {
  const [expanded, setExpanded] = useState(null);
  const [search, setSearch] = useState("");
 
  const filtered = companies.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.location.toLowerCase().includes(search.toLowerCase())
  );
 
  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#f9f7f4", minHeight: "100vh", padding: "2rem 1.5rem" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Source+Sans+3:wght@400;500;600&display=swap');
 
        * { box-sizing: border-box; }
 
        .wrap { max-width: 1180px; margin: 0 auto; }
 
        h1 {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          color: #1a1a1a;
          margin: 0 0 0.3rem;
          letter-spacing: -0.5px;
        }
        .subtitle {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.9rem;
          color: #777;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        .search-bar {
          width: 100%;
          max-width: 340px;
          padding: 0.5rem 0.85rem;
          border: 1px solid #d4cfc9;
          border-radius: 4px;
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.9rem;
          background: #fff;
          color: #333;
          margin-bottom: 1.5rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .search-bar:focus { border-color: #2d6a4f; }
 
        table {
          width: 100%;
          border-collapse: collapse;
          background: #fff;
          border-radius: 6px;
          overflow: hidden;
          box-shadow: 0 1px 4px rgba(0,0,0,0.07);
        }
        thead tr { background: #1a1a1a; color: #f0ece4; }
        thead th {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          padding: 0.85rem 0.85rem;
          text-align: left;
          white-space: nowrap;
        }
        tbody tr {
          border-bottom: 1px solid #ede9e4;
          cursor: pointer;
          transition: background 0.15s;
        }
        tbody tr:last-child { border-bottom: none; }
        tbody tr:hover { background: #f5f2ee; }
        tbody tr.active { background: #eef4f0; border-left: 3px solid #2d6a4f; }
 
        td {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.875rem;
          color: #333;
          padding: 0.8rem 0.85rem;
          vertical-align: middle;
        }
 
        .company-name {
          font-family: 'Playfair Display', serif;
          font-size: 0.92rem;
          font-weight: 600;
          color: #1a1a1a;
          word-break: break-word;
          hyphens: auto;
        }
        .location-text {
          font-size: 0.8rem;
          color: #666;
          white-space: nowrap;
        }
        .revenue {
          font-weight: 600;
          color: #2d6a4f;
          font-size: 0.88rem;
          white-space: nowrap;
        }
        .expand-icon {
          font-size: 1.1rem;
          color: #999;
          transition: transform 0.2s;
          display: inline-block;
        }
        tr.active .expand-icon { transform: rotate(180deg); color: #2d6a4f; }
 
        .rationale-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.78rem;
          color: #2d6a4f;
          background: transparent;
          border: 1px solid #2d6a4f;
          border-radius: 3px;
          padding: 0.28rem 0.6rem;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.15s, color 0.15s;
          white-space: nowrap;
        }
        .rationale-btn:hover { background: #2d6a4f; color: #fff; }
        tr.active .rationale-btn { background: #2d6a4f; color: #fff; }
 
        .detail-row td {
          padding: 0;
          cursor: default;
          border-bottom: 2px solid #c8d8cf;
        }
        .detail-row:hover { background: #eef4f0; }
        .detail-panel {
          padding: 1.25rem 1.5rem 1.5rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem 2rem;
          background: #eef4f0;
        }
        .detail-section label {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.9px;
          font-weight: 600;
          color: #2d6a4f;
          display: block;
          margin-bottom: 0.5rem;
        }
        .detail-section p {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.875rem;
          color: #333;
          line-height: 1.6;
          margin: 0;
        }
 
        .contact-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.65rem; }
        .contact-item { display: flex; flex-direction: column; gap: 0.1rem; }
        .contact-name { font-weight: 600; font-size: 0.875rem; color: #1a1a1a; }
        .contact-title { font-size: 0.78rem; color: #777; }
        .contact-email {
          font-size: 0.78rem;
          color: #2d6a4f;
          text-decoration: none;
        }
        .contact-email:hover { text-decoration: underline; }
 
        .site-link {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.78rem;
          color: #2d6a4f;
          text-decoration: none;
          font-weight: 600;
          border: 1px solid #2d6a4f;
          border-radius: 3px;
          padding: 0.28rem 0.6rem;
          margin-top: 0.85rem;
          transition: background 0.15s, color 0.15s;
          display: inline-block;
        }
        .site-link:hover { background: #2d6a4f; color: #fff; }
 
        .count-bar {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.8rem;
          color: #999;
          margin-bottom: 0.5rem;
        }
 
        @media (max-width: 700px) {
          .detail-panel { grid-template-columns: 1fr; }
        }
      `}</style>
 
      <div className="wrap">
        <div className="subtitle">CLEAResult — Prospect Intelligence</div>
        <h1>Target Company List</h1>
        <input
          className="search-bar"
          placeholder="Search by name or location…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="count-bar">{filtered.length} companies</div>
        <table>
          <thead>
            <tr>
              <th style={{ width: "4%" }}></th>
              <th style={{ width: "18%" }}>Company</th>
              <th style={{ width: "12%" }}>Location</th>
              <th style={{ width: "9%" }}>Est. Revenue</th>
              <th style={{ width: "45%" }}>Description</th>
              <th style={{ width: "12%" }}></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => {
              const isOpen = expanded === i;
              return (
                <>
                  <tr
                    key={c.name}
                    className={isOpen ? "active" : ""}
                    onClick={() => setExpanded(isOpen ? null : i)}
                  >
                    <td style={{ textAlign: "center" }}>
                      <span className="expand-icon">▾</span>
                    </td>
                    <td>
                      <div className="company-name">{c.name}</div>
                    </td>
                    <td>
                      <span className="location-text">{c.location}</span>
                    </td>
                    <td className="revenue">{c.revenue}</td>
                    <td style={{ color: "#555", fontSize: "0.83rem", lineHeight: 1.55 }}>
                      {c.description}
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button
                        className="rationale-btn"
                        onClick={(e) => { e.stopPropagation(); setExpanded(isOpen ? null : i); }}
                      >
                        {isOpen ? "▴ Close" : "See Rationale & Contacts"}
                      </button>
                    </td>
                  </tr>
                  {isOpen && (
                    <tr className="detail-row" key={c.name + "-detail"}>
                      <td colSpan={6}>
                        <div className="detail-panel">
                          <div className="detail-section">
                            <label>Why it's a good fit for CLEAResult</label>
                            <p>{c.fit}</p>
                            <a
                              className="site-link"
                              href={c.website}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              ↗ Visit Website
                            </a>
                          </div>
                          <div className="detail-section">
                            <label>Contacts</label>
                            <ul className="contact-list">
                              {c.contacts.map((ct) => (
                                <li key={ct.name} className="contact-item">
                                  <span className="contact-name">{ct.name}</span>
                                  <span className="contact-title">{ct.title}</span>
                                  {ct.email !== "N/A" ? (
                                    <a className="contact-email" href={`mailto:${ct.email}`}>{ct.email}</a>
                                  ) : (
                                    <span className="contact-title">Email not available</span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
