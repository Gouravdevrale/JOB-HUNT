import Application from "../models/Application.js";
import { matchSkills } from "../ai/skillMatcher.js";

export const analyzeApplicationBasicAI = async (req, res) => {
  const application = await Application.findById(req.params.id).populate("job");

  if (!application) {
    return res.status(404).json({ message: "Application not found" });
  }

  // TEMP: use job description as baseline text
  // (Later frontend chatbot will send resume text)
const resumeText =
  req.body?.resumeText ||
  "javascript react html css node express mongodb";


  const jobText = application.job.description;

  const result = matchSkills(resumeText, jobText);

  res.json({
    applicationId: application._id,
    role: application.job.title,
    matchPercentage: result.matchPercentage,
    matchedSkills: result.matchedSkills,
    missingSkills: result.missingSkills,
    advice:
      result.missingSkills.length === 0
        ? "Good match for this role"
        : `Improve these skills: ${result.missingSkills.join(", ")}`,
  });
};
