import { FileText, MonitorPlay } from 'lucide-react';

export function ProcessReformSection5Page() {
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
              
              <h1 className="text-2xl mb-2">V. システム化（POC）の計画と推進</h1>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-5">
            <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-600">
              <div className="flex items-start gap-3">
                <MonitorPlay className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-sm text-gray-700">
                  改革の効果を可視化するため、出荷業務を対象とした小規模なシステムの概念実証（POC）を実施することが提案されました。
                </p>
              </div>
            </div>

            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                検証内容
              </h2>
              
              <div className="bg-gray-50 p-4 rounded border-2 border-gray-300">
                <p className="text-sm text-gray-700">
                  システム化により、「ワンデータ」（契約情報や部品情報、姿の情報が段階的に追加されていくデータの箱）が実現した際に、業務効率がどのように改善するかを検証する。
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                技術的な検討
              </h2>
              
              <table className="w-full border-collapse">
                <tbody>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top" style={{ width: '200px' }}>Power Apps/AIの活用</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      Power AppsなどのツールやAIを活用すれば、システム構築を迅速化できる可能性がある。
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top">データベース設計の重要性</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      データベースのリレーション設計が重要であり、既存のAccessベースのデータベースでは本格的な運用に不十分であるとの認識が示されました。
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top">人材育成</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      データベース設計に詳しい人材を配置するか、関係者（松本氏）自身がデータベースの知識を深める必要があるとの提言がなされました。
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                実施計画
              </h2>
              
              <table className="w-full border-collapse">
                <tbody>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top" style={{ width: '200px' }}>外注の可能性</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      現在TKD社に外部委託している作業があるため、今回のPOCについてもTKD社へ外注する可能性を検討すべきである。
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top">目標スケジュール</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      検証システム（オンプレサーバーでの運用）を年明けには稼働させ、システム化の効果を可視化したい意向である。
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top">予算</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      今年度予算の利用可能性について確認が必要である。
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

