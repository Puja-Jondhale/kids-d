import "./LocateUs.css";

const branches = [
  {
    name: "AEGIS FOUNDATION",
    address:
      "Dakshinpora, Post: Bobla Gobindapur, P.S Santipur, Dist Nadia, Vill: Bobla Dakshinpora, Near B.Ed College",
    phone: "6294923321",
  },
  {
    name: "ANKURUM ATELI MANDI",
    address:
      "Ward No 10, House No 831, Dist Mahendragarh, Ateli Mandi",
    phone: "9416906785",
  },
  {
    name: "ANKURUM SHAHUPURI",
    address:
      "S.No.401/3E/1 Azadnagar, Shahupuri, Dist Satara, Shahupuri, Near Azad Bakery",
    phone: "9960884870",
  },
   {
    name: "ANKURUM BADI",
    address:
      "Ward No. 05, Mahaveer Chhaya Colony, Tehsil Badi, Dist. Raisen, Badi",
    phone: "9977711888",
  },
  {
    name: "ANKURUM CHAMRAJNAGAR",
    address:
      "MIG 74, Housing Board Colony, Near Park, Chamarajanagar, District - Chamarajanagar",
    phone: "9880819444",
  },
  {
    name: "ANKURUM KARERA",
    address:
      "Near Mahila Bal Vikash, Karera, Non Operational",
    phone: "7875068344",
  },
  {
    name: "ANKURUM MINAKHAN",
    address:
      "Vill-Madari, Block-Minakhan, North 24 Pargana",
    phone: "9647430165",
  },
  {
    name: "ANKURUM MURTIZAPUR",
    address:
      "Plot No.33, Adarsh Colony, Station Area, Murtizapur, Dist Akola",
    phone: "9175505999",
  },
  {
    name: "ANKURUM NANGAL SIROHI",
    address:
      "Saraswati School, VPO Nangal Sirohi",
    phone: "7988508801",
  },
   {
    name: "ANKURUM PATHARGHATA",
    address:
      "New Town, Rajarhat - Dist. Patharghata, West Bengal",
    whatsapp: "7890377371",
    phone: "7890377371",
  },
  {
    name: "ANKURUM RAZOLE",
    address:
      "H.No. 7-86, Dr K.T. Rao Street, East Godavari, Razole, Near Sri Vanuvulamma Temple",
    whatsapp: "9885154355",
    phone: "9885154355",
  },
  {
    name: "ANKURUM VERAVAL",
    address:
      "Pitru Smriti, Srinathji Nagar, Water Tank Road, Dist. Gir Somnath, Veraval",
    whatsapp: "9426443099",
    phone: "9426443099",
  },
  {
    name: "ANKURUM VILLAGE THEUR",
    address:
      "GAT No.955, 1st Floor, Taluka Haveli, Pune Zila Parishad, Village Theur",
    whatsapp: "9890246224",
    phone: "9890246224",
  },
  {
    name: "ANKURUM YADAGIRI",
    address:
      "R/O Giridhar Nilaya, Near M.G School Station Area, Yadagiri",
    whatsapp: "8660723849",
    phone: "8660723849",
  },
  {
    name: "BHEL LINGAMPALLY",
    address:
      "MIG-647, Employees Co-op Housing Society Ltd, Lingampally, Hyderabad",
    whatsapp: "8096900505",
    phone: "8096900505",
  },
];
export default function LocateUs() {
  return (
    <div className="locate-page">

      <section className="locate-hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <p className="small-title">Find Your Nearest Branch</p>
            <h1>Locate Us</h1>
          </div>
        </div>
      </section>

      <section className="search-section">
        <input type="text" placeholder="India" />

        <select>
          <option>State/District</option>
        </select>

        <select>
          <option>Select City</option>
        </select>

        <input type="text" placeholder="Location" />
      </section>

      <section className="branch-section">
        {branches.map((item, index) => (
          <div className="branch-card" key={index}>

            <h3>{item.name}</h3>

            <p>{item.address}</p>

            <div className="contact">
              <span>📞 {item.phone}</span>
              <span>☎️ {item.phone}</span>
            </div>

            <div className="card-buttons">
              <button className="direction">
                Map Direction
              </button>

              <button className="enquiry">
                Enquire Now
              </button>
            </div>

          </div>
        ))}
      </section>

    </div>
  );
}