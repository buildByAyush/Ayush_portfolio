import React, { useState } from 'react';
import { X, Download, FileText, Check } from 'lucide-react';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle } from 'docx';
import { PERSONAL_INFO, EDUCATION, FEATURED_PROJECTS, CERTIFICATIONS, SKILL_CATEGORIES } from '@/constants/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handleDownload = async () => {
    setDownloaded(true);

    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            text: PERSONAL_INFO.fullName.toUpperCase(),
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
          }),

          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun(`${PERSONAL_INFO.location} | ${PERSONAL_INFO.email}`)
            ]
          }),
          new Paragraph({ text: "" }),
          
          new Paragraph({
            text: "PROFESSIONAL SUMMARY",
            heading: HeadingLevel.HEADING_2,
            border: {
              bottom: { color: "auto", space: 1, style: BorderStyle.SINGLE, size: 6 },
            },
          }),
          new Paragraph({
            children: [
              new TextRun(PERSONAL_INFO.extendedBio)
            ]
          }),
          new Paragraph({ text: "" }),

          new Paragraph({
            text: "EDUCATION",
            heading: HeadingLevel.HEADING_2,
            border: {
              bottom: { color: "auto", space: 1, style: BorderStyle.SINGLE, size: 6 },
            },
          }),
          ...EDUCATION.flatMap((edu, idx) => [
            new Paragraph({
              children: [
                new TextRun({ text: edu.institution, bold: true }),
              ]
            }),
            new Paragraph({
              children: [
                new TextRun({ text: `${edu.degree} | ${edu.period}`, italics: true }),
              ]
            }),
            ...(edu.expectedGraduation ? [
              new Paragraph({
                children: [
                  new TextRun(edu.expectedGraduation),
                ]
              })
            ] : []),
            new Paragraph({
              children: [
                new TextRun(edu.score),
              ]
            }),
            ...(idx < EDUCATION.length - 1 ? [new Paragraph({ text: "" })] : [])
          ]),
          new Paragraph({ text: "" }),

          new Paragraph({
            text: "PROJECTS",
            heading: HeadingLevel.HEADING_2,
            border: {
              bottom: { color: "auto", space: 1, style: BorderStyle.SINGLE, size: 6 },
            },
          }),
          ...FEATURED_PROJECTS.flatMap((proj, idx) => [
            new Paragraph({
              children: [
                new TextRun({ text: proj.title, bold: true }),
              ]
            }),
            new Paragraph({
              children: [
                new TextRun({ text: proj.subtitle, italics: true }),
              ]
            }),
            ...(proj.architecture || []).map(arch => new Paragraph({ text: `• ${arch}` })),
            new Paragraph({
              children: [
                new TextRun({ text: "Technologies / Tools Used : ", bold: true }),
                new TextRun(proj.technologies.join(", ")),
              ]
            }),
            ...(idx < FEATURED_PROJECTS.length - 1 ? [new Paragraph({ text: "" })] : [])
          ]),
          new Paragraph({ text: "" }),

          new Paragraph({
            text: "CERTIFICATIONS",
            heading: HeadingLevel.HEADING_2,
            border: {
              bottom: { color: "auto", space: 1, style: BorderStyle.SINGLE, size: 6 },
            },
          }),
          ...CERTIFICATIONS.map(cert => 
            new Paragraph({
              children: [
                new TextRun({ text: cert.name, bold: true }),
                new TextRun(` | ${cert.issuer} (${cert.date})`)
              ]
            })
          ),
          new Paragraph({ text: "" }),

          new Paragraph({
            text: "SKILLS",
            heading: HeadingLevel.HEADING_2,
            border: {
              bottom: { color: "auto", space: 1, style: BorderStyle.SINGLE, size: 6 },
            },
          }),
          ...SKILL_CATEGORIES.map(category => 
            new Paragraph({
              children: [
                new TextRun({ text: `${category.name} : `, bold: true }),
                new TextRun(category.items.map(i => i.name).join(", ")),
              ]
            })
          ),
        ]
      }]
    });

    const blob = await Packer.toBlob(doc);
    const element = document.createElement("a");
    element.href = URL.createObjectURL(blob);
    element.download = `${PERSONAL_INFO.fullName.replace(/\s+/g, '_')}_Resume.docx`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white border border-gray-200 w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50 dark:bg-gray-900">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-gray-900 dark:text-white" />
            <h2 className="text-xl font-bold font-heading text-gray-900 dark:text-white">
              Resume Preview
            </h2>
          </div>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Resume Document Content */}
        <div className="p-8 sm:p-12 overflow-y-auto bg-white text-gray-900 font-sans">
          <div className="max-w-3xl mx-auto space-y-6">
            
            {/* Resume Header */}
            <div className="text-center space-y-1 pb-4 border-b-2 border-gray-900">
              <h1 className="text-3xl font-bold uppercase tracking-wider text-black">
                {PERSONAL_INFO.fullName}
              </h1>
              <p className="text-sm text-gray-700 font-medium">
                {PERSONAL_INFO.location} <span className="mx-1">•</span> {PERSONAL_INFO.email}
              </p>
            </div>

            {/* Professional Summary */}
            <div className="space-y-2">
              <h2 className="text-[13px] font-bold uppercase tracking-widest text-black border-b border-black pb-1 mb-2">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-sm leading-relaxed text-gray-800 text-justify whitespace-pre-line">
                {PERSONAL_INFO.extendedBio}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-[13px] font-bold uppercase tracking-widest text-black border-b border-black pb-1 mb-2">
                EDUCATION
              </h2>
              
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="text-sm">
                  <div className="flex justify-between items-baseline font-bold text-black">
                    <h3>{edu.institution}</h3>
                    <span className="font-normal">{edu.period}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline italic text-gray-800">
                    <p>{edu.degree}</p>
                    {edu.expectedGraduation && <p className="font-normal not-italic mt-1 sm:mt-0">{edu.expectedGraduation}</p>}
                  </div>
                  <p className="text-gray-800 mt-0.5">{edu.score}</p>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="space-y-4">
              <h2 className="text-[13px] font-bold uppercase tracking-widest text-black border-b border-black pb-1 mb-2">
                PROJECTS
              </h2>

              {FEATURED_PROJECTS.map((proj, idx) => (
                <div key={proj.id} className="text-sm">
                  <div className="flex justify-between items-baseline font-bold text-black">
                    <h3>{proj.title}</h3>
                  </div>
                  <div className="italic text-gray-800 mb-1">
                    <p>{proj.subtitle}</p>
                  </div>
                  <ul className="list-disc list-outside text-gray-800 space-y-1 ml-4 mb-2 text-justify">
                    {(proj.architecture || []).map((arch, aIdx) => (
                      <li key={aIdx}>{arch}</li>
                    ))}
                  </ul>
                  <p className="text-black font-semibold text-[13px]">
                    Technologies / Tools Used : <span className="font-normal text-gray-800">{proj.technologies.join(", ")}</span>
                  </p>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="space-y-3">
              <h2 className="text-[13px] font-bold uppercase tracking-widest text-black border-b border-black pb-1 mb-2">
                CERTIFICATIONS
              </h2>
              <ul className="list-disc list-outside text-gray-800 space-y-1 ml-4 mb-2 text-justify text-sm">
                {CERTIFICATIONS.map(cert => (
                  <li key={cert.id}>
                    <span className="font-bold text-black">{cert.name}</span>
                    <span className="text-gray-800"> | {cert.issuer} ({cert.date})</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <h2 className="text-[13px] font-bold uppercase tracking-widest text-black border-b border-black pb-1 mb-2">
                SKILLS
              </h2>
              <div className="text-sm text-gray-800 grid grid-cols-1 gap-1.5 leading-relaxed">
                {SKILL_CATEGORIES.map((category, idx) => (
                  <div key={idx}>
                    <span className="font-bold text-black">{category.name} :</span> {category.items.map(i => i.name).join(", ")}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Footer Action */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50 dark:bg-gray-900">
          <span className="text-xs text-gray-500 dark:text-gray-400">Standard Resume Format</span>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 active:scale-95 transition-all"
          >
            {downloaded ? <Check className="w-4 h-4 text-emerald-500" /> : <Download className="w-4 h-4" />}
            <span>{downloaded ? 'Downloaded!' : 'Download Resume'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
