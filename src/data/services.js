// Starter examples only. Verify current eligibility, fees and document rules
// on the relevant official government portal before publishing these checklists.
export const services = [
  {
    id: "pan",
    category: "Identity & Tax",
    name: "PAN Card Assistance",
    mr: "पॅन कार्ड सहाय्य",
    description: "New PAN application, correction and reprint assistance.",
    mrDescription: "नवीन पॅन अर्ज, दुरुस्ती आणि पुनर्मुद्रणासाठी सहाय्य.",
    documents: ["Proof of identity (as accepted by the official portal)", "Proof of address (as accepted by the official portal)", "Date of birth proof, if required", "Recent photograph and signature, if required"],
    documentsMr: ["अधिकृत पोर्टलवर मान्य ओळखपत्र", "अधिकृत पोर्टलवर मान्य पत्त्याचा पुरावा", "आवश्यक असल्यास जन्मतारखेचा पुरावा", "आवश्यक असल्यास अलीकडील फोटो व स्वाक्षरी"],
    note: "The accepted documents depend on the application type and current official rules."
  },
  {
    id: "income",
    category: "Certificates",
    name: "Income Certificate Assistance",
    mr: "उत्पन्न प्रमाणपत्र सहाय्य",
    description: "Help preparing and submitting an income certificate application.",
    mrDescription: "उत्पन्न प्रमाणपत्र अर्ज तयार करणे व सादर करण्यासाठी मदत.",
    documents: ["Applicant identity proof", "Address / residence proof", "Income proof or self-declaration, as applicable", "Ration card or family details, if requested", "Passport-size photograph, if requested"],
    documentsMr: ["अर्जदाराचे ओळखपत्र", "पत्ता / रहिवासी पुरावा", "लागू असल्यास उत्पन्नाचा पुरावा किंवा स्वयंघोषणापत्र", "मागणी केल्यास रेशन कार्ड किंवा कुटुंबाची माहिती", "मागणी केल्यास पासपोर्ट आकाराचा फोटो"],
    note: "Requirements vary by certificate type and local authority."
  },
  {
    id: "caste",
    category: "Certificates",
    name: "Caste Certificate Assistance",
    mr: "जात प्रमाणपत्र सहाय्य",
    description: "Guidance and document preparation for caste certificate applications.",
    mrDescription: "जात प्रमाणपत्र अर्जासाठी मार्गदर्शन व कागदपत्रांची तयारी.",
    documents: ["Applicant identity proof", "Residence proof", "Applicant / family caste evidence, as applicable", "School leaving certificate, if applicable", "Supporting family records requested by the authority"],
    documentsMr: ["अर्जदाराचे ओळखपत्र", "रहिवासी पुरावा", "लागू असल्यास अर्जदाराचा / कुटुंबाचा जात पुरावा", "लागू असल्यास शाळा सोडल्याचा दाखला", "संबंधित प्राधिकरणाने मागितलेली कुटुंबाची कागदपत्रे"],
    note: "The competent authority decides the final list of supporting evidence."
  },
  {
    id: "domicile",
    category: "Certificates",
    name: "Domicile Certificate Assistance",
    mr: "अधिवास प्रमाणपत्र सहाय्य",
    description: "Assistance with domicile / residence certificate applications.",
    mrDescription: "अधिवास / रहिवासी प्रमाणपत्र अर्जासाठी सहाय्य.",
    documents: ["Identity proof", "Residence proof", "Birth or school records, as applicable", "Parent / family residence evidence, if required"],
    documentsMr: ["ओळखपत्र", "रहिवासी पुरावा", "लागू असल्यास जन्म किंवा शाळेची कागदपत्रे", "आवश्यक असल्यास पालक / कुटुंबाच्या रहिवासाचा पुरावा"],
    note: "Exact proof requirements depend on the applicant and issuing authority."
  },
  {
    id: "scholarship",
    category: "Education",
    name: "Scholarship Form Assistance",
    mr: "शिष्यवृत्ती अर्ज सहाय्य",
    description: "Help with online scholarship forms and document preparation.",
    mrDescription: "ऑनलाइन शिष्यवृत्ती अर्ज व कागदपत्रांसाठी मदत.",
    documents: ["Student identity details", "Admission / bonafide certificate", "Previous examination marksheet", "Bank account details / passbook, if required", "Income / caste certificate, if applicable"],
    documentsMr: ["विद्यार्थ्याची ओळख माहिती", "प्रवेश / बोनाफाईड प्रमाणपत्र", "मागील परीक्षेची गुणपत्रिका", "आवश्यक असल्यास बँक खाते तपशील / पासबुक", "लागू असल्यास उत्पन्न / जात प्रमाणपत्र"],
    note: "The scholarship scheme determines the required documents."
  },
  {
    id: "exam",
    category: "Education",
    name: "Exam & Admission Forms",
    mr: "परीक्षा व प्रवेश अर्ज",
    description: "Online examination, admission and registration form assistance.",
    mrDescription: "ऑनलाइन परीक्षा, प्रवेश व नोंदणी अर्जासाठी सहाय्य.",
    documents: ["Applicant name and date of birth details", "Recent photograph", "Signature scan", "Educational marksheets / certificates", "Category certificate, if applicable"],
    documentsMr: ["अर्जदाराचे नाव व जन्मतारखेची माहिती", "अलीकडील फोटो", "स्वाक्षरीची स्कॅन प्रत", "शैक्षणिक गुणपत्रिका / प्रमाणपत्रे", "लागू असल्यास प्रवर्ग प्रमाणपत्र"],
    note: "Follow the current exam or institution notification."
  },
  {
    id: "job",
    category: "Employment",
    name: "Job Application Assistance",
    mr: "नोकरी अर्ज सहाय्य",
    description: "Online job application and resume upload assistance.",
    mrDescription: "ऑनलाइन नोकरी अर्ज व रेझ्युमे अपलोडसाठी सहाय्य.",
    documents: ["Updated resume", "Education certificates", "Identity and contact details", "Photograph / signature, if requested"],
    documentsMr: ["अद्ययावत रेझ्युमे", "शैक्षणिक प्रमाणपत्रे", "ओळख व संपर्क तपशील", "मागणी केल्यास फोटो / स्वाक्षरी"],
    note: "Only upload documents specifically requested by the employer or recruitment portal."
  },
  {
    id: "print",
    category: "Digital & Print",
    name: "Print / Scan / PDF Services",
    mr: "प्रिंट / स्कॅन / PDF सेवा",
    description: "Document printing, scanning, merging and basic PDF assistance.",
    mrDescription: "कागदपत्र प्रिंट, स्कॅन, एकत्र करणे व PDF सहाय्य.",
    documents: ["Upload the file to be printed or processed", "Mention paper size and number of copies, if relevant"],
    documentsMr: ["प्रिंट किंवा प्रक्रिया करायची फाइल अपलोड करा", "लागू असल्यास कागदाचा आकार व प्रतींची संख्या सांगा"],
    note: "Do not upload confidential documents unless required for the requested service."
  }
];