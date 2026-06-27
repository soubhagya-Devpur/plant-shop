import Button from './Button';

/**
 * plant: { id, name, tag, price, oldPrice, image }
 */
function PlantCard({ plant }) {
  const { name, tag, price, oldPrice, image } = plant;

  return (
    <div className="bg-white rounded-card shadow-card overflow-hidden flex flex-col group">
      <div className="aspect-square overflow-hidden bg-primary-light">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        {tag && (
          <span className="text-xs font-medium text-primary mb-1">{tag}</span>
        )}
        <h3 className="font-display text-base font-semibold text-ink">{name}</h3>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-ink font-semibold">₹{price}</span>
          {oldPrice && (
            <span className="text-muted text-sm line-through">₹{oldPrice}</span>
          )}
        </div>

        <Button variant="primary" className="mt-4 w-full text-sm py-2.5">
          Add to Cart
        </Button>
      </div>
    </div>
  );
}

export default PlantCard;
