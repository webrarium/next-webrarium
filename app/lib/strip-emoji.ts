// Leading emoji ("🙌 Виклики", "🤭Реалізація") read as noise in headings: strip them.
const LEADING = /^\s*(?:[\p{Extended_Pictographic}️‍]+\s*)+/u;

const TRAILING = /(?:\s*[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u20E3\uFE0F\u200D]+)+\s*$/u;
export const stripEmoji = (s: any) => (typeof s === "string" ? s.replace(LEADING, "").replace(TRAILING, "") : s);

// Walk a Storyblok story: clean every plain string field and the text of rich-text
// headings. Body text nodes (key "text" outside headings) are left untouched.
export function stripEmojiDeep<T>(val: T, inHeading = false): T {
  if (Array.isArray(val)) {
    let first = true;
    return val.map((v: any) => {
      const out = stripEmojiDeep(v, inHeading && first);
      if (v && typeof v === "object" && v.type === "text") first = false;
      return out;
    }) as any;
  }
  if (val && typeof val === "object") {
    const o: any = val;
    const heading = o.type === "heading";
    const out: any = {};
    for (const k of Object.keys(o)) {
      const v = o[k];
      if (typeof v === "string") {
        if (k === "text") out[k] = inHeading ? stripEmoji(v) : v;
        else if (/^(filename|url|cached_url|src|component|_uid|uuid|id|type|linktype|anchor|target|fieldtype|slug|full_slug|lang)$/.test(k)) out[k] = v;
        else out[k] = stripEmoji(v);
      } else out[k] = stripEmojiDeep(v, heading || (inHeading && k === "content"));
    }
    return out;
  }
  return val;
}
