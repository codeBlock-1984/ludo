export const greetUser = (name: string) => {
  const currentHour = new Date().getHours();

  if (currentHour < 12) return `Good morning ${name}`;

  if (currentHour < 17) return `Good afternoon ${name}`;

  if (currentHour < 20) return `Good evening ${name}`;

  if (currentHour < 24) return `Good night ${name}`;

  console.error('An error occurred computing greeting');

  return '--';
};
