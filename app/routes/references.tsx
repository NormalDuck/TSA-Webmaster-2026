export default function References() {
  return (
    <div className="p-10">
      <div className="grid grid-cols-2 gap-5">
        <div className="p-4 bg-white/10 rounded-lg border border-white/20">
          <h2 className="text-2xl">Code Stack</h2> <br />
          This website uses React, Vite, and React Router. On top of that, we leverage TailwindCSS
          for utility-first styling and zustand for application state management. Some components
          leverage shadcn, composable, accessible component library. The website is deployed through
          cloudflare
        </div>
        <div className="p-4 bg-white/10 rounded-lg border border-white/20">
          <h2 className="text-2xl">Additional Libraries Used</h2> <br />
          <code>Framer Motion: </code> Animation library for creating animations easily in react
          <br />
          <code>Lucide Icons: </code> Free icons that are licensed under ISC and MIT license
          <br />
          <code>Tailwind Animate CSS: </code> Simple animations for Tailwind without the framer
          motion
          <br />
          <code>Canvas Confetti: </code> Simple library that provides confetti to enhance the
          gamified experience this website offers.
        </div>
      </div>
    </div>
  );
}
