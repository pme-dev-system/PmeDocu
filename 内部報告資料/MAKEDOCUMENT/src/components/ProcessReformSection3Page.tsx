import { FileText, FileCheck } from 'lucide-react';

export function ProcessReformSection3Page() {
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
              
              <h1 className="text-2xl mb-2">III. 業務プロセス整理のスコープと手法の決定</h1>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-5">
            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                1. 作業ボリュームに対する懸念
              </h2>
              
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
                <p className="text-sm text-gray-700">
                  提案された教科書的な手法を最初から全て導入した場合、現状のタイムスケジュールでは間に合わない可能性があり、作業ボリュームが膨大であるとの懸念が示されました。
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                2. 初期の取り組みとスコープ設定
              </h2>
              
              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded mb-3">
                <div className="flex items-start gap-3">
                  <FileCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <p className="text-sm text-gray-700">
                    この懸念を踏まえ、まずは既存の業務における「誰が何を（どんなアクションを）しているか」の現状把握を固めることが合意されました。
                  </p>
                </div>
              </div>

              <table className="w-full border-collapse">
                <tbody>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top" style={{ width: '180px' }}>対象業務</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      まず「出荷業務」を対象として実施し、その成果を他業務への展開モデルとする
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm bg-blue-50 text-gray-700 align-top">初期目標</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 align-top">
                      出荷業務において、「誰がどのようなアクションをしているかを明確にする」作業に注力する
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                3. 改革アプローチの選択
              </h2>
              
              <p className="text-sm text-gray-700 mb-3">
                改革を推進するにあたり、「成果物（生物）を軸とするアプローチ」と「困り事を軸とするアプローチ」の二つが検討されました。
              </p>

              <div className="space-y-3">
                <div className="bg-red-50 border-2 border-red-300 rounded p-3">
                  <h3 className="text-sm mb-1 text-red-700">❌ 成果物軸の懸念</h3>
                  <p className="text-xs text-gray-700">
                    「出荷案内書」のような既存の成果物を軸に進めると、その書類の作成自体が業務の目的となり、抜本的な改革（例：その書類が不要となる状態）が阻害される可能性がある。
                  </p>
                </div>

                <div className="bg-green-50 border-2 border-green-300 rounded p-3">
                  <h3 className="text-sm mb-1 text-green-700">✓ 採用された方向性（価値・データ軸）</h3>
                  <p className="text-xs text-gray-700 mb-2">
                    最終的なゴール達成に必要なデータを分解し、そのデータを収集するためにどこで何をするか（アクション）を逆算して業務プロセスを設計する手法が望ましいとされました。
                  </p>
                  <div className="bg-white p-2 rounded border border-green-200 text-xs text-gray-700">
                    <strong>当面の実施内容：</strong><br />
                    「見える成果物（生物）」を目的にすり替え、その目的を達成させるためのプロセス設計（スコープ）として出荷業務から着手する
                  </div>
                </div>
              </div>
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

