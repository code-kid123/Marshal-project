import Button from "./Button";

const Card = ({ title, image, description, price, cta = "Order Now" }) => {
  return (
    <article className="group rounded-2xl border border-white/12 bg-[#121212]/60 p-4 shadow-soft backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1">
      <div className="overflow-hidden rounded-2xl">
        <img src={image} alt={title} loading="lazy" className="h-60 w-full object-cover rounded-2xl" />
      </div>
      <div className="mt-4">
        <h3 className="font-heading text-xl text-white">{title}</h3>
        <p className="mt-2 text-sm text-gray-300">{description}</p>
        {price && <p className="mt-3 text-lg font-semibold text-accent">₦{price}</p>}
        <div className="mt-4 flex items-center justify-between gap-3">
          <Button variant="outline" className="w-full text-center">
            {cta}
          </Button>
        </div>
      </div>
    </article>
  );
};

export default Card;
