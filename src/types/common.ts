import type { ComponentType, SVGProps } from "react";

export type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export type SvgType = {
  className?: string;
  color?: string;
};

type SkillIcon = ComponentType<SVGProps<SVGSVGElement>>;

export type Skill = {
  name: string;
  icon: SkillIcon;
};
