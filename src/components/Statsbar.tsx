import { useEffect, useState } from "react";

/* ---------- Count Up Component ---------- */
function CountUp({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
}

/* ---------- Main Component ---------- */
export default function WeddingHeader() {
  
  return (
    <div>

      {/* ================= STATS BAR ================= */}
      <div className="bg-brand-primary text-white py-5 mt-2">
        <div className="max-w-7xl mx-auto flex justify-around text-center">

          <div>
            <div className="text-2xl font-bold">
              <CountUp end={10} />+
            </div>
            <div className="text-xs uppercase tracking-widest">
              Years Experience
            </div>
          </div>

          <div>
            <div className="text-2xl font-bold">
              <CountUp end={30} />+
            </div>
            <div className="text-xs uppercase tracking-widest">
              Corporate Events
            </div>
          </div>

          <div>
            <div className="text-2xl font-bold">
              <CountUp end={29} />+
            </div>
            <div className="text-xs uppercase tracking-widest">
              Social Events
            </div>
          </div>

          <div>
            <div className="text-2xl font-bold">
              <CountUp end={97} />%
            </div>
            <div className="text-xs uppercase tracking-widest">
              Happy Clients
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}