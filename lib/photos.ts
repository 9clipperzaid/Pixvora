// Sample catalogue. Images are placeholders served by Lorem Picsum (picsum.photos);
// swap `src` for your own storage/CDN URLs when real content is ready.

export type Category = "Nature" | "Workspace" | "Animals" | "Food" | "People";
export type Orientation = "landscape" | "portrait" | "square";

export interface Photo {
  id: string;
  picsumId: number;
  title: string;
  author: string;
  category: Category;
  orientation: Orientation;
  tags: string[];
}

export const CATEGORIES: Category[] = ["Nature", "Workspace", "Animals", "Food", "People"];

export const photos: Photo[] = [
  { id: "coastal-pines", picsumId: 10, title: "Coastal pines", author: "Paul Jarvis", category: "Nature", orientation: "landscape", tags: ["coast", "pine trees", "sea"] },
  { id: "rocky-shoreline", picsumId: 16, title: "Rocky shoreline", author: "Paul Jarvis", category: "Nature", orientation: "portrait", tags: ["sea", "rocks", "calm"] },
  { id: "open-laptop", picsumId: 0, title: "Open laptop", author: "Alejandro Escamilla", category: "Workspace", orientation: "landscape", tags: ["laptop", "desk", "tech"] },
  { id: "pug-in-a-blanket", picsumId: 1025, title: "Pug in a blanket", author: "Matthew Wiebe", category: "Animals", orientation: "portrait", tags: ["dog", "pet", "cute"] },
  { id: "fresh-strawberries", picsumId: 1080, title: "Fresh strawberries", author: "veeterzy", category: "Food", orientation: "square", tags: ["fruit", "red", "fresh"] },
  { id: "summer-field", picsumId: 64, title: "Summer field", author: "Alexander Shustov", category: "People", orientation: "portrait", tags: ["portrait", "woman", "flowers"] },
  { id: "mountain-ridge", picsumId: 29, title: "Mountain ridge", author: "Go Wild", category: "Nature", orientation: "landscape", tags: ["mountains", "sky", "outdoor"] },
  { id: "desk-essentials", picsumId: 20, title: "Desk essentials", author: "Aleks Dorohovich", category: "Workspace", orientation: "square", tags: ["desk", "minimal", "flat lay"] },
  { id: "lioness", picsumId: 1074, title: "Lioness", author: "Samuel Scrimshaw", category: "Animals", orientation: "landscape", tags: ["lioness", "wildlife", "big cat"] },
  { id: "morning-coffee", picsumId: 431, title: "Morning coffee", author: "Carli Jean", category: "Food", orientation: "portrait", tags: ["coffee", "cafe", "morning"] },
  { id: "fjord-view", picsumId: 1015, title: "Fjord view", author: "Alexey Topolyanskiy", category: "Nature", orientation: "portrait", tags: ["fjord", "cliffs", "landscape"] },
  { id: "canoe-trip", picsumId: 1011, title: "Canoe trip", author: "Roberto Nickson", category: "People", orientation: "landscape", tags: ["canoe", "lake", "adventure"] },
  { id: "cafe-workspace", picsumId: 48, title: "Café workspace", author: "Luke Chesser", category: "Workspace", orientation: "portrait", tags: ["laptop", "work", "cafe"] },
  { id: "deer-in-the-woods", picsumId: 1003, title: "Deer in the woods", author: "E+N Photographies", category: "Animals", orientation: "portrait", tags: ["deer", "forest", "wildlife"] },
  { id: "garden-harvest", picsumId: 292, title: "Garden harvest", author: "Webvilla", category: "Food", orientation: "landscape", tags: ["vegetables", "healthy", "kitchen"] },
  { id: "winter-camp", picsumId: 1036, title: "Winter camp", author: "Wolfgang Lutz", category: "Nature", orientation: "square", tags: ["snow", "tents", "mountains"] },
  { id: "golden-hour", picsumId: 65, title: "Golden hour", author: "Alexander Shustov", category: "People", orientation: "square", tags: ["sunset", "woman", "field"] },
  { id: "laptop-on-wood", picsumId: 9, title: "Laptop on wood", author: "Alejandro Escamilla", category: "Workspace", orientation: "landscape", tags: ["laptop", "wood", "desk"] },
  { id: "cozy-companion", picsumId: 1062, title: "Cozy companion", author: "Matthew Wiebe", category: "Animals", orientation: "square", tags: ["dog", "blanket", "home"] },
  { id: "golden-honey", picsumId: 312, title: "Golden honey", author: "Sonja Langford", category: "Food", orientation: "portrait", tags: ["honey", "sweet", "jar"] },
  { id: "waterfall", picsumId: 1039, title: "Waterfall", author: "Andrew Coelho", category: "Nature", orientation: "portrait", tags: ["waterfall", "water", "rocks"] },
  { id: "by-the-sea", picsumId: 1005, title: "By the sea", author: "Matthew Wiebe", category: "People", orientation: "portrait", tags: ["man", "coast", "autumn"] },
  { id: "walrus", picsumId: 1084, title: "Walrus", author: "Jay Ruzesky", category: "Animals", orientation: "landscape", tags: ["walrus", "arctic", "wildlife"] },
  { id: "park-path", picsumId: 17, title: "Park path", author: "Paul Jarvis", category: "Nature", orientation: "landscape", tags: ["path", "trees", "summer"] },
];

const SIZE: Record<Orientation, [number, number]> = {
  landscape: [1200, 800],
  portrait: [800, 1100],
  square: [1000, 1000],
};

export function dims(p: Photo, scale = 1): { width: number; height: number } {
  const [w, h] = SIZE[p.orientation];
  return { width: Math.round(w * scale), height: Math.round(h * scale) };
}

export function src(p: Photo, scale = 1): string {
  const { width, height } = dims(p, scale);
  return `https://picsum.photos/id/${p.picsumId}/${width}/${height}`;
}

export function getPhoto(id: string): Photo | undefined {
  return photos.find((p) => p.id === id);
}

export function related(p: Photo, n = 4): Photo[] {
  return photos.filter((x) => x.category === p.category && x.id !== p.id).slice(0, n);
}
