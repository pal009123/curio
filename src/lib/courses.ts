export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  paragraphs: string[];
  exercise: string;
};

export type Course = {
  id: string;
  title: string;
  category: string;
  level: string;
  description: string;
  color: string;
  lessons: Lesson[];
};

export const courses: Course[] = [
  {
    id: "web-foundations",
    title: "Web foundations",
    category: "Development",
    level: "Beginner",
    description: "Understand how pages work, structure meaningful content, and build layouts that adapt to any screen.",
    color: "sage",
    lessons: [
      {
        id: "request-to-page",
        title: "From request to page",
        minutes: 5,
        paragraphs: [
          "When you visit a web address, your browser requests a resource from a server. The response includes a status code and usually a body, such as an HTML document. A successful response often uses status 200; a missing resource commonly returns 404.",
          "HTML describes content, CSS controls presentation, and JavaScript adds behavior. The browser may make additional requests for styles, scripts, fonts, and images. Keeping these responsibilities clear makes a page easier to understand and maintain.",
        ],
        exercise: "Open your browser's Network panel and reload a page. Find its document request, status code, and one additional resource it loads.",
      },
      {
        id: "meaningful-html",
        title: "Give content a structure",
        minutes: 6,
        paragraphs: [
          "Choose HTML elements for their meaning. Use a heading to introduce a section, a list for related items, and a paragraph for prose. A main element identifies the page's primary content; navigation belongs in a nav element.",
          "Links take people to another location; buttons perform actions. Using the appropriate element gives keyboard and assistive-technology users familiar behavior. Form fields also need visible labels that remain available after someone types.",
        ],
        exercise: "Sketch a course page with one main heading, a description, a lesson list, and a link to its first lesson. Explain why each element fits its content.",
      },
      {
        id: "responsive-layouts",
        title: "Build for different screens",
        minutes: 7,
        paragraphs: [
          "Start with a readable single-column layout. Use flexible widths and a maximum content width so text does not stretch across a large monitor. Add columns only when the available space makes them useful.",
          "Responsive design includes interaction as well as appearance. Check that controls remain easy to reach, focus is visible, and text still works when enlarged. A layout that looks good at one desktop width may still overflow on a phone.",
        ],
        exercise: "Inspect a page at narrow and wide widths. Identify one layout change that improves readability, then navigate its controls using only the keyboard.",
      },
      {
        "id": "usable-forms",
        "title": "Make forms understandable",
        "minutes": 7,
        "paragraphs": [
          "A useful form asks only for information needed for its task. Put visible labels beside fields and explain unusual requirements before submission. Place related controls together so the sequence feels predictable.",
          "When validation fails, explain what needs changing and preserve the values already entered. Do not communicate errors using color alone. After a successful submission, give a clear confirmation instead of leaving someone wondering whether it worked."
        ],
        "exercise": "Sketch a course feedback form with two fields. Write a helpful validation message for each and a confirmation message."
      },
      {
        "id": "interface-state",
        "title": "Think in interface states",
        "minutes": 6,
        "paragraphs": [
          "An interface changes as people interact with it. A catalog can be loading, populated, empty, or unable to load. Naming these states before building prevents confusing blank screens and contradictory controls.",
          "Keep the smallest state that explains the interaction. A search query and subject filter can produce a visible course list; storing a second independent copy of that list creates another value to keep synchronized."
        ],
        "exercise": "List the states of a save button before, during, and after a request. Include a failure state and describe how the user retries."
      },
      {
        "id": "review-a-page",
        "title": "Review a page before sharing",
        "minutes": 8,
        "paragraphs": [
          "Start a review with the task someone needs to complete. Follow the main path, then try an invalid address, an empty search, and a narrow screen. A page is ready when its behavior is understandable as well as visually consistent.",
          "Use keyboard navigation and inspect focus order. Check that links describe their destination and headings create a useful outline. Record specific failures with steps to reproduce them so fixes can be verified."
        ],
        "exercise": "Review a course page and record three observations: one navigation issue, one accessibility check, and one small improvement."
      },
    ],
  },
  {
    id: "database-essentials",
    title: "Database essentials",
    category: "Data",
    level: "Beginner",
    description: "Turn application requirements into tables, relationships, and dependable data rules.",
    color: "sand",
    lessons: [
      {
        id: "tables-and-keys",
        title: "Tables, rows, and keys",
        minutes: 5,
        paragraphs: [
          "A relational table groups records with the same structure. A courses table might contain an identifier, title, and description. Each row represents one course, while columns describe its attributes.",
          "A primary key uniquely identifies a row. Titles make poor identifiers because they can change or repeat. Use a stable identifier for relationships, and choose appropriate types and nullability for each column.",
        ],
        exercise: "List five columns for a courses table. Mark its primary key and decide which values must be present before a course can be saved.",
      },
      {
        id: "relationships",
        title: "Connect students and courses",
        minutes: 7,
        paragraphs: [
          "One course can contain many lessons, so each lesson can reference its course with a foreign key. The foreign key prevents a lesson from pointing to a course that does not exist.",
          "Students and courses form a many-to-many relationship: a student can join several courses, and a course can have several students. An enrollments table connects them. A unique constraint on student_id and course_id prevents duplicate enrollment records.",
        ],
        exercise: "Draw students, courses, and enrollments as three boxes. Connect their keys and explain how the database should handle a second enrollment in the same course.",
      },
      {
        id: "reliable-writes",
        title: "Keep data consistent",
        minutes: 6,
        paragraphs: [
          "Application checks help people correct mistakes, but database constraints remain necessary when requests overlap or another client writes data. Use foreign keys, unique constraints, and check constraints for rules the database can enforce.",
          "A transaction groups related changes so they succeed or fail together. For example, recording quiz responses and a final score should not leave a partially submitted attempt. Indexes can speed up common lookups, but they also add storage and write overhead.",
        ],
        exercise: "Describe a two-step update that must succeed together. Write down what could go wrong if the first step succeeds and the second fails.",
      },
      {
        "id": "query-with-purpose",
        "title": "Ask focused questions of data",
        "minutes": 7,
        "paragraphs": [
          "A query should return the columns and rows needed for a task. A course catalog needs published titles and summaries; it usually does not need every lesson body. Limiting the result keeps responses easier to process.",
          "Filtering chooses rows, ordering gives them a predictable sequence, and pagination limits each response. Include a stable tie-breaker when several rows share the same sort value, such as a timestamp."
        ],
        "exercise": "Describe a query for the newest published courses. State its columns, filter, ordering, tie-breaker, and page size."
      },
      {
        "id": "schema-changes",
        "title": "Change a schema carefully",
        "minutes": 8,
        "paragraphs": [
          "A migration records a database change so environments can apply the same steps. Adding a required column to an existing table needs a plan for existing rows; otherwise the change may fail or introduce misleading defaults.",
          "Prefer changes that let old and new application versions coexist during deployment. Add a new column, populate it, update readers and writers, then remove an obsolete field only after it is no longer used."
        ],
        "exercise": "Plan how to add a course difficulty field to an existing catalog. Explain how old records will receive a meaningful value."
      },
      {
        "id": "recovery-basics",
        "title": "Plan for mistakes and recovery",
        "minutes": 6,
        "paragraphs": [
          "A backup is useful only if it can be restored. Decide which data matters, how much recent work could be lost, and how long recovery may take. These decisions guide backup frequency and recovery procedures.",
          "Test restoration in an isolated environment so the test cannot overwrite live data. Check both that records exist and that the application can use them. Keep a record of the procedure and its actual result."
        ],
        "exercise": "Write a five-step recovery rehearsal for accidental course deletion. Include isolation, verification, and a step that protects live data."
      },
    ],
  },
  {
    id: "secure-web-basics",
    title: "Secure web basics",
    category: "Security",
    level: "Beginner",
    description: "Learn where trust ends: permissions, input validation, and careful handling of secrets.",
    color: "lavender",
    lessons: [
      {
        id: "identity-and-access",
        title: "Identity is not permission",
        minutes: 6,
        paragraphs: [
          "Authentication establishes who is making a request. Authorization decides what that person may do. A signed-in instructor should be able to edit their own course, but signing in alone does not grant access to every instructor's course.",
          "Enforce permissions where protected data is read or changed. Hiding an edit button does not stop a direct request. Obtain identity from a verified session and check resource ownership rather than trusting a user identifier supplied by the browser.",
        ],
        exercise: "Write the permission rule for editing a lesson. Include the signed-in user's role and their relationship to the lesson's course.",
      },
      {
        id: "untrusted-input",
        title: "Treat input as untrusted",
        minutes: 6,
        paragraphs: [
          "Client-side validation gives quick feedback, but a caller can bypass it. The server must validate required fields, types, lengths, allowed values, and relationships before changing data. A valid-looking course identifier does not prove the caller owns that course.",
          "Use parameterized database queries instead of assembling SQL from user text. Render user content as text unless you have an explicit sanitization strategy. Calculate trusted results, such as quiz scores, on the server rather than accepting a submitted score.",
        ],
        exercise: "For a quiz submission, list three values the server must validate and one result it must calculate itself.",
      },
      {
        id: "secrets-and-checks",
        title: "Protect secrets and verify boundaries",
        minutes: 5,
        paragraphs: [
          "Anything delivered to a browser can be inspected by its user. Keep privileged credentials on the server and out of source control, logs, and screenshots. A local environment file is configuration storage, not a reason to expose its values in a client bundle.",
          "Test denied actions as well as successful ones. Try reading another student's progress, editing another instructor's course, and making a protected request while signed out. Passing these checks provides evidence about specific boundaries; it does not prove that all vulnerabilities are absent.",
        ],
        exercise: "Create a small test matrix with signed-out, student, and instructor users. For each, mark whether editing someone else's course should be allowed.",
      },
      {
        "id": "safe-content",
        "title": "Handle user content carefully",
        "minutes": 7,
        "paragraphs": [
          "User-provided text should remain text unless the product explicitly needs rich formatting. Rendering arbitrary HTML can turn stored content into executable behavior in another visitor's browser. Escaping and carefully constrained formatting reduce that risk.",
          "File uploads need separate controls: allowed formats, content checks, size limits, unpredictable storage paths, and access permissions. A filename extension alone does not prove what a file contains."
        ],
        "exercise": "Design upload rules for a PDF course handout. Include a size limit, access rule, and what should happen when validation fails."
      },
      {
        "id": "abuse-and-limits",
        "title": "Make repeated requests predictable",
        "minutes": 6,
        "paragraphs": [
          "Even an authorized action can be repeated too quickly. Rate limits bound how often a caller can perform an operation, while quotas bound accumulated usage. Choose limits around real workflows and explain when someone can retry.",
          "Duplicate submissions also happen accidentally through slow connections or repeated clicks. Use database uniqueness or an idempotency key to avoid creating the same enrollment twice. Disabling a button helps the interface but is not a server-side guarantee."
        ],
        "exercise": "Describe how your enrollment endpoint should behave when the same student submits the same course twice at nearly the same time."
      },
      {
        "id": "security-review",
        "title": "Turn assumptions into checks",
        "minutes": 8,
        "paragraphs": [
          "A security review begins with what must be protected and who should be able to use it. For learner progress, the owner may read and update their records; another student should not gain access by changing an identifier.",
          "Write checks for each boundary and repeat them when behavior changes. Review failures without including secrets in logs. Track unresolved findings with a clear impact and next step instead of treating a successful build as proof of security."
        ],
        "exercise": "Create three denied-access checks for a course platform. For each, name the caller, attempted action, and expected response."
      },
    ],
  },
];

export function getCourse(id: string): Course | undefined {
  return courses.find((course) => course.id === id);
}
