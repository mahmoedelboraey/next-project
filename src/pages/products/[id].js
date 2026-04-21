export default function ProductDetail({ product, generatedAt }) {
  if (!product) return <p>Product not found.</p>;

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: "600px" }}>
      <a href="/products" style={{ color: "#0070f3" }}>
        ← Back to Products
      </a>
      <p style={{ color: "#aaa", fontSize: "0.8rem", marginTop: "0.5rem" }}>
        ISR page — generated: {new Date(generatedAt).toLocaleString()}
      </p>

      {product.thumbnail && (
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{
            width: "100%",
            height: "300px",
            objectFit: "cover",
            borderRadius: "8px",
            margin: "1rem 0",
          }}
        />
      )}

      <h1>{product.title}</h1>
      <p style={{ color: "#555" }}>{product.description}</p>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
        {[
          ["💰 Price", `$${product.price}`],
          ["📦 Stock", product.stock],
          ["🏷️ Category", product.category],
          ["🆔 ID", product._id],
        ].map(([label, value]) => (
          <tr key={label} style={{ borderBottom: "1px solid #eee" }}>
            <td style={{ padding: "0.5rem", fontWeight: "bold" }}>{label}</td>
            <td style={{ padding: "0.5rem" }}>{value}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}

// ISR - static paths + revalidate
export async function getStaticPaths() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/products`
    );
    const data = await res.json();

    const paths = (data.products || []).map((p) => ({
      params: { id: p._id.toString() },
    }));

    return { paths, fallback: "blocking" }; // blocking = SSR for new IDs
  } catch {
    return { paths: [], fallback: "blocking" };
  }
}

export async function getStaticProps({ params }) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/products/${params.id}`
    );

    if (!res.ok) return { notFound: true };

    const product = await res.json();

    return {
      props: {
        product: JSON.parse(JSON.stringify(product)),
        generatedAt: new Date().toISOString(),
      },
      revalidate: 60,
    };
  } catch {
    return { notFound: true };
  }
}