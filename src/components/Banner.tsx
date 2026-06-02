export const Banner = () => {
  return (
    <div className="overflow-hidden relative min-h-[10vh]">
      <div className="flex animate-scroll">
        <img
          src="/banners/banner-1.jpg"
          alt="Banner 1"
          className="w-screen h-50 object-cover rounded-xl px-1"
        />
        <img
          src="/banners/banner-1.jpg"
          alt="Banner 1"
          className="w-screen h-50 object-cover rounded-xl px-1"
        />
        <img
          src="/banners/banner-1.jpg"
          alt="Banner 1"
          className="w-screen h-50 object-cover rounded-xl px-1"
        />
      </div>
    </div>
  );
};
