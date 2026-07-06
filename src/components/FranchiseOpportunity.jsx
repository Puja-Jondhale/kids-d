import React from "react";
import "./FranchiseOpportunity.css";
const steps = [
  {
    day: "DAY1",
    text: "Enquire with us and fix a meeting for franchise business",
  },
  {
    day: "DAY2",
    text: "Finalise your Preschool and Daycare location",
  },
  {
    day: "DAY22",
    text: "Sign up with Us",
  },
  {
    day: "DAY45",
    text: "Your Kidzee Preschool is operational",
  },
];
const blogData = [
  {
    id: 1,
    image: "/Blog.jpg",
    date: "2025-01-03",
    title:
      "Does a School Franchise Need to Own Premises? | A Guide for Franchise Owners",
    desc:
      "Discover if owning property is necessary for running a successful preschool franchise.",
  },
  {
    id: 2,
    image: "/kidzee_logo.svg",
    date: "2023-10-17",
    title: "Indoor Games for Kids to Boost Play",
    desc:
      "In a world where screens and technology often dominate, indoor games encourage creativity.",
  },
  {
    id: 3,
    image: "/students.png",
    date: "2023-10-17",
    title: "What is the Best Nursery Admission Age for Kids | Kidzee",
    desc:
      "Parenting is like a beautifully intricate dance, and choosing the right preschool matters.",
  },
];
const FranchiseOpportunity = () => {
  return (
    <>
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

              <button type="submit">Submit</button>
            </form>
          </div>

        </div>

        <div className="wave"></div>
      </section>
      <section className="about-section">
      <div className="about-container">

        {/* Left Side */}
        <div className="about-left">
          <h2 className="about-heading">About Us</h2>
        </div>

        {/* Right Side */}
        <div className="about-right">

          <div className="about-card">
            <h3 className="about-subheading">Kidzee Preschool</h3>

            <p className="about-text">
              Kidzee Preschool is a leading chain of preschools located in India
              and Nepal backed by Zee Learn Ltd. With more than two decades of
              experience in the preschool industry, Kidzee has nurtured more than
              1.5m+ Students throughout India. Being one of the largest
              preschools in India, Kidzee has 2,500+ centres in 600+ cities in
              India and Nepal.
            </p>
          </div>

          <div className="about-card">
            <h3 className="about-subheading">Kidzee Advantage</h3>

            <p className="about-text">
              Kidzee is a <strong>leader</strong> and a trendsetter in
              <strong> Early Childhood Care and Education (ECCE).</strong> Our
              business partners' passion and drive are vital for our brand's
              success.
            </p>

            <p className="about-text">
              Our Business Partners don't just take the name, they also take our
              <strong> pedagogy – PÉNTEMiND</strong>, guidelines to teach,
              prescribes books/plays to be followed and so on to the ground.
            </p>

            <p className="about-text">
              Starting a preschool requires strategic researching, planning,
              designing, and organising.
              <strong> Kidzee Professional Research</strong>, makes this journey
              easier and rewarding for all our Business Partners.
            </p>

            <p className="about-text">
              <strong>Secret to Success is Service and Support.</strong> We
              provide pre-opening and operational support apart from the regular
              support that is given additional to all systems and process.
            </p>
          </div>

        </div>

      </div>
    </section>
    <section className="steps-section">
      <div className="steps-container">

        <h2 className="steps-heading">
          Easy steps to partner with India's widely present preschool chain!
        </h2>

        <div className="steps-grid">
          {steps.map((item, index) => (
            <div className="step-card" key={index}>
              <h3>{item.day}</h3>

              <div className="line"></div>

              <p>{item.text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
    <section className="blogs-section">
      <div className="blogs-container">

        <h2 className="blogs-heading">Blogs</h2>

        <div className="blogs-grid">
          {blogData.map((blog) => (
            <div className="blog-card" key={blog.id}>

              <div className="blog-image">
                <img src={blog.image} alt={blog.title} />
              </div>

              <div className="blog-content">

                <span className="blog-date">
                  {blog.date}
                </span>

                <h3>{blog.title}</h3>

                <p>{blog.desc}</p>

                <button className="read-btn">
                  Read More
                </button>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
    </>
  );
};

export default FranchiseOpportunity;