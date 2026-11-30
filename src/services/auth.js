import { ref } from 'vue';
 
const USERS_KEY = 'fieldlog_users';
const SESSION_KEY = 'fieldlog_session';
 
function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch {
    return [];
  }
}
 
function readSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}
 
export const currentUser = ref(readSession());
 
function saveSession(user) {
  const safeUser = {
    id: user.id,
    ime: user.ime,
    prezime: user.prezime,
    email: user.email
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
  currentUser.value = safeUser;
}
 
export function register(ime, prezime, email, lozinka) {
  const users = readUsers();
  const cleanEmail = email.trim().toLowerCase();
  if (users.some(u => u.email === cleanEmail)) {
    throw new Error('Ta e-adresa već je registrirana.');
  }
  const user = {
    id: Date.now(),
    ime: ime.trim(),
    prezime: prezime.trim(),
    email: cleanEmail,
    lozinka: lozinka
  };
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  saveSession(user);
}
 
export function login(email, lozinka) {
  const cleanEmail = email.trim().toLowerCase();
  const user = readUsers().find(
    u => u.email === cleanEmail && u.lozinka === lozinka
  );
  if (!user) throw new Error('Neispravna e-adresa ili lozinka.');
  saveSession(user);
}
 
export function updateProfile(ime, prezime, email) {
  if (!currentUser.value) throw new Error('Niste prijavljeni.');
  const users = readUsers();
  const cleanEmail = email.trim().toLowerCase();
  if (users.some(u => u.email === cleanEmail && u.id !== currentUser.value.id)) {
    throw new Error('E-adresa pripada drugom korisniku.');
  }
  const index = users.findIndex(u => u.id === currentUser.value.id);
  if (index === -1) throw new Error('Korisnički račun nije pronađen.');
  users[index].ime = ime.trim();
  users[index].prezime = prezime.trim();
  users[index].grad = grad.trim();
  users[index].email = cleanEmail;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  saveSession(users[index]);
}
 
export function logout() {
  localStorage.removeItem(SESSION_KEY);
  currentUser.value = null;
}
