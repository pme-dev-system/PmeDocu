import { FileText, Calendar } from 'lucide-react';

export function ProcessReformSection6Page() {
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
              
              <h1 className="text-3xl mb-2">VI. 今後の対応事項</h1>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-6">
            <div className="bg-blue-50 p-5 rounded border-l-4 border-blue-600">
              <div className="flex items-start gap-3">
                <Calendar className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">
                  以下の事項について、引き続き検討・決定を行う必要があります。
                </p>
              </div>
            </div>

            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                検討・決定が必要な事項
              </h2>
              
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="border border-gray-500 px-4 py-3 text-left text-sm text-gray-700" style={{ width: '60px' }}>No.</th>
                    <th className="border border-gray-500 px-4 py-3 text-left text-sm text-gray-700">対応事項</th>
                    <th className="border border-gray-500 px-4 py-3 text-left text-sm text-gray-700" style={{ width: '120px' }}>重要度</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 text-center">1</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700">
                      最終決定権の所在：プロセスの定義・設計における最終決定権を誰が持つか（企画：プロマネチーム、決定：ステアリング委員会など）を定める必要がある。
                    </td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-center">
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded text-xs">高</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 text-center">2</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700">
                      次回討議の準備：次回（26日）の討議までに、今回の議論内容を整理し、資料を共有する予定である。
                    </td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-center">
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded text-xs">高</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 text-center">3</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700">
                      推進メンバーの正式決定：プロセス改革を主導する中心メンバーの選定を完了する。
                    </td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-center">
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded text-xs">高</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 text-center">4</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700">
                      POC予算の確認：今年度予算の利用可能額と外注費用の見積もりを確認する。
                    </td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-center">
                      <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded text-xs">中</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 text-center">5</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700">
                      データベース設計担当者の配置：データベース設計の専門知識を持つ人材の配置または育成計画を策定する。
                    </td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-center">
                      <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded text-xs">中</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700 text-center">6</td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-gray-700">
                      TKD社との外注調整：POCのシステム開発をTKD社に外注する可能性について協議する。
                    </td>
                    <td className="border border-gray-500 px-4 py-3 text-sm text-center">
                      <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded text-xs">中</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section>
              <h2 className="text-xl mb-4 pb-2 border-b-2 border-blue-600 text-gray-700">
                次回会議予定
              </h2>
              
              <table className="w-full border-collapse">
                <tbody>
                  <tr>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm bg-blue-50 text-gray-700" style={{ width: '180px' }}>日時</td>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm text-gray-700">2025年11月26日（予定）</td>
                  </tr>
                  <tr>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm bg-blue-50 text-gray-700">主要議題</td>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm text-gray-700">
                      今回討議内容の整理確認、推進メンバー決定、POC実施計画の詳細化
                    </td>
                  </tr>
                  <tr>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm bg-blue-50 text-gray-700">事前準備</td>
                    <td className="border-2 border-blue-600 px-4 py-3 text-sm text-gray-700">
                      本討議録の確認、質問・意見の事前共有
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

