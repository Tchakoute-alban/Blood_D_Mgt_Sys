
import { useState } from "react";

import DonorRegistration from "./components/donor/DonorRegistration";
import DonorDirectory from "./components/donor/DonorDirectory";
import HospitalDashboard from "./components/hospital/HospitalDashboard";

import "./App.css";

function App() {

  // Stores all registered donors
  const [donors, setDonors] = useState([]);

  // Stores the quantity of blood available for each group
  const [bloodStock, setBloodStock] = useState({
    "A+": 20,
    "A-": 10,
    "B+": 15,
    "B-": 8,
    "AB+": 5,
    "AB-": 3,
    "O+": 30,
    "O-": 6
  });

  // Controls which interface is displayed
  const [currentPage, setCurrentPage] = useState("register");

  // Adds a new donor
  function registerDonor(donor) {

    setDonors(previousDonors => [
      ...previousDonors,
      {
        ...donor,
        id: Date.now(),
        hasDonated: false
      }
    ]);

    // Open the donor directory after registration
    setCurrentPage("donors");
  }

   // Records a confirmed blood donation
   function recordDonation(donorId, quantity) {
     // Find the donor who is donating
     const donor = donors.find(item => item.id === donorId);

     // Check that the donor exists and the quantity is valid
     if (!donor || !Number.isInteger(quantity) || quantity <= 0) {
       return;
     }

     // Add the donated quantity to the donor's blood group
     setBloodStock(previousStock => ({
       ...previousStock,
       [donor.bloodGroup]:
         previousStock[donor.bloodGroup] + quantity
     }));

    // Mark this donor's donation as recorded
    setDonors(previousDonors =>
      previousDonors.map(item =>
        item.id === donorId
          ? { ...item, hasDonated: true }
          : item
      )
    );
  }

  return (
    <div className="app">

      <header className="app-header">
        <h1>BloodLink</h1>

        <nav>
          <button onClick={() => setCurrentPage("register")}>
            Register
          </button>

          <button onClick={() => setCurrentPage("donors")}>
            Donors
          </button>

          <button onClick={() => setCurrentPage("hospital")}>
            Hospital Blood Bank
          </button>
        </nav>
      </header>

      <main>

        {currentPage === "register" && (
          <DonorRegistration
            onRegister={registerDonor}
          />
        )}

        {currentPage === "donors" && (
          <DonorDirectory
            donors={donors}
            onRecordDonation={recordDonation}
          />
        )}

        {currentPage === "hospital" && (
          <HospitalDashboard
            bloodStock={bloodStock}
          />
        )}

      </main>

    </div>
  );
}

export default App;
