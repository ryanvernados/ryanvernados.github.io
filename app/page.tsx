import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-6 md:px-16">
      <p className="text-base">
        <span className="text-primary">guest@ryanvernados</span>
        <span>:</span>
        <span className="text-secondary">~</span>
        <span>$ </span>
        <span>Hello World!</span>
      </p>
    </main>
  );
}
