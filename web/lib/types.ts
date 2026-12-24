/** Name, email and language of the signed-in user. */
export interface Account {
  name: string | null;
  email: string | null;
  /** Language of the account, or null if the user has not chosen one. */
  language: string | null;
}
