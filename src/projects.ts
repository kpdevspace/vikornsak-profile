export const projectGroups = [
  {
    title: "Applied AI & automation",
    description: "I build tools for working with documents, asking questions in natural language and developing voice interfaces.",
    projects: [
      ['Akira Chatbot', 'Next.js, PostgreSQL, LLM', 'A conversational assistant that helps people find guidance and check the source of an answer.'],
      ['EQA SAR Extractor', 'C#, Windows Forms, OCR, SQLite', 'A desktop tool for gathering school information from assessment reports for review.'],
      ['Data Chatbot MVP', 'Node.js', 'A prototype for asking business questions in Thai and exploring the answers in charts and tables.'],
      ['Voice AI Low-Latency Template', 'Python, FastAPI, WebSocket, Redis', 'A starter project for developers building voice applications that respond during a conversation.'],
      ['Prompt Knowledge Management', 'TypeScript', 'A workspace for collecting useful prompts and sharing examples with colleagues.'],
    ],
  },
  {
    title: "Data, reporting & governance",
    description: "I design reporting systems and data models that help teams interpret indicators and oversee assessments.",
    projects: [
      ['Self-Service Report Intelligence (SSRI)', 'ASP.NET Core, SQLite, LLM', 'A reporting workspace where education teams can explore assessment figures and revisit saved reports.'],
      ['KP-GovEA Architecture Portal', 'Python, Flask, SQLAlchemy', 'A portal for comparing public-sector objectives with the applications that support them.'],
      ['AI-Assisted Assessment Governance', 'BPMN 2.0', 'A process model showing where reviewers make decisions during an education assessment.'],
      ['Education Data Architecture Blueprint', '—', 'A planning study on how education teams can share data and assign responsibility for its quality.'],
      ['Strategy & KPI Dashboard', 'TypeScript', 'A dashboard for comparing strategic objectives with performance indicators.'],
      ['Space Weather Early Warning Demo', 'JavaScript, Node.js', 'A demonstration of space weather events on a map of Thailand and a timeline.'],
    ],
  },
  {
    title: "Enterprise systems & business operations",
    description: "I develop web and mobile software for inventory, production, sales and workforce management.",
    projects: [
      ['KP Enterprise ERP', '.NET, EF Core, React, SQL Server', 'Business software for teams handling sales inquiries, quotations, inventory and service.'],
      ['KP Mobile Suites', 'React Native, Expo, TypeScript', 'A mobile suite designed for staff working in the field, customers and sales partners.'],
      ['Inventory and After-Sales Management', '.NET Core, SQL Server, iOS, Android', 'Stock and service records for teams supporting machinery sales.'],
      ['Concrete Production Tracking', '.NET, SQL Server, Ionic', 'A web and mobile view of production progress and deliveries.'],
      ['AI-Native Digital Business Platform', '—', 'A platform concept for organizations offering digital services across several industries.'],
      ['Competency Assessment Prototype', 'TypeScript', 'A prototype where employees and managers can compare their assessments of workplace skills.'],
      ['Employee Performance Management', 'TypeScript', 'A workspace for employee goals, feedback and performance reviews.'],
    ],
  },
  {
    title: "Healthcare & public health",
    description: "My work spans clinic administration, health screening and digital assessment tools.",
    projects: [
      ['CareOne Clinic Backoffice', 'Next.js, .NET, SQL Server', 'A clinic workspace for staff handling appointments, patient queues and everyday administration.'],
      ['Med AI Connect', 'React, Tailwind CSS, TensorFlow.js', 'An exploration of movement analysis for rehabilitation and communication with patients.'],
      ['Hearing Assessment', 'Swift, iOS', 'An iOS application that guides users through a hearing test.'],
      ['Airport Screening Management', '.NET Core, SQL Server, Linux', 'An administrative workspace for airport health screening teams.'],
    ],
  },
  {
    title: "Education & research systems",
    description: "I develop tools for course registration, online learning and research administration.",
    projects: [
      ['NCD Learning & Webinar Platform', 'ASP.NET, PostgreSQL, IIS', 'A course and webinar site where learners can explore sessions and meet the speakers.'],
      ['Build 1 Real App in 10 Missions', 'SwiftUI', 'A sequence of SwiftUI lessons in which students build their first mobile app.'],
      ['Online Course Registration', 'TypeScript', 'A course catalogue where learners can find classes and request a place.'],
      ['University Research Information System', 'ASP.NET, SQL Server, Crystal Reports', 'A central record of university research projects and publications.'],
      ['Research Management System (Phase 2)', '.NET Core, SQL Server, Linux', 'An extension of a research administration system for managing project teams and budgets.'],
    ],
  },
  {
    title: "Web platforms & developer tools",
    description: "I build service websites and reusable components for developers working on web applications.",
    projects: [
      ['SolaS Solar Service Platform', 'Web, API', 'A bilingual prototype for homeowners exploring solar services and comparing providers.'],
      ['Membership Touch Point', '.NET Core, Firebase', 'A digital membership service for customer-facing teams.'],
      ['Vikornsak Portfolio', 'React, TypeScript, Tailwind CSS, GitHub Actions', 'A responsive collection of my software projects and professional experience.'],
      ['ERP Flask Skeleton', 'Python, Flask, PostgreSQL, Docker', 'A starting point for developers creating business applications with Flask.'],
      ['.NET MVC + htmx Multi-Card Forms', 'C#, .NET MVC, htmx, Bootstrap', 'A form example for editing different types of items on the same page.'],
    ],
  },
] as const
