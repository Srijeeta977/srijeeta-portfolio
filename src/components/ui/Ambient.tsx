/** Fixed, decorative blue ambience behind the whole page. Transform-only animation; hidden from assistive tech. */
export function Ambient() {
  return (
    <div aria-hidden className="ambient">
      <span className="orb orb-a" />
      <span className="orb orb-b" />
      <span className="orb orb-c" />
    </div>
  );
}
