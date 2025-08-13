import React, { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

const JoinCommunitySection = ({ title, content, disabled = false }) => {
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [showReadMore, setShowReadMore] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      const element = contentRef.current;
      setIsOverflowing(element.scrollHeight > element.clientHeight);
    }
  }, [content]);

  const handleReadMore = () => {
    setShowReadMore(true);
  };

  const handleClose = () => {
    setShowReadMore(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 min-w-[300px] flex-shrink-0 relative">
      <h3 className="font-[Montserrat Alternates] font-semibold text-[#2B4257] text-xl mb-4">
        {title}
      </h3>
      
      <div 
        ref={contentRef}
        className="text-gray-600 text-sm leading-relaxed overflow-hidden"
        style={{ height: '120px' }}
      >
        {content}
      </div>
      
      {isOverflowing && (
        <button
          onClick={handleReadMore}
          className="mt-3 text-[#4A7C7E] text-sm font-medium hover:underline"
        >
          Read more...
        </button>
      )}

      {/* Expanded Modal */}
      {showReadMore && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-[Montserrat Alternates] font-semibold text-[#2B4257] text-2xl">
                  {title}
                </h3>
                <button
                  onClick={handleClose}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="text-gray-600 leading-relaxed">
                {content}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JoinCommunitySection;