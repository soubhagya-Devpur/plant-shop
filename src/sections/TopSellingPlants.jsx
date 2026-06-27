import SectionTitle from '../components/SectionTitle';
import PlantCard from '../components/PlantCard';
import { topSellingPlants } from '../data/plants';

function TopSellingPlants() {
  return (
    <section id="top-selling" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
      <SectionTitle
        eyebrow="Customer favorites"
        title="Top Selling Plants"
        subtitle="Our most-loved plants, trusted by thousands of happy homes."
      />
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {topSellingPlants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} />
        ))}
      </div>
    </section>
  );
}

export default TopSellingPlants;
