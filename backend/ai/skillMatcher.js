const SKILLS = [
  "javascript",
  "react",
  "redux",
  "html",
  "css",
  "typescript",
  "node",
  "express",
  "mongodb",
];

export const matchSkills = (resumeText, jobText) => {
  const resume = resumeText.toLowerCase();
  const job = jobText.toLowerCase();

  const matchedSkills = [];
  const missingSkills = [];

  SKILLS.forEach((skill) => {
    if (job.includes(skill)) {
      if (resume.includes(skill)) {
        matchedSkills.push(skill);
      } else {
        missingSkills.push(skill);
      }
    }
  });

  const matchPercentage =
    matchedSkills.length + missingSkills.length === 0
      ? 0
      : Math.round(
          (matchedSkills.length /
            (matchedSkills.length + missingSkills.length)) *
            100
        );

  return {
    matchPercentage,
    matchedSkills,
    missingSkills,
  };
};
