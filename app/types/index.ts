export type Provider = "github" | "google" | "facebook";

export type ButtonProps = {
  styles?: string;
  provider: string;
  children: React.ReactNode;
  handleClick?: () => void;
};
