import jokerHomepage from "@/assets/joker-homepage.png.asset.json";

const Index = () => {
  return (
    <main id="main-content" className="h-[100svh] w-full overflow-hidden bg-background">
      <img
        src={jokerHomepage.url}
        alt="Joker sitting in a vintage theatre"
        className="h-full w-full object-cover object-[68%_center]"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
    </main>
  );
};

export default Index;
