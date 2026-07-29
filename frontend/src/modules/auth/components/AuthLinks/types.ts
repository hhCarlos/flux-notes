export type AuthPage =
  | 'login'
  | 'register'
  | 'forgot-password';

export type AuthLink = {
  id: AuthPage;
  to: string;
  label: string;
};

export type AuthLinksProps = {
  currentPage: AuthPage;
};
