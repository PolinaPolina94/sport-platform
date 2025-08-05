export const currentDate = new Intl.DateTimeFormat("en-En", {
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());
