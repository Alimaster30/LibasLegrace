import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import SignUp from "../components/login/Signup";

function SignUpPage() {
  return (
    <div className="page-wrapper">
      <Header />
      <div className="page-content"><SignUp /></div>
      <Footer />
    </div>
  );
}

export default SignUpPage;
