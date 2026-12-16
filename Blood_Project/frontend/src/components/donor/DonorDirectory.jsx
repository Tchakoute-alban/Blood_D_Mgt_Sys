
import { useState } from "react";

function DonorDirectory({ donors, onRecordDonation }) {

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDonor, setSelectedDonor] = useState(null);
  const [units, setUnits] = useState(1);

  // Search donors by name or town
  const filteredDonors = donors.filter(donor =>
    donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donor.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
  donor.bloodGroup.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDonation(event) {
    event.preventDefault();

    if (units < 1) return;

    onRecordDonation(selectedDonor.id, Number(units));

    setSelectedDonor(null);
    setUnits(1);
  }

  return (
    <section className="panel">

      <h2>Registered Donors</h2>

      <input
        type="search"
        placeholder="Search by donor name or town..."
        value={searchTerm}
        onChange={event => setSearchTerm(event.target.value)}
      />

      <p>Total donors: {donors.length}</p>

      {filteredDonors.length === 0 ? (
        <p>No donors found.</p>
      ) : (
        <div className="donor-list">

          {filteredDonors.map(donor => (

            <article className="donor-card" key={donor.id}>

              <h3>{donor.name}</h3>

              <p>Town: {donor.location}</p>

              <p>Blood group: <strong>{donor.bloodGroup}</strong></p>

              <p>Phone: {donor.phone}</p>

              <p>Availability: {donor.availability}</p>

              <button
                type="button"
                onClick={() => setSelectedDonor(donor)}
              >
                🩸 Record donation
              </button>

              {selectedDonor?.id === donor.id && (

                <form onSubmit={handleDonation}>

                  <label>Confirmed units collected</label>

                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={units}
                    onChange={event => setUnits(event.target.value)}
                    required
                  />

                  <button type="submit">
                    Confirm donation
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedDonor(null)}
                  >
                    Cancel
                  </button>

                </form>

              )}

            </article>

          ))}

        </div>
      )}

    </section>
  );
}

export default DonorDirectory;
