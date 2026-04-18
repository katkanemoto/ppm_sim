export async function loadProgramMap() {
  const res = await fetch("/data/program-map.json");
  if (!res.ok) {
    throw new Error("Failed to load /data/program-map.json");
  }
  return res.json();
}

export async function loadCourseDetail(courseId) {
  const res = await fetch(`/data/courses/${courseId}.json`);
  if (!res.ok) {
    throw new Error(`Failed to load /data/courses/${courseId}.json`);
  }
  return res.json();
}

export async function loadChoiceDetail(choiceId) {
  const res = await fetch(`/data/choices/${choiceId}.json`);
  if (!res.ok) {
    throw new Error(`Failed to load /data/choices/${choiceId}.json`);
  }
  return res.json();
}

export async function loadMilestoneDetail(milestoneId) {
  const res = await fetch(`/data/milestones/${milestoneId}.json`);
  if (!res.ok) {
    throw new Error(`Failed to load /data/milestones/${milestoneId}.json`);
  }
  return res.json();
}