/**
 * Curated context for public GitHub repositories.
 *
 * The repository list itself is always fetched live from the GitHub API — this
 * file never invents a repository. It only supplies the author's own
 * description for repositories whose GitHub `description` field is empty, and
 * an optional focus line and ordering weight so the most relevant work leads.
 *
 * A description written here is clearly the author's, not GitHub's: the UI
 * labels it as such. Adding a description on GitHub itself is still better,
 * because it also helps anyone browsing the profile directly.
 */
export interface RepositoryNote {
  /** Shown only when the GitHub API returns no description. */
  readonly description?: string;
  /** Short technical framing, shown alongside the description. */
  readonly focus?: readonly string[];
  /** Higher sorts first. Repositories with no note default to 0. */
  readonly weight?: number;
}

export const repositoryNotes: Readonly<Record<string, RepositoryNote>> = {
  QR_Issue_Detection: {
    // GitHub already carries a description for this one, so none is set here.
    focus: ['Native C++', 'OpenCV', 'JNI', 'ML Kit'],
    weight: 30,
  },
  AnySave: {
    description:
      'Video downloader for Android and web that saves from any source, splitting each download across up to 32 parallel connections to keep large files fast.',
    focus: ['Kotlin', 'Python', 'React', 'Android + Web'],
    weight: 20,
  },
  Travel_Bro: {
    description:
      'AI travel planning platform that builds an end-to-end itinerary — stays, hotels, activities and adventures — rather than returning a list of options to assemble by hand.',
    focus: ['React', 'AI planning', 'Itinerary'],
    weight: 10,
  },
};

export function noteFor(name: string): RepositoryNote | undefined {
  return repositoryNotes[name];
}
