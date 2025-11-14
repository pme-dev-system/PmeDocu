import { FileText } from 'lucide-react';

export function ProcessReformTOCPage() {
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
        <div className="w-full h-full p-12 flex flex-col">
          {/* Header */}
          <div className="flex items-start gap-6 mb-12">
            <div className="w-1 h-24 bg-gradient-to-b from-blue-600 to-blue-400"></div>
            <div className="flex-1">
              <div className="text-gray-700 mb-4 flex items-center justify-between">
                <span className="text-sm">MEETING MINUTES</span>
                <span className="text-sm px-3 py-1 bg-blue-50 rounded text-blue-600">MIN-002</span>
              </div>
              
              <h1 className="text-3xl mb-2">目次</h1>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <table className="w-full border-collapse">
              <tbody>
                <tr>
                  <td className="border-b border-gray-300 py-3 text-gray-700">I. 討議の目的と基本方針</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">3</td>
                </tr>
                <tr>
                  <td className="border-b border-gray-300 py-3 text-gray-700">II. 理想的な業務プロセス改革のステップ</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">4-5</td>
                </tr>
                <tr>
                  <td className="border-b border-gray-300 py-3 pl-6 text-sm text-gray-600">1. ビジネスプロセスの定義</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">4</td>
                </tr>
                <tr>
                  <td className="border-b border-gray-300 py-3 pl-6 text-sm text-gray-600">2. サービスと部門関与の特定</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">4</td>
                </tr>
                <tr>
                  <td className="border-b border-gray-300 py-3 pl-6 text-sm text-gray-600">補足事項（定義すべき要素）</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">5</td>
                </tr>
                <tr>
                  <td className="border-b border-gray-300 py-3 text-gray-700">III. 業務プロセス整理のスコープと手法の決定</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">6</td>
                </tr>
                <tr>
                  <td className="border-b border-gray-300 py-3 pl-6 text-sm text-gray-600">1. 作業ボリュームに対する懸念</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">6</td>
                </tr>
                <tr>
                  <td className="border-b border-gray-300 py-3 pl-6 text-sm text-gray-600">2. 初期の取り組みとスコープ設定</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">6</td>
                </tr>
                <tr>
                  <td className="border-b border-gray-300 py-3 pl-6 text-sm text-gray-600">3. 改革アプローチの選択</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">6</td>
                </tr>
                <tr>
                  <td className="border-b border-gray-300 py-3 text-gray-700">IV. 具体的な改革目標と図面プロセスの課題</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">7</td>
                </tr>
                <tr>
                  <td className="border-b border-gray-300 py-3 text-gray-700">V. システム化（POC）の計画と推進</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">8</td>
                </tr>
                <tr>
                  <td className="border-b border-gray-300 py-3 text-gray-700">VI. 今後の対応事項</td>
                  <td className="border-b border-gray-300 py-3 text-right text-gray-500">9</td>
                </tr>
              </tbody>
            </table>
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

