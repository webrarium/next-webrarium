/** [Ukrainian, English] */
export type B = [string, string];
/** Extra practical sections of a service page: who it's for, what drives the price, what to prepare, a tip and more FAQ. */
export type Depth = {
  /** "who it suits and who it doesn't" */
  fit: B;
  yes: B[];
  no: B[];
  /** title of the price table */
  cost: B;
  /** factor, cheaper when, dearer when: Ukrainian, then English */
  rows: [string, string, string, string, string, string][];
  prep: B[];
  tip: B;
  /** question, answer in Ukrainian, then English */
  faq: [string, string, string, string][];
};
