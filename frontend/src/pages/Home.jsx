import { useAuth } from "../context/AuthContext";

function Home() {
   const {authUser} = useAuth();
  return (
      <div
      style={{
        height: "100vh",
        width: "100%",
        backgroundImage: `url("/hotelsImages/1.jpg")`, // place image in public/images
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",   // center vertically
        justifyContent: "center", // center horizontally
        color: "white",
        textShadow: "2px 2px 4px rgba(0,0,0,0.7)",
        fontFamily: "cursive",
      }}
    >
      {/* Overlay box */}
      <div
        style={{
          backgroundColor: "rgba(222, 214, 214, 0.7)", // semi-transparent black
          padding: "30px 50px",
          borderRadius: "10px",
          textAlign: "center",
          color: "white",
          borderColor:"pink",
          fontFamily:"cursive"
        }}
      >
        {authUser ? ( 
          <h1 style={{color: "#1c0e01ff"}}>Hi {authUser.name}</h1>
          ): ( <></>)
        } 
        <h1 style={{color: "#4e2807ff"}}>Welcome to BonStay</h1>
        <h3 style={{color: "#2a1503ff"}}>Discover luxury hotels and unforgettable stays</h3>
      </div>
    </div>
  );
}

export default Home;
