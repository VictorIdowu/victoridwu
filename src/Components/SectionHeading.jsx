import Reveal from "./Reveal";
import SplitWords from "./SplitWords";

const SectionHeading = ({ index, eyebrow, title }) => (
  <div className="mb-10 flex flex-col gap-3 sm:mb-14">
    <Reveal as="p" className="eyebrow">
      {index && <span className="text-accent">{index} </span>}
      {eyebrow}
    </Reveal>
    <h2 className="section-title max-w-2xl">
      <SplitWords text={title} onView stagger={0.045} delay={0.05} />
    </h2>
  </div>
);

export default SectionHeading;
