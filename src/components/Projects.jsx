import Section from './Section'
import {useState} from 'react'

// Featured case studies: current work, shown first.
// To move to the next stage, change 'current' to 'done' and 'planned' to 'current'.
const featured = [
  {
    title: 'CRM Migration to Salesforce',
    subtitle: 'MavenTech case study · started October 2026',
    status: 'In progress',
    summary:
      'MavenTech, a fictional company that sells computer hardware to large businesses, is moving its sales pipeline data (a public-domain Maven Analytics dataset) to Salesforce. As the business analyst, I take it from project brief to user acceptance testing, adding each piece as I finish it. Built while I study for the BCS Foundation Certificate in Business Analysis.',
    stages: [
      { name: 'Discovery', state: 'done' },
      { name: 'Specification', state: 'current' },
      { name: 'Build and test', state: 'planned' },
    ],
    tools: ['PESTLE', 'SWOT', 'Stakeholder Wheel', 'Power/Interest Grid', 'RACI Chart', 'CARDI Log', 'Swimlane Diagram', 'As-Is Process Analysis', 'To-Be Process Design', 'POPIT Gap Analysis', 'Feasibility Assessment', 'Payback and NPV', 'Document Analysis', 'Requirements Catalogue', 'MoSCoW Prioritisation', 'User Stories & Acceptance Criteria', 'Scrum', 'Product Backlog & Epics', 'Sprint Planning', 'Definition of Done', 'Jira', 'BRD', 'Confluence'],
    link: 'https://darbari-v.github.io/crm-migration-case-study/',
    source: 'https://github.com/Darbari-V/crm-migration-case-study',
  },
    {
    title: 'Customer 360 — CRM Transformation & Customer Data Integration',
    subtitle: 'Northstar Services · Independent BA case study · started October 2026',
    status: 'MVP V1 verified in development',
    summary:
      'An independent Business Analysis case study for fictional Northstar Services. Fifteen artefacts trace enquiry ownership and customer-data requirements through process analysis, synthetic SQL checks and a working Salesforce Sales Enquiry demonstration. I tested three filtered views, representative assignment and the New-to-Contacted rule on six synthetic records. I also mapped website enquiry fields and ran two Postman mock checks covering a complete enquiry and a missing email. I then designed the proposed Salesforce handoff, including what the website should show when a save succeeds or fails. I sent a fictional enquiry from Postman to Salesforce and verified all four saved values on ENQ-0007. A second submission used a misspelled field name. I checked all seven saved records to confirm the rejection and verify the earlier enquiry remained intact. I also checked the customer-facing failure message on a separate practice form. I configured an optional Customer lookup and verified that Sales could find each confirmed enquiry on the correct Contact record. I also saved a phone enquiry while the caller’s identity was uncertain. Live website integration and separate-account permission checks remain open.',
    stages: [
      { name: 'Discovery & process foundation', state: 'done' },
      { name: 'Requirements engineering', state: 'done' },      
{ name: 'Customer data & SQL', state: 'done' },
{ name: 'CRM solution design', state: 'done' },
{ name: 'MVP V1 build & verification', state: 'done' },
{ name: 'Website enquiry mock checks', state: 'done' },
{ name: 'Website-to-Salesforce design', state: 'done' },
{ name: 'Salesforce API save and rejection verified', state: 'done' },
{ name: 'Customer links verified in Salesforce', state: 'done' },
{ name: 'Multi-user testing & integrations', state: 'planned' },
    ],
    tools: [
      'Business Problem Analysis',
      'Stakeholder Analysis',
      'Investigation Planning',
      'As-Is / To-Be Mapping',
      'Gap Analysis',
      'Requirements Engineering',
      'Business Rules',
      'User Stories & Acceptance Criteria',
      'Traceability & Change Impact Analysis',
      'Logical Data Modelling',
      'Data Dictionary',
      'SQL (SQLite)',
      'Data Quality Analysis',
      'Data Reconciliation',
      'Validation Rule Design & Configuration',
'CRM Solution Design',
'Salesforce Object Mapping (Proposed)',
'CRM Relationship Design',
'CRM Field Specification',
'Validation Logic Design',
'MVP Scope Definition',
'Test Scenario Design',
'Salesforce Developer Edition',
'Custom Objects & User Lookups',
'List Views & Formula Fields',
'Functional Verification & Regression Checks',
'Postman Mock API Testing',
'Website Intake Field Mapping',
'CRM Integration Design',
    ],
    latestArtefact: 'https://darbari-v.github.io/northstar-customer-360/15-customer-link-verification.html',
    link: 'https://darbari-v.github.io/northstar-customer-360/',
    source: 'https://github.com/Darbari-V/northstar-customer-360',
  },
]

const areas = [
  {
    name: 'Business Analysis & Customer Success',
    projects: [
      {
        title: 'Customer Feedback Analysis & Systems Design',
        tools: ['UML', 'Draw.io', 'Jira', 'Text Analysis'],
        summary: 'Turned customer feedback into structured, actionable product requirements.',
        details:
          'Designed a structured mechanism to analyze and categorize customer feedback into actionable product requirements using text analysis and pattern matching. Developed the supporting business case and system design using SDLC concepts, use cases, and data-flow diagrams to translate customer needs into a solution.',
      },
      {
        title: 'Customer Success Lifecycle for Digital Business',
        tools: ['Databricks', 'Totango', 'Miro', 'CTS Model', 'Excel'],
        summary: 'Built a scaled Customer Success framework and customer journey model.',
        details:
          'Developed a scaled Customer Success framework and customer journey model incorporating customer segmentation, cost-to-serve, LTV:CAC, engagement strategy, and lifecycle management to support product adoption and sustainable account growth.',
      },
    ],
  },
  {
    name: 'Data & Cloud',
    projects: [
      {
        title: 'Applicant Tracking System: Data & Systems Design',
        tools: ['AWS Redshift', 'MySQL', 'ERD', 'DDL/DML', 'Python'],
        summary: 'Designed a cloud-based applicant tracking and candidate relationship architecture.',
        details:
          'Designed a cloud-based applicant tracking and candidate relationship management architecture to centralize candidate information and support end-to-end recruitment workflows using relational database design, SQL, and data management principles.',
      },
      {
        title: 'Automated Product Recommendations',
        tools: ['AWS Kinesis', 'S3', 'EMR', 'Apache Spark', 'AWS IAM'],
        summary: 'Designed a cloud pipeline for personalized e-commerce recommendations.',
        details:
          'Designed a cloud-based product recommendation pipeline for an e-commerce use case, streaming customer and order data through AWS Kinesis and Amazon S3 and processing aggregated purchasing data using Amazon EMR and Apache Spark to support personalized product recommendations.',
      },
    ],
  },
  {
    name: 'Analytics',
    projects: [
      {
        title: 'Business Analytics & Predictive Modeling',
        tools: ['Microsoft Excel', 'JMP Pro', 'Tableau', 'Power BI'],
        summary: 'Built forecasting and predictive models for industry case studies.',
        details:
          'Developed business analytics and predictive models for industry case studies, applying forecasting, k-NN, regression trees, hypothesis testing, and data visualization to identify business trends, resource constraints, and growth opportunities and translate analytical findings into actionable recommendations.',
      },
    ],
  },
]

function Projects(){
    const [activeArea, setActiveArea] = useState(0)
    const [activeProject, setActiveProject] = useState(0)

    const area = areas[activeArea]
    const project = area.projects[activeProject]

    return(
        <Section id="projects" title="Projects">
            <h3 className="proj-subhead">Featured case studies</h3>
            <p className="proj-subintro">Self-directed business analysis case studies I'm building now. Each one grows as I finish a new piece.</p>

            <div className="featured-grid">
                {featured.map((f) => (
                    <article className="featured-card" key={f.title}>
                        <p className="featured-status">{f.status}</p>
                        <div>
                            <h4>{f.title}</h4>
                            <p className="featured-subtitle">{f.subtitle}</p>
                        </div>
                        <p>{f.summary}</p>

                        <p className="featured-label">Stages</p>
                        <ol className="stage-list">
                            {f.stages.map((s) => (
                                <li key={s.name} aria-current={s.state === 'current' ? 'step' : undefined}>
                                    <span className={`stage stage-${s.state}`}>
                                        {s.state === 'done' && '✓ '}{s.name}
                                    </span>
                                </li>
                            ))}
                        </ol>

                        <p className="featured-label">Techniques used so far</p>
                        <ul className="tag-list">
                            {f.tools.map((t) => (
                                <li className="tag" key={t}>{t}</li>
                            ))}
                        </ul>

                        <div className="hero-actions featured-link">
                            <a className="btn btn-primary" href={f.link} target="_blank" rel="noreferrer">
                                Read the case study <span aria-hidden="true">↗</span>
                            </a>
                            {f.latestArtefact && (
                                <a className="btn btn-secondary" href={f.latestArtefact} target="_blank" rel="noreferrer">
                                    Read Artefact 015 <span aria-hidden="true">↗</span>
                                </a>
                            )}
                            <a className="btn btn-secondary" href={f.source} target="_blank" rel="noreferrer">
                                Source on GitHub <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                    </article>
                ))}
            </div>

            <h3 className="proj-subhead">Earlier projects</h3>
            <p className="proj-subintro">Academia–industry partnership projects.</p>

            <div className="proj-tabs" role="tablist" aria-label="Project areas">
                {areas.map((a,i)=> (
                    <button key={a.name} role="tab" aria-selected={i === activeArea}
                    className={i === activeArea ? 'proj-tab active' : 'proj-tab'}
                    onClick={()=>{
                        setActiveArea(i)
                        setActiveProject(0)
                    }}
                    >
                    {a.name}
                    </button>
                ))}
            </div>

            <div className="exp-layout proj-layout">
                <div className="exp-tabs" role="tablist" aria-label="Projects">
                    {area.projects.map((p,i) =>(
                        <button key={p.title}
                                role="tab"
                                aria-selected={i === activeProject}
                                className={i === activeProject ? 'exp-tab active' : 'exp-tab'}
                                onClick={() => setActiveProject(i)}>
                            {p.title}
                        </button>
                    ))}
                </div>

                <div className="exp-panel" role="tabpanel">
                    <div className="exp-panel-header">
                        <h3>{project.title}</h3>
                    </div>
                    <p>{project.details}</p>
                    <ul className="tag-list">
                        {project.tools.map((t) => (
                        <li className="tag" key={t}>{t}</li>
                        ))}
                    </ul>
                </div>
            </div>

        </Section>
    )
}

export default Projects
