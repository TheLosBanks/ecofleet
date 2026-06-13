// Real EcoFleet logo (pulled from ecofleetusa.com): blue+orange vortex mark
// + ECOFLEET wordmark. Dark version for light backgrounds, white for dark.
export default function Logo({ light = false, className = "h-9" }: { light?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={light ? "/logo-white.png" : "/logo-dark.png"}
      alt="EcoFleet"
      className={`${className} w-auto`}
    />
  );
}
