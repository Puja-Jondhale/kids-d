import React from "react";
import "./FranchiseOpportunity.css";

const FranchiseOpportunity = () => {
  return (
    <section className="franchise-section">
      <div className="franchise-container">

        <div className="franchise-left">

          <h1>Franchise Opportunity</h1>

          <h3>Start your own Kidzee preschool today!</h3>

          <p>
            All you need is a 2000–3000 sq. feet space and an investment
            ₹15–16 lakhs*
          </p>

          <div className="franchise-box">

            <div className="franchise-card">
              <h2>2,500+</h2>
              <span>Centers</span>
            </div>

            <div className="franchise-card">
              <h2>600+</h2>
              <span>Cities</span>
            </div>

            <div className="franchise-card">
              <h2>20+</h2>
              <span>Years of Legacy</span>
            </div>

            <div className="franchise-card">
              <h2>20+</h2>
              <span>Million Student Enquire Now</span>
            </div>

          </div>

        </div>


        <div className="enquiry-card">

          <h2>Enquire Now</h2>

          <form>

            <input type="text" placeholder="First Name*" />

            <input type="text" placeholder="Last Name*" />

            <input type="email" placeholder="Email*" />

            <input type="text" placeholder="Mobile*" />

            <input type="text" placeholder="Pin Code*" />

            <div className="row">

              <input type="text" placeholder="State/District" />

              <input type="text" placeholder="City" />

            </div>

            <label className="check">
              <input type="checkbox" />
              I agree to the Privacy Policy and Terms.
            </label>

            <button>Submit</button>

          </form>

        </div>

      </div>

      <div className="wave"></div>

    </section>
  );
};

export default FranchiseOpportunity; 