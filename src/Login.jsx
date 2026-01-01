import { useState, useEffect } from "react";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [circle1Style, setCircle1Style] = useState({});
  const [circle2Style, setCircle2Style] = useState({});
  const [circle3Style, setCircle3Style] = useState({});

  const handleLogin = () => {
    if (password === "admin123") {
      setMessage(`✅ Welcome ${username}, Login Successful`);
    } else {
      setMessage("❌ Invalid Password. Login Failed");
    }
  };

  useEffect(() => {
    const animateCircles = () => {
      const time = Date.now() * 0.001;
      
      // Circle 1: 6s cycle
      setCircle1Style({
        transform: `translateY(${Math.sin(time * Math.PI / 3) * 20}px) rotate(${time * 60}deg)`
      });
      
      // Circle 2: 8s reverse
      setCircle2Style({
        transform: `translateY(${Math.sin((time + 2) * Math.PI / 4) * -15}px) rotate(${(time + 2) * -45}deg)`
      });
      
      // Circle 3: 10s cycle
      setCircle3Style({
        transform: `translateY(${Math.cos(time * Math.PI / 5) * 10}px) rotate(${time * 36}deg)`
      });
    };

    const interval = setInterval(animateCircles, 50);
    return () => clearInterval(interval);
  }, []);

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 25%, #fecfef 50%, #fad0c4 75%, #ffd1ff 100%)",
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    position: "relative",
    overflow: "hidden"
  };

  const bgCircles = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: 1
  };

  const circle1Base = {
    position: "absolute",
    top: "-20%",
    right: "-20%",
    width: "300px",
    height: "300px",
    background: "rgba(255, 107, 107, 0.4)",
    borderRadius: "50%"
  };

  const circle2Base = {
    position: "absolute",
    bottom: "-15%",
    left: "-15%",
    width: "250px",
    height: "250px",
    background: "rgba(255, 182, 193, 0.4)",
    borderRadius: "50%"
  };

  const circle3Base = {
    position: "absolute",
    top: "20%",
    left: "10%",
    width: "180px",
    height: "180px",
    background: "rgba(255, 192, 203, 0.4)",
    borderRadius: "50%"
  };

  const cardStyle = {
    background: "rgba(255, 255, 255, 0.97)",
    backdropFilter: "blur(25px)",
    borderRadius: "28px",
    boxShadow: "0 30px 60px rgba(0,0,0,0.2)",
    padding: "60px 45px",
    width: "100%",
    maxWidth: "440px",
    textAlign: "center",
    position: "relative",
    zIndex: 2,
    border: "1px solid rgba(255,255,255,0.3)"
  };

  const titleStyle = {
    color: "#2c3e50",
    marginBottom: "8px",
    fontSize: "34px",
    fontWeight: "800",
    background: "linear-gradient(135deg, #ff6b6b 0%, #ffa500 50%, #00d4aa 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text"
  };

  const subtitleStyle = {
    color: "#7f8c8d",
    marginBottom: "40px",
    fontSize: "16px",
    fontWeight: "500"
  };

  const inputContainerStyle = {
    position: "relative",
    marginBottom: "28px"
  };

  const inputIconStyle = {
    position: "absolute",
    left: "20px",
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: "22px",
    zIndex: 2,
    transition: "all 0.3s ease"
  };

  const inputStyle = {
    width: "100%",
    padding: "20px 25px 20px 65px",
    border: "2px solid #e8ecef",
    borderRadius: "20px",
    fontSize: "16px",
    backgroundColor: "#fdfdff",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    boxSizing: "border-box",
    outline: "none",
    fontWeight: "500"
  };

  const inputFocusStyle = {
    borderColor: "#ff6b6b",
    backgroundColor: "#fff",
    boxShadow: "0 0 0 5px rgba(255, 107, 107, 0.1)",
    transform: "translateY(-3px)"
  };

  const buttonStyle = {
    width: "100%",
    padding: "20px",
    background: "linear-gradient(135deg, #ff6b6b 0%, #ffa500 100%)",
    color: "white",
    border: "none",
    borderRadius: "20px",
    fontSize: "19px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 15px 30px rgba(255, 107, 107, 0.4)",
    position: "relative",
    overflow: "hidden"
  };

  const buttonHoverStyle = {
    transform: "translateY(-5px)",
    boxShadow: "0 25px 50px rgba(255, 107, 107, 0.5)"
  };

  const messageStyle = {
    marginTop: "28px",
    padding: "18px 25px",
    borderRadius: "16px",
    fontSize: "17px",
    fontWeight: "600",
    border: "1px solid transparent",
    animation: "fadeIn 0.5s ease"
  };

  return (
    <div style={containerStyle}>
      <div style={bgCircles}>
        <div style={{...circle1Base, ...circle1Style}}></div>
        <div style={{...circle2Base, ...circle2Style}}></div>
        <div style={{...circle3Base, ...circle3Style}}></div>
      </div>

      <div style={cardStyle}>
        <div style={{fontSize: "48px", marginBottom: "10px"}}>🔐</div>
        <h2 style={titleStyle}>User Login</h2>
        <p style={subtitleStyle}>Welcome back! Please sign in to continue ✨</p>

        <div style={inputContainerStyle}>
          <span style={inputIconStyle}>👤</span>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={inputStyle}
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = "#e8ecef";
              e.target.style.backgroundColor = "#fdfdff";
              e.target.style.boxShadow = "none";
              e.target.style.transform = "none";
            }}
          />
        </div>

        <div style={inputContainerStyle}>
          <span style={inputIconStyle}>🔒</span>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = "#e8ecef";
              e.target.style.backgroundColor = "#fdfdff";
              e.target.style.boxShadow = "none";
              e.target.style.transform = "none";
            }}
          />
        </div>
         
        <button 
          style={buttonStyle}
          onClick={handleLogin}
          onMouseEnter={(e) => Object.assign(e.target.style, buttonHoverStyle)}
          onMouseLeave={(e) => {
            e.target.style.transform = "none";
            e.target.style.boxShadow = "0 15px 30px rgba(255, 107, 107, 0.4)";
          }}
        >
          🚀 Login Securely
        </button>

        <h3 style={
          message === "" ? { display: "none" } : messageStyle
        }>
          {message}
        </h3>
      </div>
    </div>
  );
};

export default Login;
