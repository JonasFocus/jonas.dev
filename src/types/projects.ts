export type StacksProps = {
  name: string;
  Icon: React.ReactNode;
};

export type Project = {
  slug: string;
  shortTitle: string;
  tool: string;
  description: string;
  live?: string;
  githubLink?: string;
  imgUrl: string;
  stacks: StacksProps[];
  status: "Working" | "Building";
  about: string;
};
