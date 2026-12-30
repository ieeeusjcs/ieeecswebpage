export default function Section({ id, className = '', children }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line py-10 md:py-14">
      <div className={`mx-auto max-w-[62rem] px-5 ${className}`}>{children}</div>
    </section>
  );
}
