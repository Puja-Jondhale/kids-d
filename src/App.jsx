import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Hero from "./components/Hero";
import Admission from "./components/Admission";
import AboutUs from "./components/AboutUs";
import Advantage from "./components/Advantage";
import AwardsSection from "./components/AwardsSection";
import Gallery from "./components/Gallery";
import WhyChoose from "./components/WhyChoose";
import Programmes from "./components/Programmes";
import DayCare from "./components/DayCare";
import FAQs from "./components/FAQs";
import Pentemind from "./components/Pentemind";
import Legacy from "./components/Legacy";
import KidzeeAdvantages from "./components/KidzeeAdvantages";
import VisionMission from "./components/VisionMission";
import AwardsandRecognition from "./components/AwardsandRecognition";
import Playgroup from "./components/Playgroup";
import Nursery from "./components/Nursery";
import Kindergarten from "./components/Kindergarten";
import TeacherTrainingProgramme from "./components/TeacherTrainingProgramme";
import DayCares from "./components/DayCares";
import FranchiseOpportunity from "./components/FranchiseOpportunity";
import LocateUs from "./components/LocateUs";
import "./AppMain.css";

function Home() {
  return (
    <>
      <Hero />
      <Admission />
      <AboutUs />
      <Advantage />
      <AwardsSection />
      <Gallery />
      <WhyChoose />
      <Programmes />
      <DayCare />
      <FAQs />
    </>
  );
}

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/legacy" element={<Legacy />} />
        <Route path="/pentemind" element={<Pentemind />} />
        <Route path="/kidzeeadvantage" element={<KidzeeAdvantages />} />
        <Route path="/visionmission" element={<VisionMission />} />
        <Route path="/awardsandrecognition" element={<AwardsandRecognition />} />
        <Route path="/playgroup" element={<Playgroup />} />
        <Route path="/nursery" element={<Nursery />} />
        <Route path="/kindergarten" element={<Kindergarten />} />
        <Route path="/teachertrainingprogramme" element={<TeacherTrainingProgramme />} />
        <Route path="/daycares" element={<DayCares />} />
        <Route path="/franchiseopportunity" element={<FranchiseOpportunity />} />
        <Route path="/locateus" element={<LocateUs />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;