import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-lg shadow-xl p-6 max-w-lg w-full relative">
        <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-3">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button className="text-gray-400 hover:text-white transition-colors" onClick={onClose}>
            <i className="fas fa-times text-lg"></i>
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto custom-scrollbar pr-2 text-gray-300">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;