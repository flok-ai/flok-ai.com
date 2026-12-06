const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

export function formatBlogDate (date: string) {
  return dateFormatter.format(new Date(date));
}
