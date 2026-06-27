import SectionTitle from '../components/SectionTitle';
import PlantCard from '../components/PlantCard';
import { o2Plants } from '../data/plants';

function O2Plants() {
  return (
    <section id="o2-plants" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
      <SectionTitle
        eyebrow="Breathe easy"
        title="O₂ Plants"
        subtitle="Plants known for boosting indoor oxygen levels and purifying air."
      />
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {o2Plants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} />
        ))}
      </div>
    </section>
  );
}

export default O2Plants;
