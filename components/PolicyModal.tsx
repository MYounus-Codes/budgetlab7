import React from 'react';
import { X } from 'lucide-react';

interface PolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ isOpen, onClose, title, content }) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay with blur effect */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[80] transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div 
        className="fixed inset-0 flex items-center justify-center p-4 z-[90] animate-slideDown font-sans"
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-modal-title"
      >
        <div className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50 flex-shrink-0">
            <h2 id="policy-modal-title" className="text-xl font-bold text-gray-900">{title}</h2>
            <button 
              onClick={onClose} 
              className="p-2 -mr-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition"
              aria-label="Close policy dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 text-gray-700 leading-relaxed text-sm">
            {/* Using dangerouslySetInnerHTML to render HTML content */}
            <div dangerouslySetInnerHTML={{ __html: content }} className="prose prose-sm max-w-none text-gray-700"></div>
          </div>
        </div>
      </div>
    </>
  );
};