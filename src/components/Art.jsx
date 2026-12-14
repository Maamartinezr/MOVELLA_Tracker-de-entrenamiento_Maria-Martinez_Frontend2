const illustrations = {
  "pilates-mermaid": "/illustrations/pilates-mermaid.webp",
  "pilates-bird-dog": "/illustrations/pilates-bird-dog.webp",
  "pilates-bridge": "/illustrations/pilates-bridge.webp",
  "calisthenics-pushup": "/illustrations/calisthenics-pushup.webp",
  "calisthenics-lunge": "/illustrations/calisthenics-lunge.webp",
  "calisthenics-fold": "/illustrations/calisthenics-fold.webp",
};
export function Art({
  pose = "pilates-mermaid",
  className = "",
  priority = false,
}) {
  return (
    <img
      className={"movement-art " + className}
      src={illustrations[pose] || illustrations["pilates-mermaid"]}
      alt=""
      aria-hidden="true"
      width="1536"
      height="1024"
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable="false"
    />
  );
}
