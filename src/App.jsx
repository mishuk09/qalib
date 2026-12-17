import { Route, Routes } from "react-router-dom";
import BigFive from "./components/users/BigFive";
import BigFiveData from "./components/users/BigFiveData";
import DreamTeam from "./components/users/Dreamteam";
import DreamTeamData from "./components/users/DreamTeamData";
import MyCohort from "./components/users/MyCohort";
import MyConnection from "./components/users/Myconnection";
import ProfileCard from "./components/users/ProfileCard";
import Qeqprofile from "./components/users/Qeqprofile";
import QeqprofileOriginal from "./components/users/QeqprofileOriginal";
import SurveyForm from "./components/users/SurveyForm";
import SurveyViewer from "./components/users/SurveyViewer";
import UserByEmail from "./components/users/UserByEmail";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import LoginForm from "./pages/LoginForm ";
import Navbar from "./pages/Navbar";
import RegisterForm from "./pages/RegisterForm";
import ResetPassword from "./pages/ResetPassword";
import Resources from "./pages/Resources";
import ProtectedRoute from "./utills/ProtectedRoute";
import ProfileMatchingPage from "./components/users/RunPso/ProfileMatchingPage";
import QalibAllUsers from "./components/users/Qalib-all-Users";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="/user-register" element={<RegisterForm />} />
        {/* <Route path="/profile" element={<ProfileCard />} /> */}
        <Route path="/qeq-profile" element={<ProtectedRoute element={QeqprofileOriginal} />} />
        <Route path="/qeq-profile-original" element={<ProtectedRoute element={Qeqprofile} />} />
        <Route path="/dream-team" element={<ProtectedRoute element={DreamTeam} />} />

        <Route path="/survey-form" element={<ProtectedRoute element={SurveyForm} />} />
        <Route path="/dream-team-add" element={<ProtectedRoute element={DreamTeamData} />} />
        <Route path="/big-five-profile" element={<ProtectedRoute element={BigFive} />} />
        <Route path="/big-five-add" element={<ProtectedRoute element={BigFiveData} />} />
        <Route path="/survey" element={<SurveyViewer />} />
        <Route path="/resources" element={<Resources />} />

        {/* Protect the Dash-board route */}
        <Route path="/dashboard" element={<ProtectedRoute element={Dashboard} />} />
        <Route path="/profile" element={<ProtectedRoute element={ProfileCard} />} />
        <Route path="/my-connections" element={<ProtectedRoute element={MyConnection} />} />
        <Route path="/by-email" element={<ProtectedRoute element={UserByEmail} />} />
        <Route path="/my-cohort" element={<ProtectedRoute element={MyCohort} />} />
        <Route path="/run-pso" element={<ProtectedRoute element={ProfileMatchingPage} />} />
        <Route path="/all-user" element={<ProtectedRoute element={QalibAllUsers} />} />
        {/* <Route
          path="/post-up"
          element={<ProtectedRoute element={Dashboard} />}
        /> */}
      </Routes>
    </>
  );
}

export default App;
