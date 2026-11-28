type HomeWordmarkProps = {
  state?: "compact" | "expanding";
};

export function HomeWordmark({ state }: HomeWordmarkProps) {
  return (
    <span className="thu-home-wordmark" data-state={state ?? "full"}>
      <span className="thu-wordmark-word">
        <span className="thu-wordmark-initial">T</span>
        <span className="thu-wordmark-tail thu-wordmark-tail--one">he</span>
      </span>
      <span className="thu-wordmark-space">{"\u00a0"}</span>
      <span className="thu-wordmark-word">
        <span className="thu-wordmark-initial">H</span>
        <span className="thu-wordmark-tail thu-wordmark-tail--two">ollow</span>
      </span>
      <span className="thu-wordmark-space">{"\u00a0"}</span>
      <span className="thu-wordmark-word">
        <span className="thu-wordmark-initial">U</span>
        <span className="thu-wordmark-tail thu-wordmark-tail--three">nion</span>
      </span>
    </span>
  );
}
