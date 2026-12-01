import { ArrowRight, Lock, Mail, User } from "lucide-react";
import { Link } from "react-router-dom";
import AuthHeader from "../AuthHeader/AuthHeader";
import { useState } from "react";
import CustomInput from "../../../components/common/CustomInput/CustomInput";
import CustomButton from "../../../components/common/CustomButton/CustomButton";
import GoogleIcon from "../../../assets/icons/google.svg";
import "./signup.scss";
import { useGoogleAuth, useRegister } from "../../../api/auth";
import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";
import clsx from "clsx";

// Signup page
const SignUpPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // api calling hooks
  const registerMutation = useRegister();
  const isLoading = registerMutation.isPending;
  const googleAuthMutation = useGoogleAuth();

  // handle submit button functionality
  const handleSignUp = (e: React.SubmitEvent) => {
    e.preventDefault();
    registerMutation.mutate({ name, email, password });
  };

  // handle google signup success
  const handleGoogleSuccess = (credentialResponse: { credential?: string }) => {
    if (credentialResponse?.credential) {
      googleAuthMutation.mutate({ credential: credentialResponse.credential });
    }
  };

  // handle google signup error
  const handleGoogleError = () => {
    toast.error("Google Signup Failed. Please try again.");
  };

  return (
    <div className="signup-container">
      {/* header */}
      <AuthHeader
        heading="Create your account"
        subHeading="Start mocking APIs and testing edge cases in seconds."
      />

      {/* card */}
      <div className="signup-card">
        <form className="signup-form" onSubmit={handleSignUp}>
          {/* full name */}
          <CustomInput
            label="Full name"
            id="fullname"
            inputType="text"
            placeholder="John Doe"
            icon={<User className="input-icon" size={18} />}
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          {/* email */}
          <CustomInput
            label="Email address"
            id="email"
            inputType="email"
            placeholder="dev@example.com"
            icon={<Mail className="input-icon" size={18} />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* password */}
          <CustomInput
            label="Password"
            id="password"
            inputType="password"
            placeholder="Min. 8 characters"
            icon={<Lock className="input-icon" size={18} />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$"
            title="Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number and one special character"
          />

          {/* submit button */}
          <CustomButton
            label={isLoading ? "Creating account..." : "Create Account"}
            type="primary"
            htmlType="submit"
            shadowEffect="always-glow"
            onClick={() => { }}
            icon={<ArrowRight size={16} />}
            iconPlacement="end"
            style={{ padding: "1.4rem", marginTop: "0.6rem" }}
            loading={isLoading}
          />
        </form>

        {/* divider */}
        <div className="divider">
          <span>or</span>
        </div>

        {/* google login button */}
        <div
          className={clsx("btn-google", {
            "is-pending": googleAuthMutation.isPending,
          })}
        >
          <img src={GoogleIcon} alt="google-icon" className="google-icon" />
          <span>{googleAuthMutation.isPending ? "Signing in..." : "Continue with Google"}</span>
          <div className="google-overlay"
            style={{ position: "absolute", inset: 0, opacity: 0, zIndex: 1 }}
          >
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              text="signup_with"
              theme="outline"
              shape="rectangular"
            />
          </div>
        </div>

        {/* login link */}
        <p className="auth-footer-text">
          Already have an account? <Link to="/login">Login to your account</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
