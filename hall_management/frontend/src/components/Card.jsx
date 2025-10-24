// Card.jsx - Enhanced with better styling
export default function Card({ title, children, right }) {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 transition-all hover:shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800 text-lg">{title}</h3>
        {right}
      </div>
      <div className="text-gray-600">{children}</div>
    </section>
  );
}