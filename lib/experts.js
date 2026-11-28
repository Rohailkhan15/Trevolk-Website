/*
 * "Meet our experts" on the home page. PLACEHOLDERS: Rohail will send the real
 * names and expertise. Fill in name, role and skills, add a photo path in
 * `photo` (for example "/team/rohail.jpg" in /public/team) and set
 * placeholder to false. Up to six people.
 */
export const experts = Array.from({ length: 6 }, (_, i) => ({
  name: `Expert name ${String(i + 1).padStart(2, "0")}`,
  role: "Expertise coming soon",
  skills: ["Skill", "Skill"],
  photo: null,
  placeholder: true,
}));
