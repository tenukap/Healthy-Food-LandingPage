export default function BrandLogo({ tagline }) {
  return (
    <>
      <div className="brand-mark" aria-hidden="true">
        The
        <br />G
      </div>
      <div className="brand-name">
        The Goodness Kitchen<small>{tagline}</small>
      </div>
    </>
  );
}
