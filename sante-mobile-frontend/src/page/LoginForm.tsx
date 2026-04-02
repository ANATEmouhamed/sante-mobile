// src/components/LoginForm.tsx
import React, { useState } from "react";

type LoginFormProps = {
  onLogin: () => void; // Définit la fonction passée en prop
};

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
          
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, tu peux faire l’appel vers ton API, puis appeler onLogin si ça marche
    onLogin();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit">Se connecter</button>
    </form>
  );
};

export default LoginForm;