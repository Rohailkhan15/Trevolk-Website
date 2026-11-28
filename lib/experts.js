/*
 * "Meet our experts" on the home page. PLACEHOLDERS: Rohail will send the real
 * names and expertise. Fill in name, role and skills, add a photo path in
 * `photo` (for example "/team/rohail.jpg" in /public/team) and set
 * placeholder to false. Up to six people.
 */
export const experts = Array.from({ length: 6 }, (_, i) => ({
  name: `Muhammad Musa ${String(i + 1).padStart(2, "0")}`,
  skills: ["RAG", "AI Automations"],
  photo: null,
  placeholder: false,
},
{
  name: `Ishmal Khalid ${String(i + 1).padStart(2, "0")}`,
  skills: ["Automations", "Web Development", "Marketing"],
  photo: null,
  placeholder: false,
},
{
  name: `Rohail Khan Shinwari ${String(i + 1).padStart(2, "0")}`,
  skills: ["Business Strategy", "Automations", "Web Development"],
  photo: null,
  placeholder: false,
},
{
  name: `Abdul Rehman ${String(i + 1).padStart(2, "0")}`,
  skills: ["App development", "Web Development"],
  photo: null,
  placeholder: false,
},
{
  name: `Muhammad Ayan ${String(i + 1).padStart(2, "0")}`,
  skills: ["AI Automations", "Cybersecurity"],
  photo: null,
  placeholder: false,
},
{
  name: `Muhib Ur Rehman ${String(i + 1).padStart(2, "0")}`,
  skills: ["Python Developer", "Model Training"],
  photo: null,
  placeholder: false,
}));
