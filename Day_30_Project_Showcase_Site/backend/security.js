const PROJECT_FIELDS = ["day", "title", "date", "description", "techStack", "github", "liveDemo"];

export function pickProjectFields(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return {};
  return Object.fromEntries(PROJECT_FIELDS.filter((field) => Object.hasOwn(input, field)).map((field) => [field, input[field]]));
}
