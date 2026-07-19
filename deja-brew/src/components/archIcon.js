
export default function ArchIcon({ children }) {
  return (
    <div
      style={{
        width: 64,
        height: 64,
        borderRadius: "50% 50% 0 0 / 38% 38% 0 0",
        border: "1.5px solid #C9A227",
        background:
          "linear-gradient(180deg, rgba(201,162,39,0.14) 0%, rgba(201,162,39,0.02) 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 24,
        color: "#E4C77E",
        margin: "0 auto 18px",
        flexShrink: 0,
      }}
    >
      {children}
    </div>
  );
}
