import Reveal from "./Reveal";

const SectionHeading = ({ index, eyebrow, title }) => (
  <Reveal className="mb-10 flex flex-col gap-3 sm:mb-14">
    <p className="eyebrow">
      {index && <span className="text-accent">{index} </span>}
      {eyebrow}
    </p>
    <h2 className="section-title max-w-2xl">{title}</h2>
  </Reveal>
);

export default SectionHeading;
