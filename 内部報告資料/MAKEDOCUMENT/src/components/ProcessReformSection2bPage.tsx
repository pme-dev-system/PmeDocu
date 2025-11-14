import { FileText } from 'lucide-react';

export function ProcessReformSection2bPage() {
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
          <div className="flex items-center justify-between mb-8 border-b border-gray-200">
            <h1 className="text-sm text-gray-700">II. 理想的な業務プロセス改革のステップ（補足）</h1>
            <span className="text-sm px-3 py-1 bg-blue-50 rounded text-blue-600">MIN-002</span>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-6">
            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                補足事項（定義すべき要素）
              </h2>
              
              <p className="text-sm text-gray-700 mb-4">
                理想的な改革には、上記に加え、以下の要素の定義が必要とされています。
              </p>

              <div className="space-y-3">
                <div className="bg-white border-2 border-gray-300 rounded p-4">
                  <h3 className="mb-2 text-gray-700">人物金（人材、資源、予算）の時間軸の定義</h3>
                  <p className="text-sm text-gray-600">
                    プロジェクト推進に必要な人材配置、資源の割り当て、予算計画を時間軸で明確化する。
                  </p>
                </div>

                <div className="bg-white border-2 border-gray-300 rounded p-4">
                  <h3 className="mb-2 text-gray-700">KPI（重要業績評価指標）の定義</h3>
                  <p className="text-sm text-gray-600">
                    システム化後の監視対象となるKPIを定義し、改革の効果を定量的に測定できるようにする。
                  </p>
                </div>

                <div className="bg-white border-2 border-gray-300 rounded p-4">
                  <h3 className="mb-2 text-gray-700">ロケーションカタログ</h3>
                  <p className="text-sm text-gray-600">
                    場所による業務の違いを規定し、地域や拠点ごとの業務特性を明確化する。
                  </p>
                </div>

                <div className="bg-white border-2 border-gray-300 rounded p-4">
                  <h3 className="mb-2 text-gray-700">組織能力リスト／能力リスト</h3>
                  <p className="text-sm text-gray-600">
                    組織の現状の課題を克服するために必要な能力を定義し、能力開発の方向性を示す。
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                理想的なアプローチの全体像
              </h2>
              
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="border border-gray-500 px-4 py-2 text-left text-sm text-gray-700">フェーズ</th>
                    <th className="border border-gray-500 px-4 py-2 text-left text-sm text-gray-700">主要成果物</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">プロセス定義</td>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">ビジネスプロセスカタログ、関係者リスト</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">価値の可視化</td>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">関心リスト、目的カタログ</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">要件定義</td>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">業務要件書、成果物定義</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">あるべき姿設計</td>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">アクション定義、データモデル</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">資源計画</td>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">人材配置計画、予算計画</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">効果測定</td>
                    <td className="border border-gray-500 px-4 py-2 text-sm text-gray-700">KPI定義、測定方法</td>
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

