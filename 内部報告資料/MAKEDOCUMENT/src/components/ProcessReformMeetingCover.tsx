import { FileText } from 'lucide-react';

export function ProcessReformMeetingCover() {
  return (
    <div className="w-full h-full overflow-hidden bg-gray-100 p-8 flex items-center justify-center">
      {/* A4 Paper Container */}
      <div 
        className="bg-white shadow-2xl"
        style={{
          width: '210mm',
          height: '297mm',
          maxWidth: '100%',
          aspectRatio: '210 / 297'
        }}
      >
        <div className="w-full h-full p-16 flex flex-col relative">
          {/* Blue Accent Line */}
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-blue-600 to-blue-400"></div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col justify-center pl-8">
            {/* Project Name */}
            <div className="mb-8">
              <p className="text-sm text-gray-500 mb-2">MEETING MINUTES</p>
              <h1 className="text-5xl text-gray-800">プロセス改革</h1>
            </div>

            {/* Document Title */}
            <div className="mb-16">
              <h2 className="text-2xl text-gray-600">
                討議録
                <br />
                業務プロセス改革推進に関する討議
              </h2>
            </div>

            {/* Metadata Table */}
            <div className="mb-8">
              <table className="w-full max-w-2xl border-collapse">
                <tbody>
                  <tr>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm bg-blue-50 text-gray-700" style={{ width: '240px' }}>ドキュメント番号</td>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm text-gray-700">MIN-002</td>
                  </tr>
                  <tr>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm bg-blue-50 text-gray-700">会議日時</td>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm text-gray-700">2025年11月（予定：26日に次回討議）</td>
                  </tr>
                  <tr>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm bg-blue-50 text-gray-700">場所</td>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm text-gray-700">会議室 / オンライン</td>
                  </tr>
                  <tr>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm bg-blue-50 text-gray-700">対象組織</td>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm text-gray-700">TME プロセス改革推進チーム</td>
                  </tr>
                  <tr>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm bg-blue-50 text-gray-700">作成日</td>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm text-gray-700">2025年11月14日</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2 text-gray-400">
              <FileText className="w-5 h-5" />
              <span>Confidential</span>
            </div>
            <div className="text-gray-400">© 2025 All Rights Reserved</div>
          </div>
        </div>
      </div>
    </div>
  );
}

