import React from 'react';
import { X } from 'lucide-react';

interface GetCourseWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  widgetId: number;
  accountId: number;
  baseUrl: string;
}

export const GetCourseWidget: React.FC<GetCourseWidgetProps> = ({
  isOpen,
  onClose,
  widgetId,
  accountId,
  baseUrl
}) => {
  React.useEffect(() => {
    if (!isOpen) return;

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== baseUrl) return;
      
      if (event.data && typeof event.data === 'object') {
        if (event.data.type === 'resize' && event.data.height) {
          const iframe = document.getElementById('getcourse-iframe') as HTMLIFrameElement;
          if (iframe) {
            iframe.style.height = `${event.data.height}px`;
          }
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [isOpen, baseUrl]);

  if (!isOpen) return null;

  const widgetUrl = `${baseUrl}/pl/lite/widget/widget?id=${widgetId}&ref=${encodeURIComponent(window.location.href)}&loc=${encodeURIComponent(window.location.href)}&clrtQueryData=1`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
        
        <iframe
          id="getcourse-iframe"
          src={widgetUrl}
          style={{
            width: '100%',
            height: '600px',
            border: 'none',
            borderRadius: '8px'
          }}
          title="GetCourse Registration Widget"
        />
      </div>
    </div>
  );
};