import { FileText, TrendingUp } from 'lucide-react';

export function ProcessReformSection4Page() {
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
          <div className="flex items-start gap-6 mb-10">
            <div className="w-1 h-24 bg-gradient-to-b from-blue-600 to-blue-400"></div>
            <div className="flex-1">
              <div className="text-gray-700 mb-4 flex items-center justify-between">
                <span className="text-sm">MEETING MINUTES</span>
                <span className="text-sm px-3 py-1 bg-blue-50 rounded text-blue-600">MIN-002</span>
              </div>
              
              <h1 className="text-2xl mb-2">IV. 具体的な改革目標と図面プロセスの課題</h1>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-5">
            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                システム化および改革の具体的な目標
              </h2>
              
              <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-600 mb-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-gray-700 mb-2">
                      システム化により、以下の目標を達成することを目指します。
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="border-l-4 border-blue-400 pl-4 py-2 bg-gray-50">
                  <h3 className="text-sm mb-1 text-gray-700">管理リスト類の削減</h3>
                  <p className="text-xs text-gray-600">
                    「何々管理表」や「何々リスト」といった既存の管理リスト類は、情報を集約するシステムを導入することで、手動での入力作業なしに自動生成されるようにすべきである。これにより、管理表の進捗管理目的が達せられ、業務負荷が大幅に軽減される。
                  </p>
                </div>

                <div className="border-l-4 border-blue-400 pl-4 py-2 bg-gray-50">
                  <h3 className="text-sm mb-1 text-gray-700">作業ボリュームの削減</h3>
                  <p className="text-xs text-gray-600">
                    業務全体の作業ボリューム（メールのやり取りを含む）を<strong className="text-blue-700">50%削減</strong>することが目標とされる。
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                図面プロセスの抜本的改革
              </h2>
              
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded mb-3">
                <p className="text-sm text-gray-700">
                  図面プロセスは承認者が多く複雑であり、最も難しい課題の一つと認識されています。
                </p>
              </div>

              <table className="w-full border-collapse">
                <tbody>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top" style={{ width: '180px' }}>責任の分離</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      理想的には、設計部門は仕様に関する部分のみを作成し、製造部門が生産に関する部分（LOD 400等）を仕上げるという、責任を分離した役割分担を導入すべきである。
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top">情報連携の改善</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      図面に関する承認やコメントのやり取りは、紙ベースではなく、システム上の「図面」という情報に対して関係者が直接入力できるようにし、承認フローの簡素化を図る必要がある。
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top">課題の焦点</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      図面プロセスにおける改革の対象（承認フロー、レビュー、書き方等）について、関係者間で認識が異なっており、議論の難易度が高い。
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>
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

