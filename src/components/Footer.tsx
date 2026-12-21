interface FooterProps {
  studentName: string;
  studentRegNo: string;
}

export function Footer({ studentName, studentRegNo }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-600">
        <p>
          <strong className="text-slate-900">{studentName}</strong> &middot;{" "}
          <span className="font-mono text-blue-700 font-semibold">
            {studentRegNo}
          </span>
        </p>
        <p className="text-xs text-slate-500">
          CSC337 Advanced Web Technologies &middot; Fall 2026 &middot; Built with Next.js App Router
        </p>
      </div>
    </footer>
  );
}
