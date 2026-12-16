
import BloodStock from "./BloodStock";

function HospitalDashboard({ bloodStock }) {

  return (
    <div>

      <BloodStock bloodStock={bloodStock} />

    </div>
  );
}

export default HospitalDashboard;
