/** Presets for the campus (TPO) dashboard — distinct from admin network views. */
export const campusTpoStudentsConfig = {
  defaultAvatarSrc: "/admin-defaults/student.svg",
  feedLabel: "TPO bulletin",
  slides: [
    {
      title: "Batch readiness window",
      body: "Final-year CSE must finish DSA checkpoints before the Google drive. Auto-reminders go out Friday if prerequisites are incomplete.",
    },
    {
      title: "Faculty coordinator note",
      body: "Department HODs: confirm lab slots for mock panels by Thursday. Venue changes will sync to student calendars once approved.",
    },
    {
      title: "Resume quality gate",
      body: "Students targeting the fintech cohort need vetted resumes uploaded by Sunday 11:59 PM. TPO office hours: Block A, Room 204.",
    },
  ],
  gridTitle: "Student cohorts",
  gridSubtitle: "Eligibility, readiness scores, and department segments",
  primaryLine: "Student / batch",
  secondaryLine: "Department · graduation year",
};

export const campusRecruitersConfig = {
  defaultAvatarSrc: "/admin-defaults/company.svg",
  feedLabel: "Recruiter pulse",
  slides: [
    {
      title: "Drive calendar sync",
      body: "TechNova and FinEdge confirmed February windows. Upload NOCs and seating plans before opening student registration.",
    },
    {
      title: "Shortlist SLAs",
      body: "Recruiters must publish shortlists within 48h of assessment close. Escalations route to the placement committee inbox.",
    },
    {
      title: "New employer onboarding",
      body: "Two firms completed compliance review. Assign a campus liaison and share the welcome pack from Documents → Employers.",
    },
  ],
  gridTitle: "Partner recruiters",
  gridSubtitle: "Contracts, drives, and engagement at your campus",
  primaryLine: "Company / account",
  secondaryLine: "Primary contact · sector",
};
