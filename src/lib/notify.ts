/**
 * Success toast, with the toast library fetched on first use rather than shipped with the page.
 * The host (<LazyToaster /> in the root layout) is mounted once the browser is idle.
 */
export function notify(message: string, options?: { description?: string }) {
  void import("sonner").then(({ toast }) => toast.success(message, options));
}
