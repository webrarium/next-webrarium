/** Any button on the page can open the Cal.com booking window that lives in CalBlock. */
export const OPEN_CAL = "webrarium:open-cal";
export const openCal = () => window.dispatchEvent(new Event(OPEN_CAL));
