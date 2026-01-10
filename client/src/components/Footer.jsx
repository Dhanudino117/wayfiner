export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Wayfiner. All rights reserved.</p>
      </div>
    </footer>
  );
}
