import { FileText, Lightbulb } from 'lucide-react';

export function ProcessReformSection2Page() {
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
              
              <h1 className="text-3xl mb-2">II. 理想的な業務プロセス改革のステップ</h1>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-5">
            <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-600">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-sm text-gray-700">
                  提案者より、教科書的な業務プロセス改革の一連の流れ（理想像）が提示されました。このアプローチでは、以下の工程を経て業務のあるべき姿を定義します。
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="border-l-4 border-blue-400 pl-4 py-2">
                <h3 className="text-sm mb-1 text-gray-700">1. ビジネスプロセスの定義</h3>
                <p className="text-xs text-gray-600">
                  TME全体におけるビジネス設計および実行されるプロセスを定義するため、「ビジネスプロセスカタログ」を作成する。
                </p>
              </div>

              <div className="border-l-4 border-blue-400 pl-4 py-2">
                <h3 className="text-sm mb-1 text-gray-700">2. サービスと部門関与の特定</h3>
                <p className="text-xs text-gray-600">
                  プロセスの中で各部門が提供するサービスを特定し、その関わり方を整理する。
                </p>
              </div>

              <div className="border-l-4 border-blue-400 pl-4 py-2">
                <h3 className="text-sm mb-1 text-gray-700">3. 業務選定と関係者の特定</h3>
                <p className="text-xs text-gray-600">
                  例として「出荷業務」のような業務を選定し、契約者や出荷管理者等の関与者（アクター）を洗い出す。「関係者リスト」（組織と役割のリスト）を作成し、「ジョブ」を規定する。
                </p>
              </div>

              <div className="border-l-4 border-blue-400 pl-4 py-2">
                <h3 className="text-sm mb-1 text-gray-700">4. 関心と価値の整理</h3>
                <p className="text-xs text-gray-600">
                  関係者が関心を持つ事柄を示す「関心リスト」を作成し、達成したい価値や「目的カタログ」と紐づける。
                </p>
              </div>

              <div className="border-l-4 border-blue-400 pl-4 py-2">
                <h3 className="text-sm mb-1 text-gray-700">5. 成果物（生物）の規定</h3>
                <p className="text-xs text-gray-600">
                  役割ごとに必要な成果物をフェーズに分けて整理し、これにより関心がある者以外も関与している役割を明確化する。
                </p>
              </div>

              <div className="border-l-4 border-blue-400 pl-4 py-2">
                <h3 className="text-sm mb-1 text-gray-700">6. 業務要件の合意形成</h3>
                <p className="text-xs text-gray-600">
                  業務の目的、役割、求められる要件を「見える化」し、関係者間で合意を形成する。
                </p>
              </div>

              <div className="border-l-4 border-blue-400 pl-4 py-2">
                <h3 className="text-sm mb-1 text-gray-700">7. あるべき姿の定義</h3>
                <p className="text-xs text-gray-600">
                  合意を基に、データやアクション（アクティビティ、アクション）の是非を問い直し、DXの視点を加えて効率的な「あるべきアクションの形」「あるべきデータの形」を洗い出す。
                </p>
              </div>

              <div className="border-l-4 border-blue-400 pl-4 py-2">
                <h3 className="text-sm mb-1 text-gray-700">8. 最終成果の確認</h3>
                <p className="text-xs text-gray-600">
                  上記プロセスにより、業務が生み出す価値、あるべきアクション、あるべきデータの形が全て可視化され、全員の合意の下で改革に着手可能となる。
                </p>
              </div>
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

