import React, { useRef } from 'react';
import { Library, UploadCloud, Trash2, Globe, FileText, ChevronRight, Play, Loader2, AlertCircle } from 'lucide-react';
import { Quiz } from '../types';

interface LibraryViewProps {
  quizzes: Quiz[];
  isLoading: boolean;
  uploadError: string | null;
  onSelectQuiz: (quiz: Quiz) => void;
  onUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onDelete: (id: string) => void;
  onLoadDemo: () => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  quizzes,
  isLoading,
  uploadError,
  onSelectQuiz,
  onUpload,
  onDelete,
  onLoadDemo,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="min-h-screen bg-gray-950 p-4 md:p-8 text-gray-100">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-gray-900 rounded-2xl shadow-lg border border-gray-800 p-6 md:p-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          {/* Decorative background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          
          <div className="relative z-10">
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Library className="w-9 h-9 text-blue-500" />
              Kho Đề Thi
            </h1>
            <p className="text-gray-400 mt-2">
              Quản lý đề thi của bạn. Tự động tải từ <code className="bg-gray-800 border border-gray-700 text-blue-400 px-1.5 py-0.5 rounded text-sm font-mono">public/data/</code>
            </p>
          </div>
          
          <div className="flex gap-3 w-full md:w-auto relative z-10">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2 border border-blue-500/50"
            >
              <UploadCloud className="w-5 h-5" />
              Tải Đề (JSON)
            </button>
            <input 
              type="file" 
              multiple 
              accept=".json,.txt" 
              ref={fileInputRef} 
              className="hidden" 
              onChange={onUpload} 
            />
          </div>
        </div>

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex justify-center items-center py-12">
              <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
              <span className="ml-3 text-gray-400 font-medium">Đang xử lý dữ liệu...</span>
          </div>
        )}

        {/* Error Message */}
        {uploadError && (
          <div className="mb-6 p-4 bg-red-950/30 border border-red-900/50 text-red-400 rounded-xl flex items-center gap-3 animate-pulse">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            {uploadError}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && quizzes.length === 0 && (
          <div className="bg-gray-900 border-2 border-dashed border-gray-800 rounded-2xl p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-6">
              <UploadCloud className="w-10 h-10 text-gray-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-200 mb-2">Chưa có đề thi nào</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              Thư mục đang trống. Hãy tải file lên hoặc dùng đề mẫu.
            </p>
            <button 
              onClick={onLoadDemo}
              className="text-blue-400 font-semibold hover:text-blue-300 hover:underline flex items-center gap-2 transition-colors"
            >
              <Play className="w-4 h-4" /> Dùng đề mẫu Demo
            </button>
          </div>
        )}

        {/* Quiz Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <div 
              key={quiz.id}
              onClick={() => onSelectQuiz(quiz)}
              className="bg-gray-900 rounded-2xl border border-gray-800 p-6 cursor-pointer hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-900/10 transition-all group relative flex flex-col h-full overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>

              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <button 
                      onClick={(e) => { e.stopPropagation(); onDelete(quiz.id); }}
                      className="p-2 bg-gray-800 text-red-400 rounded-full shadow-md hover:bg-red-900/30 border border-gray-700 hover:border-red-900/50 transition-all"
                      title="Xóa đề này"
                  >
                      <Trash2 className="w-4 h-4" />
                  </button>
              </div>

              <div className="flex items-center gap-4 mb-5 relative z-10">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border border-white/5 ${
                  quiz.source === 'server' ? 'bg-indigo-500/10 text-indigo-400' : 
                  quiz.source === 'demo' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'
                }`}>
                  {quiz.source === 'server' ? <Globe className="w-6 h-6" /> : 
                   quiz.source === 'demo' ? <Play className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
                </div>
                <div>
                    <div className={`text-[10px] font-bold uppercase tracking-wider ${
                       quiz.source === 'server' ? 'text-indigo-400' : 
                       quiz.source === 'demo' ? 'text-emerald-400' : 'text-blue-400'
                    }`}>
                        {quiz.source === 'server' ? 'Online Source' : quiz.source === 'demo' ? 'Demo Mode' : 'User Upload'}
                    </div>
                    <div className="text-xs text-gray-500">{quiz.createdAt}</div>
                </div>
              </div>
              
              <h3 className="font-bold text-lg text-gray-100 mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors flex-1 relative z-10">
                {quiz.title}
              </h3>
              
              <div className="pt-4 border-t border-gray-800 flex items-center justify-between text-sm relative z-10">
                <span className="flex items-center gap-2 font-medium text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-gray-600 group-hover:bg-blue-500 transition-colors"></span>
                  {quiz.questions.length} câu hỏi
                </span>
                <span className="text-blue-400 font-bold opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all flex items-center gap-1">
                    Bắt đầu <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};