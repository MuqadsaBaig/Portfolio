// Prefixes public asset paths so the site also works when hosted under a
// sub-path, such as GitLab Pages (https://user.gitlab.io/project/).
export function asset(path) {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${String(path).replace(/^\//, '')}`;
}
