import {
  checkr,
  hostelpass,
  luvify,
  roadsense,
  type Project,
} from '../data/projects'
import { SectionHead } from '../components/SectionHead'
import { WindowFrame } from '../components/WindowFrame'

function ProjectTopline({ project }: { project: Project }) {
  return (
    <div className="project-topline">
      <div className="project-kicker">
        <span className="project-index">{project.index}</span>
        <span className="project-slash" aria-hidden="true">
          /
        </span>
        <span>{project.category}</span>
      </div>
      <span className="project-status">
        <span className="status-dot" aria-hidden="true" />
        {project.status}
      </span>
    </div>
  )
}

function StackLine({ stack }: { stack: string[] }) {
  return (
    <p className="stack-line">
      <span className="stack-label">Stack</span>
      <span>{stack.join(' · ')}</span>
    </p>
  )
}

function Pipeline({
  label,
  steps,
  accent,
}: {
  label: string
  steps: string[]
  accent?: string
}) {
  return (
    <div className="pipeline">
      <span className="pipeline-label">{label}</span>
      <div className="pipeline-flow">
        {steps.map((step, index) => (
          <span className="pipeline-part" key={step}>
            <span
              className={`pipeline-node${
                step === accent ? ' pipeline-node-accent' : ''
              }`}
            >
              {step}
            </span>
            {index < steps.length - 1 ? (
              <span className="pipeline-arrow" aria-hidden="true">
                →
              </span>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  )
}

function RoadSense() {
  return (
    <article className="project project-lead" data-reveal>
      <ProjectTopline project={roadsense} />

      <div className="project-heading">
        <div>
          <h3>{roadsense.title}</h3>
          <p className="project-tagline">{roadsense.tagline}</p>
        </div>
        <div className="project-repo-group">
          <a
            className="text-link"
            href={roadsense.webRepo}
            target="_blank"
            rel="noreferrer"
          >
            Web repo <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="media-collage">
        <WindowFrame
          className="media-main"
          src="/images/roadsense-map-800.webp"
          srcSet="/images/roadsense-map-800.webp 800w, /images/roadsense-map-1600.webp 1600w"
          sizes="(max-width: 900px) 100vw, 65vw"
          alt="RoadSense public map showing pothole detections and a detection panel around Kollam"
          label="roadsense / public map"
          width={1600}
          height={1331}
        />
        <WindowFrame
          className="media-side"
          src="/images/roadsense-detail-700.webp"
          srcSet="/images/roadsense-detail-700.webp 700w, /images/roadsense-detail-1200.webp 1200w"
          sizes="(max-width: 900px) 100vw, 35vw"
          alt="RoadSense detection record showing location, confidence score, sensor metadata and a map inset"
          label="record / ph-00124"
          width={1200}
          height={1213}
        />
      </div>

      <div className="story-grid">
        <div>
          <h4>The problem</h4>
          <p>{roadsense.problem}</p>
        </div>
        <div>
          <h4>What I built</h4>
          <p>{roadsense.built}</p>
        </div>
        <div className="story-accent">
          <h4>{roadsense.noteLabel}</h4>
          <p>{roadsense.note}</p>
        </div>
      </div>

      <div className="project-pipelines">
        <Pipeline
          label="Detection path"
          steps={[
            'Camera',
            'YOLO / ONNX',
            'GPS sync',
            'FastAPI',
            'Spatial dedupe',
            'Public map',
          ]}
          accent="YOLO / ONNX"
        />
        <Pipeline
          label="Public record path"
          steps={[
            'Coordinates',
            'Local LLM',
            'Search query',
            'SearXNG',
            'Contractor records',
          ]}
          accent="Local LLM"
        />
      </div>

      <div className="project-footer">
        <StackLine stack={roadsense.stack} />
      </div>
    </article>
  )
}

function Luvify() {
  return (
    <article className="project project-split" data-reveal>
      <ProjectTopline project={luvify} />

      <div className="split-body">
        <div className="split-copy">
          <h3>{luvify.title}</h3>
          <p className="project-tagline">{luvify.tagline}</p>
          <p className="project-body">{luvify.problem}</p>
          <p className="project-body">{luvify.built}</p>

          <div className="note-block">
            <span className="note-label">{luvify.noteLabel}</span>
            <p>{luvify.note}</p>
          </div>

          <div className="split-footer">
            <StackLine stack={luvify.stack} />
            <a
              className="text-link"
              href={luvify.repo}
              target="_blank"
              rel="noreferrer"
            >
              Repository <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="split-media">
          <WindowFrame
            src="/images/luvify-preview-800.webp"
            srcSet="/images/luvify-preview-800.webp 800w, /images/luvify-preview-1600.webp 1600w"
            sizes="(max-width: 900px) 100vw, 55vw"
            alt="Luvify preview showing a generated bakery website inside the builder"
            label="luvify / preview"
            width={1600}
            height={900}
          />
          <div className="spec-strip" aria-label="Generated site structure">
            <span className="spec-label">Generated spec</span>
            <span>4 pages</span>
            <span>Home</span>
            <span>Menu</span>
            <span>About</span>
            <span>Contact</span>
          </div>
        </div>
      </div>

      <div className="project-pipelines project-pipelines-single">
        <Pipeline
          label="Build path"
          steps={[
            'Conversation',
            'Specification',
            'Component tree',
            'Preview',
            'Export',
          ]}
          accent="Component tree"
        />
      </div>
    </article>
  )
}

function HostelPass() {
  return (
    <article className="project project-card" data-reveal>
      <div className="project-card-body">
        <ProjectTopline project={hostelpass} />
        <h3>{hostelpass.title}</h3>
        <p className="project-tagline">{hostelpass.tagline}</p>

        <div className="access-model" aria-label="HostelPass access model">
          <div className="access-head">
            <span>Access model</span>
            <span>3 roles</span>
          </div>
          <div className="access-row">
            <span className="access-role">Student</span>
            <span>app · attendance · gate pass</span>
          </div>
          <div className="access-row">
            <span className="access-role">Warden</span>
            <span>enrollment · approvals</span>
          </div>
          <div className="access-row">
            <span className="access-role">Admin</span>
            <span>hostels · roles · configuration</span>
          </div>
          <div className="access-rule">
            <span>Valid check-in</span>
            <span>identity + geofence + active enrollment</span>
          </div>
        </div>

        <p className="project-body">{hostelpass.problem}</p>
        <p className="project-body">{hostelpass.built}</p>

        <div className="note-block note-block-compact">
          <span className="note-label">{hostelpass.noteLabel}</span>
          <p>{hostelpass.note}</p>
        </div>

        <div className="project-card-footer">
          <StackLine stack={hostelpass.stack} />
        </div>
      </div>
    </article>
  )
}

function CheckR() {
  return (
    <article className="project project-card" data-reveal>
      <WindowFrame
        className="card-media"
        src="/images/checkr-dashboard-800.webp"
        srcSet="/images/checkr-dashboard-800.webp 800w, /images/checkr-dashboard-1600.webp 1600w"
        sizes="(max-width: 900px) 100vw, 45vw"
        alt="CheckR examiner dashboard with pending answer sheets, exam progress and flagged answers"
        label="checkr / evaluation hub"
        width={1600}
        height={1000}
      />

      <div className="project-card-body">
        <ProjectTopline project={checkr} />
        <h3>{checkr.title}</h3>
        <p className="project-tagline">{checkr.tagline}</p>
        <p className="project-body">{checkr.built}</p>

        <div className="note-block note-block-compact">
          <span className="note-label">{checkr.noteLabel}</span>
          <p>{checkr.note}</p>
        </div>

        <div className="project-card-footer">
          <StackLine stack={checkr.stack} />
          <a
            className="text-link"
            href={checkr.repo}
            target="_blank"
            rel="noreferrer"
          >
            Repository <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  )
}

export function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="shell">
        <SectionHead
          id="work-title"
          eyebrow="01 / Selected work"
          title="Things I’ve built."
          intro="Four systems built around different constraints: a moving camera, an unreliable model API, a paper process, and a pile of exam scripts."
          aside="01 — 04 / selected systems"
        />

        <div className="project-list">
          <RoadSense />
          <Luvify />
          <div className="project-pair">
            <HostelPass />
            <CheckR />
          </div>
        </div>
      </div>
    </section>
  )
}
