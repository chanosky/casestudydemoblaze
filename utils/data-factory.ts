export const generateUserData = () => {
  const timestamp = Date.now();
  return {
    name: `Test User ${timestamp}`,
    country: 'USA',
    city: 'New York',
    card: `4242-4242-4242-${timestamp.toString().slice(-4)}`,
    month: '12',
    year: '2025'
  };
};