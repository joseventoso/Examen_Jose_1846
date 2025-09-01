import { runAsync, getAsync, allAsync } from './db.js';

export const createUser = async ({ username, passwordHash }) => {
  const res = await runAsync(
    `INSERT INTO users (username, password_hash) VALUES (?, ?)`,
    [username, passwordHash]
  );
  return { id: res.id, username };
};

export const findByUsername = (username) =>
  getAsync(`SELECT * FROM users WHERE username = ?`, [username]);

export const findById = (id) =>
  getAsync(`SELECT id, username, created_at FROM users WHERE id = ?`, [id]);

export const listUsers = () =>
  allAsync(`SELECT id, username, created_at FROM users ORDER BY id ASC`);
