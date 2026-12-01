import { useState, useEffect } from "react";

// Soal 1: Daftar Nama
function DaftarNama({ items }) {
  return (
    <ul>
      {items.map((nama, i) => (
        <li key={i}>{nama}</li>
      ))}
    </ul>
  );
}

// Soal 2: Button Event
function TombolAlert() {
  return <button onClick={() => alert("Hello React")}>Klik Alert</button>;
}

// Soal 3: Badge & Conditional Rendering
function StatusBadge() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div>
      <span>{isLogin ? "Sudah Login" : "Belum Login"} </span>
      <button onClick={() => setIsLogin(!isLogin)}>Ubah</button>
    </div>
  );
}

// Soal 4: Card & State Object
function UserCard() {
  const [user, setUser] = useState({ name: "Budi", email: "budi@mail.com" });

  return (
    <div>
      <p>Nama: {user.name} | Email: {user.email}</p>
      <button onClick={() => setUser({ ...user, name: "Budi Baru" })}>
        Ubah Nama
      </button>
    </div>
  );
}

// Soal 6: Props Induk ke Anak
function SapaAnak({ nama }) {
  return <p>Halo, {nama}!</p>;
}

// Komponen Induk
export default function App() {
  const names = ["Budi", "Siti", "Andi"];

  // Soal 5: Side Effect
  useEffect(() => {
    document.title = "Latihan React JS";
  }, []);

  return (
    <div>
      <h3>1. Daftar Nama</h3>
      <DaftarNama items={names} />

      <h3>2. Button Alert</h3>
      <TombolAlert />

      <h3>3. Badge Login</h3>
      <StatusBadge />

      <h3>4. Card State Object</h3>
      <UserCard />

      <h3>5. Document Title (Cek tab browser)</h3>

      <h3>6. Props</h3>
      <SapaAnak nama="Farhan" />
    </div>
  );
}
