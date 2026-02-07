/**
 * Validates a deployment slug against platform requirements:
 * - 5-50 characters
 * - Only letters, numbers, and hyphens
 * - No spaces
 */
export function isValidSlug(slug: string): boolean {
  if (!slug || slug.length < 5 || slug.length > 50) {
    return false;
  }
  return /^[a-zA-Z0-9-]+$/.test(slug);
}

/**
 * Generates a compliant slug from a display name
 * by removing invalid characters and ensuring length constraints
 */
export function generateCompliantSlug(displayName: string): string {
  // Convert to lowercase, replace spaces and invalid chars with hyphens
  let slug = displayName
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-') // collapse multiple hyphens
    .replace(/^-|-$/g, ''); // trim leading/trailing hyphens
  
  // Ensure minimum length
  if (slug.length < 5) {
    slug = slug.padEnd(5, '-');
  }
  
  // Ensure maximum length
  if (slug.length > 50) {
    slug = slug.substring(0, 50).replace(/-+$/, '');
  }
  
  return slug;
}

/**
 * Extracts the subdomain/slug from a hostname
 */
export function extractSlugFromHostname(hostname: string): string | null {
  const icMatch = hostname.match(/^([^.]+)\.(ic0\.app|icp0\.io)$/);
  return icMatch ? icMatch[1] : null;
}
