import { Terminal } from 'lucide-react'
import "./auth-header.scss";

interface AuthHeaderProps {
  heading: string;
  subHeading: string;
}

// Auth Header component
const AuthHeader = ({ heading, subHeading}: AuthHeaderProps) => {
  return (
    <div className="auth-header">
      <div className="auth-icon">
        <Terminal size={24} color="white" />
      </div>

      <h1>{heading}</h1>
      <p>{subHeading}</p>
    </div>
  )
}

export default AuthHeader;
