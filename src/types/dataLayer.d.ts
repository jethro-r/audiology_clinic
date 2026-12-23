// Global type for `window.dataLayer`, the queue Google Tag Manager reads.
// Pages push plain objects carrying an `event` key to it; tags in a Tag
// Manager container trigger on those event names.

interface Window {
  dataLayer: Record<string, unknown>[];
}
