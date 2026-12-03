export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-20 relative bg-[url('/images/background.png')] bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-black/70" />
      <div className="max-w-[1200px] mx-auto px-8 bg-black/90 p-[20px] rounded-[15px] z-[2] relative" 
      data-aos="zoom-in-right">
        <div className="max-w-[800px]">
          <p className="text-sky-blue text-lg font-semibold tracking-[2px] mb-4">
            Hi, my name is
          </p>
          <h1 className="text-5xl md:text-6xl leading-[1.1] mb-12">
            <span className="font-bold"> DENNIS CAYL</span>
            <br />
            <span className="hero-title-gradient">
              a Web Developer.
            </span>
          </h1>
          <p className="text-text-muted text-xl mb-10 max-w-[600px]">
            Crafting high-performance, visually stunning, and responsive
            digital experiences with clean layout architectures.
          </p>
          <a
            href="#projects"
            className="inline-block py-3 px-8 rounded font-semibold no-underline transition-all duration-300 bg-primary-blue text-text-main border border-primary-blue hover:bg-transparent hover:border-sky-blue hover:text-sky-blue hover:shadow-[0_0_15px_rgba(56,189,248,0.3)]"
          >
            View My Work
          </a>
        </div>
      </div>
    </section>
  );
}
