export const saveSession = (data: { role: string; mobile: string }) => {
  localStorage.setItem('session', JSON.stringify(data));
};

export const getSession = () => {
  const session = localStorage.getItem('session');
  return session ? JSON.parse(session) : null;
};