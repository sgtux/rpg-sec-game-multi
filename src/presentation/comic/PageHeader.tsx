import type { Ref } from 'react';

interface Props {
  tag: string;
  week: number;
  title: string;
  titleRef?: Ref<HTMLHeadingElement>;
}

export function PageHeader({ tag, week, title, titleRef }: Props) {
  return (
    <>
      <div className="page-meta"><span>{tag}</span><span>Semana {week}</span></div>
      <h2 ref={titleRef} tabIndex={titleRef ? -1 : undefined}>{title}</h2>
    </>
  );
}
