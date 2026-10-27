export type Project = {
  id: string
  index: string
  title: string
  category: string
  tagline: string
  problem: string
  built: string
  note: string
  noteLabel: string
  stack: string[]
  repo?: string
  webRepo?: string
  status: string
}

export const roadsense: Project = {
  id: 'roadsense',
  index: '01',
  title: 'RoadSense',
  category: 'Computer vision · AI · Geospatial',
  tagline: 'A moving camera finds road damage. A local model works out who owns the road.',
  problem:
    'A pothole in a dashcam frame is just pixels. To be useful, a detection needs an exact location, a way to stop the same defect being counted dozens of times, and a route into the public record.',
  built:
    'An Android capture app and a public web map. YOLO detects road damage from camera input, detections are synced with GPS and written to a backend, duplicate pings are clustered, and the map exposes the result.',
  note:
    'An experimental local-AI step turns coordinates into targeted municipality search queries, then uses SearXNG to look for contractor and tender records tied to that road stretch.',
  noteLabel: 'The interesting part',
  stack: [
    'YOLO',
    'ONNX',
    'Android',
    'Python',
    'FastAPI',
    'Docker',
    'Ollama',
    'SearXNG',
  ],
  webRepo: 'https://github.com/Arunrxj-v/RoadSense-Web',
  status: 'Active development',
}

export const luvify: Project = {
  id: 'luvify',
  index: '02',
  title: 'Luvify',
  category: 'Conversational tooling · Flutter · AI',
  tagline: 'Describe the site you need. Luvify turns the conversation into a structured build.',
  problem:
    'Generating raw HTML from a prompt produces code that looks plausible but is difficult to verify, edit or reuse. The output changes shape every time.',
  built:
    'A conversational builder that converts requirements into a website specification and component tree, lets the user preview pages, and supports targeted section revisions instead of regenerating the whole site.',
  note:
    'Cloud model rate limits pushed the project into local model experiments and self-hosted deployment. The app now has experience with multiple providers and fallback paths.',
  noteLabel: 'Engineering decision',
  stack: [
    'Flutter',
    'Firebase',
    'FastAPI',
    'Gemini',
    'OpenRouter',
    'Ollama',
    'Docker',
  ],
  repo: 'https://github.com/Arunrxj-v/luvify',
  status: 'Active experiment',
}

export const hostelpass: Project = {
  id: 'hostelpass',
  index: '03',
  title: 'HostelPass',
  category: 'Campus systems · Mobile · Authentication',
  tagline: 'Replacing hostel paperwork with a system that can verify where you are.',
  problem:
    'Hostel attendance and gate passes live in paper ledgers. Verification is slow, easy to fake, and scattered across students, wardens and administrators.',
  built:
    'A multi-role system for students, wardens and administrators: enrollment, geofenced attendance, face-based check-in, email activation and gate-pass workflows.',
  note:
    'A check-in is only valid inside the hostel’s defined radius. The system coordinates identity, location and active enrollment rather than trusting a button tap.',
  noteLabel: 'Core rule',
  stack: [
    'Flutter',
    'FastAPI',
    'PostgreSQL',
    'Docker',
    'Geolocation',
    'Face detection',
  ],
  status: 'Campus system',
}

export const checkr: Project = {
  id: 'checkr',
  index: '04',
  title: 'CheckR',
  category: 'EdTech · AI · Document processing',
  tagline: 'Testing whether AI can make marking physical answer sheets less tedious.',
  problem:
    'Written exams create hundreds of pages that need to be aligned, read and marked by hand. The repetitive parts are slow, but the judgment still belongs to a teacher.',
  built:
    'A prototype evaluation workspace that imports scanned scripts, aligns pages, reads handwritten answers, applies rubric-guided evaluation, and keeps the examiner in control of every mark.',
  note:
    'Human override is part of the design. The system suggests a mark and the evidence behind it; the examiner accepts, overrides or flags each decision.',
  noteLabel: 'Design constraint',
  stack: ['Python', 'OpenCV', 'OCR', 'Gemini Vision', 'FastAPI'],
  repo: 'https://github.com/Arunrxj-v/checkR',
  status: 'Prototype',
}
