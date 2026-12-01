import { ArrowRight, Lock, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import AuthHeader from "../AuthHeader/AuthHeader";
import { useState } from "react";
import CustomInput from "../../../components/common/CustomInput/CustomInput";
import CustomButton from "../../../components/common/CustomButton/CustomButton";
import GoogleIcon from "../../../assets/icons/google.svg";
import "./login.scss";
import { useGoogleAuth, useLogin } from "../../../api/auth";
import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";
import clsx from "clsx";

// Login page
const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // api calling hooks
  const loginMutation = useLogin();
  const isLoading = loginMutation.isPending;
  const googleAuthMutation = useGoogleAuth();

  // handle submit button functionality
  const handleLogin = (e: React.SubmitEvent) => {
    e.preventDefault();
    loginMutation.mutate({ email, password });
  };

  // handle google login success
  const handleGoogleSuccess = (credentialResponse: { credential?: string }) => {
    if (credentialResponse?.credential) {
      googleAuthMutation.mutate({ credential: credentialResponse.credential });
    }
  };

  // handle google login error
  const handleGoogleError = () => {
    toast.error("Google Login Failed. Please try again.");
  };

  return (
    <div className="login-container">
      {/* header */}
      <AuthHeader
        heading="Welcome back"
        subHeading="Enter your credentials to access your mock endpoints."
      />

      {/* card */}
      <div className="login-card">
        <form className="login-form" onSubmit={handleLogin}>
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
            placeholder="••••••••"
            icon={<Lock className="input-icon" size={18} />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* submit button */}
          <CustomButton
            label={isLoading ? "Signing in..." : "Sign in to Dashboard"}
            type="primary"
            htmlType="submit"
            shadowEffect="always-glow"
            onClick={() => { }}
            icon={<ArrowRight size={16} />}
            iconPlacement="end"
            style={{ padding: "1.4rem" }}
            loading={isLoading}
            styles={{ root: { marginTop: "0.6rem" } }}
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
              size="large"
              theme="outline"
              text="continue_with"
            />
          </div>
        </div>

        {/* sign up link */}
        <p className="auth-footer-text">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
