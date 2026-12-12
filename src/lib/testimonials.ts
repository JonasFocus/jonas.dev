export type Testimonial = {
  id: number;
  name: string;
  role: string;
  text: string;
  avatar?: string; // your own photo URL or /public path. Leave out for a generated one
  seed?: string; // change this to get a different generated avatar for the same name
  link?: string; // makes the whole card clickable
};

// Try: notionists, lorelei, adventurer, thumbs, bottts-neutral, fun-emoji
const AVATAR_STYLE = "notionists";

export const getAvatar = (item: Testimonial) =>
  item.avatar ??
  `https://api.dicebear.com/9.x/${AVATAR_STYLE}/png?seed=${encodeURIComponent(
    item.seed ?? item.name,
  )}&size=96&backgroundColor=ffffff`;

export const testimonials: Testimonial[] = [];
