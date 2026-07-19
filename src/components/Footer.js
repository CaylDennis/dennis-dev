export default function Footer() {
  return (
    <footer className="bg-[#060a15] py-8 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-8 flex justify-center items-center text-text-muted text-sm">
        <p>&copy; 2022 DennisCayl. All rights structural.</p>
        {/* Social links can be re-enabled here, e.g.:
        <div className="flex gap-6">
          <a
            href="https://github.com/CaylDennis"
            className="text-text-muted no-underline transition-colors duration-300 hover:text-sky-blue"
          >
            CaylDennis
          </a>
        </div>
        */}
      </div>
    </footer>
  );
}
