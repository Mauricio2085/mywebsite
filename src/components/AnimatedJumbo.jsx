export default function AnimatedJumbo({ children, delay = 0 }) {
  return (
    <div className="reveal h-full" style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
