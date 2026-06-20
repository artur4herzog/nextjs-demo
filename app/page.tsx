export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", margin: 0 }}>🚀 Next.js × Coolify</h1>
      <p style={{ opacity: 0.7, maxWidth: 480 }}>
        Minimal deploy test. If you can read this, the build and deploy
        pipeline works.
      </p>
      <code
        style={{
          background: "#1a1a1a",
          padding: "0.5rem 1rem",
          borderRadius: 8,
          fontSize: "0.9rem",
        }}
      >
        Build time: {new Date().toISOString()}
      </code>
    </main>
  );
}
