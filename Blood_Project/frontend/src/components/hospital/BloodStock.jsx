
import BloodTypeCard from "../common/BloodTypeCard";

function BloodStock({ bloodStock }) {

  return (
    <section className="panel">

      <h2>Hospital Blood Bank</h2>

      <p>Current available blood inventory</p>

      <div className="blood-grid">

        {Object.entries(bloodStock).map(([group, quantity]) => (

          <BloodTypeCard
            key={group}
            bloodGroup={group}
            quantity={quantity}
            target={50}
          />

        ))}

      </div>

    </section>
  );
}

export default BloodStock;
