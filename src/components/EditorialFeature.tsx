import Image from "next/image";

export default function EditorialFeature() {
  return (
    <section className="w-full py-24 px-4 md:px-8 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Images - Asymmetrical Layout */}
        <div className="relative w-full lg:w-1/2 flex justify-center lg:justify-start">
          <div className="relative w-[90%] max-w-[500px] aspect-[3/4]">
            <Image
              src="/editorial-1.png"
              alt="Beautiful wedding couple"
              fill
              className="object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div className="absolute -bottom-10 -right-4 lg:-right-12 w-[60%] max-w-[300px] aspect-square border-4 border-background rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/editorial-2.png"
              alt="Wedding details"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Text Content */}
        <div className="w-full lg:w-1/2 mt-16 lg:mt-0 text-center lg:text-left">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Our Story
          </h2>
          <p className="font-sans text-lg text-muted-foreground mb-6 max-w-lg mx-auto lg:mx-0">
            We believe in keeping things simple, honest, and beautiful. Our goal is to capture your day exactly as it happens, focusing on the real moments and genuine emotions between you and your loved ones.
          </p>
          <p className="font-sans text-lg text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
            From the quiet morning preparations to the lively evening celebrations, we are there to document the memories you'll look back on forever.
          </p>

        </div>

      </div>
    </section>
  );
}
