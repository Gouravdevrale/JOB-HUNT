// import fs from "fs";
// import { createRequire } from "module";

// const require = createRequire(import.meta.url);
// const pdfModule = require("pdf-parse");

// // handle different export styles safely
// const pdfParse = pdfModule.default || pdfModule;

// const extractTextFromPDF = async (filePath) => {
//   if (!filePath) {
//     throw new Error("Resume file path is missing");
//   }

//   const dataBuffer = fs.readFileSync(filePath);
//   const data = await pdfParse(dataBuffer);
//   return data.text;
// };

// export default extractTextFromPDF;
