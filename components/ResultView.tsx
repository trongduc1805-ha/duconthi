import React from 'react';
import { Trophy, RefreshCcw, Library } from 'lucide-react';

interface ResultViewProps {
  score: number;
  totalQuestions: number;
  title: string;
  onRetry: () => void;
  onHome: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  score,
  totalQuestions,
  title,
  onRetry,
  onHome,
}) => {
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-3xl shadow-2xl p-8 max-w-md w-full text-center border border-gray-800 animate-in zoom-in-95 duration-300 relative overflow-hidden">
        {/* Glow effect behind trophy */}
        <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="w-24 h-24 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 shadow-lg">
          <Trophy className="w-12 h-12 text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
        </div>
        
        <h2 className="text-3xl font-bold text-white mb-2 relative z-10">Hoàn thành!</h2>
        <p className="text-gray-400 mb-8 font-medium line-clamp-2 px-4 relative z-10">{title}</p>
        
        <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
          <div className="bg-gray-800 p-4 rounded-2xl border border-gray-700">
            <div className="text-gray-500 text-xs font-bold uppercase mb-1">Số câu đúng</div>
            <div className="text-3xl font-bold text-white">
              {score}/{totalQuestions}
            </div>
          </div>
          <div className="bg-gray-800 p-4 rounded-2xl border border-gray-700">
            <div className="text-gray-500 text-xs font-bold uppercase mb-1">Tỷ lệ</div>
            <div className={`text-3xl font-bold ${percentage >= 50 ? 'text-emerald-400' : 'text-orange-400'}`}>
              {percentage}%
            </div>
          </div>
        </div>
        
        <div className="space-y-3 relative z-10">
          <button 
            onClick={onRetry} 
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-900/40 border border-blue-500/50"
          >
            <RefreshCcw className="w-4 h-4" /> Làm lại bài này
          </button>
          <button 
            onClick={onHome} 
            className="w-full bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold py-3 px-6 rounded-xl border border-gray-700 flex items-center justify-center gap-2 transition-colors"
          >
            <Library className="w-4 h-4" /> Danh sách đề thi
          </button>
        </div>
      </div>
    </div>
  );
};