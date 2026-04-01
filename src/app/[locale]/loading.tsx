/**
 * In-layout loader (not fixed fullscreen) so it does not stack with
 * RouteLoadingOverlay and header/footer stay usable while segments load.
 */
export default function LocaleSegmentLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="flex h-dvh w-full flex-col items-center justify-center gap-4 py-16"
    >
      <span className="sr-only">Loading</span>
      <div className="relative h-48 w-48 animate-snapcart-logo">
        {/* eslint-disable-next-line @next/next/no-img-element -- loader must paint without optimizer delay */}
        <img
          src="/snapCartLogo.png"
          alt=""
          width={192}
          height={192}
          className="h-full w-full object-contain dark:hidden rounded-2xl"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/snapCartLogoDark.png"
          alt=""
          width={192}
          height={192}
          className="hidden h-full w-full object-contain dark:block rounded-2xl"
        />
      </div>
    </div>
  );
}
