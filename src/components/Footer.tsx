export default function Footer() {
  return (
    <footer className="bg-white/90 border-t border-rose-100 py-8 px-4">
      <div className="max-w-7xl mx-auto text-center text-slate-500">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Saskreet. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
