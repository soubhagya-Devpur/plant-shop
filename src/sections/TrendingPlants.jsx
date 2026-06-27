import SectionTitle from '../components/SectionTitle';
import PlantCard from '../components/PlantCard';
import { trendingPlants } from '../data/plants';

function TrendingPlants() {
  return (
    <section id="trending" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        eyebrow="Handpicked for you"
        title="Trending Plants"
        subtitle="The plants everyone's adding to their cart this week."
      />
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {trendingPlants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} />
        ))}
      </div>
    </section>
  );
}

export default TrendingPlants;
