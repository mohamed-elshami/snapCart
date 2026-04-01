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
      className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-4 py-16"
    >
      <span className="sr-only">Loading</span>
      <div className="relative h-20 w-20 animate-snapcart-logo md:h-24 md:w-24">
        {/* eslint-disable-next-line @next/next/no-img-element -- loader must paint without optimizer delay */}
        <img
          src="/snapCartLogo.png"
          alt=""
          width={96}
          height={96}
          className="h-full w-full object-contain dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/snapCartLogoDark.png"
          alt=""
          width={96}
          height={96}
          className="hidden h-full w-full object-contain dark:block"
        />
      </div>
    </div>
  );
}
