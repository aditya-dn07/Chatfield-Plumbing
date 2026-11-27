import { getImageProps, type ImageProps } from "next/image";

// These images need native loading and responsive optimisation, but no loading
// state, blur placeholder or JavaScript event handlers during hydration.
export function ResponsiveImage({ preload, ...input }: Omit<ImageProps, "placeholder" | "onLoad" | "onError" | "onLoadingComplete">) {
  const { props } = getImageProps({
    ...input,
    loading: preload ? "eager" : input.loading,
    fetchPriority: preload ? "high" : input.fetchPriority,
  });
  // eslint-disable-next-line @next/next/no-img-element -- Official getImageProps preserves Next's responsive optimisation without client state.
  return <img {...props} />;
}
