import { useAuth } from "../context/useAuth";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import "./Login.css";

function Login() {
  const { login } = useAuth();

  return (
    <div className="login-container">
      
      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <img src="./download.svg" className="logo" ></img>
        <h2 className="login-title">Connexion</h2>

        {/* Google */}
        <motion.button className="social-btn" whileHover={{ scale: 1.05 }}>
          <FcGoogle size={18} />
          Continuer avec Google
        </motion.button>

        {/* Facebook */}
        <motion.button className="social-btn" whileHover={{ scale: 1.05 }}>
          <FaFacebook size={18} color="#1877f2" />
          Continuer avec Facebook
        </motion.button>

        {/* Divider */}
        <div className="login-divider">
          <hr />
          <span>OU</span>
          <hr />
        </div>

        {/* Inputs */}
        <input type="email" placeholder="Email" className="login-input" />
        <input type="password" placeholder="Mot de passe" className="login-input" />

        {/* Login */}
        <motion.button
          className="login-btn"
          onClick={login}
          whileHover={{ scale: 1.05 }}
        >
          Se connecter
        </motion.button>

        <p className="login-footer">
          Pas de compte ? <span>Créer un compte</span>
        </p>
      </motion.div>
    </div>
  );
}

export default Login;