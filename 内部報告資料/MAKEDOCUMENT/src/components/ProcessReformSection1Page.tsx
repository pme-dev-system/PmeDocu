import { FileText, Target } from 'lucide-react';

export function ProcessReformSection1Page() {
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
              
              <h1 className="text-3xl mb-2">I. 討議の目的と基本方針</h1>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-6">
            <div className="bg-blue-50 p-5 rounded border-l-4 border-blue-600">
              <div className="flex items-start gap-3">
                <Target className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">
                  本討議は、今後のプロセス改革の進め方を決定することを目的とし、特に以下の二点について合意形成を図るものとして実施されました。
                </p>
              </div>
            </div>

            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                討議の目的
              </h2>
              
              <div className="space-y-4">
                <div className="bg-white border-2 border-gray-300 rounded p-4">
                  <h3 className="mb-2 text-gray-700">1. 推進メンバーの選定</h3>
                  <p className="text-sm text-gray-700">
                    議論の収束を図るため、先行して改革の実施方法を決定する中心的なメンバーを定める。
                  </p>
                </div>

                <div className="bg-white border-2 border-gray-300 rounded p-4">
                  <h3 className="mb-2 text-gray-700">2. 提案手法の検討</h3>
                  <p className="text-sm text-gray-700">
                    提案者（発言者）が考案したプロセス改革の取り組み（学術的に推奨される作業の約8割を実施する想定）に対し、実現可能性や妥当性について意見交換を行う。
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                基本方針
              </h2>
              
              <table className="w-full border-collapse">
                <tbody>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top" style={{ width: '180px' }}>アプローチ</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      学術的に推奨される業務プロセス改革の手法を約8割実施する形で、実務に適応可能な改革を推進する
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top">実現性重視</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      理想的な手法を追求しつつも、現実的な作業ボリュームとスケジュールを考慮した実行可能な計画を立案する
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top">段階的実施</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      まず出荷業務をモデルケースとして実施し、その成果を他業務へ展開する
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

