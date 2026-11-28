import React from "react";

/** The opening of every inner page: which part of the system it is, its name, one paragraph. */
const PageHero = ({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  children?: React.ReactNode;
}) => (
  <section className="on-ink">
    <div className="sh-wrap pt-20 pb-16 md:pt-32 md:pb-24">
      <p className="sh-eyebrow sh-fade">{eyebrow}</p>
      <h1 className="sh-h1 mt-6 max-w-4xl sh-fade sh-fade--1">{title}</h1>
      <p className="sh-lede mt-8 sh-fade sh-fade--2">{lede}</p>
      {children && <div className="mt-10 flex flex-wrap gap-3 sh-fade sh-fade--3">{children}</div>}
    </div>
  </section>
);

export default PageHero;
