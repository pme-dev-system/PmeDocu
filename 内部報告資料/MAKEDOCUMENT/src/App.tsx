import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Printer } from 'lucide-react';
import { ProcessReformMeetingCover } from './components/ProcessReformMeetingCover';
import { ProcessReformTOCPage } from './components/ProcessReformTOCPage';
import { ProcessReformSection1Page } from './components/ProcessReformSection1Page';
import { ProcessReformSection2Page } from './components/ProcessReformSection2Page';
import { ProcessReformSection2bPage } from './components/ProcessReformSection2bPage';
import { ProcessReformSection3Page } from './components/ProcessReformSection3Page';
import { ProcessReformSection4Page } from './components/ProcessReformSection4Page';
import { ProcessReformSection5Page } from './components/ProcessReformSection5Page';
import { ProcessReformSection6Page } from './components/ProcessReformSection6Page';

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 9;

  // Arrow key navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setCurrentPage((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const pages = [
    <ProcessReformMeetingCover key="cover" />,
    <ProcessReformTOCPage key="toc" />,
    <ProcessReformSection1Page key="section1" />,
    <ProcessReformSection2Page key="section2" />,
    <ProcessReformSection2bPage key="section2b" />,
    <ProcessReformSection3Page key="section3" />,
    <ProcessReformSection4Page key="section4" />,
    <ProcessReformSection5Page key="section5" />,
    <ProcessReformSection6Page key="section6" />
  ];

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  const goToPrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 overflow-hidden print-container">
      {/* Page content - single page view */}
      <div className="w-full h-full print:hidden">
        {pages[currentPage]}
      </div>

      {/* Print view - all pages */}
      <div className="hidden print:block print-show">
        {pages.map((page, index) => (
          <div key={index} className={`print-page ${index < pages.length - 1 ? 'print-page-break' : ''}`}>
            {page}
          </div>
        ))}
      </div>

      {/* Navigation controls */}
      <div className="print:hidden fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-full px-6 py-3 flex items-center gap-6 border border-gray-200 z-50">
        <button
          onClick={goToPrevPage}
          disabled={currentPage === 0}
          className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="前のページ"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <div className="text-sm text-gray-600">
          <span className="text-blue-600">{currentPage + 1}</span> / {totalPages}
        </div>

        <button
          onClick={goToNextPage}
          disabled={currentPage === totalPages - 1}
          className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="次のページ"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="w-px h-6 bg-gray-300"></div>

        <button
          onClick={handlePrint}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="印刷"
        >
          <Printer className="w-5 h-5" />
        </button>
      </div>

      {/* Keyboard hint */}
      <div className="print:hidden fixed top-8 right-8 bg-white shadow-md rounded-lg px-4 py-2 text-sm text-gray-600 border border-gray-200 z-50">
        ← → キーでページ移動
      </div>
    </div>
  );
}

