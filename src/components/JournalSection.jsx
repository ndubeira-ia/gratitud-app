export default function JournalSection({ title }) {
  return (
    <div className="p-4">
      <h2 className="text-lg font-serif text-brown">{title}</h2>
      <textarea className="w-full h-24 bg-transparent border-b-2 border-gold focus:outline-none focus:border-brown-dark"></textarea>
    </div>
  );
}
