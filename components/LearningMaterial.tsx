import React from 'react';

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-6 rounded-lg shadow-md mb-6">
    <h2 className="text-xl font-bold text-indigo-700 mb-4 border-b-2 border-indigo-200 pb-2">{title}</h2>
    {children}
  </div>
);

const LearningMaterial: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <InfoCard title="1. PoA(Present On Admission) 정의 및 목적">
        <p className="text-slate-700 leading-relaxed">
          <strong>입원 시 상병(Present on Admission, PoA)</strong> 정보는 환자가 입원 당시에 가지고 있었던 질환 또는 상태를 구분하는 정보입니다. 입원기간 중 발생한 질환의 현황을 정확히 모니터링하여 환자안전 중심의 의료 질 평가로 전환하기 위한 필수 정보입니다.
        </p>
      </InfoCard>

      <InfoCard title="2. 입원 시 상병 구분코드">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="border-b-2 border-slate-300 p-3 bg-slate-100 font-semibold text-slate-700">구분코드</th>
                <th className="border-b-2 border-slate-300 p-3 bg-slate-100 font-semibold text-slate-700">정의</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-slate-50">
                <td className="border-b border-slate-200 p-3"><strong className="font-mono font-bold text-green-600">Y</strong> (Yes)</td>
                <td className="border-b border-slate-200 p-3">해당 상병이 입원 당시에 존재함</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="border-b border-slate-200 p-3"><strong className="font-mono font-bold text-red-600">N</strong> (No)</td>
                <td className="border-b border-slate-200 p-3">해당 상병이 입원 당시에 존재하지 않음</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="border-b border-slate-200 p-3"><strong className="font-mono font-bold text-yellow-600">U</strong> (Unknown)</td>
                <td className="border-b border-slate-200 p-3">해당 상병이 입원 당시에 존재하였는지를 결정할 수 있는 기록이 충분하지 못함</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="border-b border-slate-200 p-3"><strong className="font-mono font-bold text-purple-600">W</strong> (Clinically undetermined)</td>
                <td className="border-b border-slate-200 p-3">해당 상병이 입원 당시에 존재하였는지를 의료제공자가 임상적으로 결정할 수 없음</td>
              </tr>
               <tr className="hover:bg-slate-50">
                <td className="border-b border-slate-200 p-3"><strong className="font-mono font-bold text-slate-500">E</strong> (Exempt)</td>
                <td className="border-b border-slate-200 p-3">예외상병</td>
              </tr>
            </tbody>
          </table>
        </div>
      </InfoCard>

      <InfoCard title="3. 세부 원칙">
        <ol className="list-decimal list-inside space-y-4 text-slate-700">
          <li>
            입원 시 또는 입원 이전에 진단받은 상병 또는 상태는 ‘Y’ 로 기재한다.
            <ul className="list-disc list-inside mt-2 ml-4 text-sm text-slate-600 space-y-1">
              <li>* 입원 이전 외래나 응급실 등에서 발생하거나 발견된 상병 또는 상태도 포함한다.</li>
              <li>(예시 1) 고혈압, 당뇨병, 천식 등 만성질환으로 입원 당시 과거력으로 확인된 경우</li>
              <li>(예시 2) 백내장으로 통원수술을 받았고, 직후에 발생한 심방세동으로 입원한 경우</li>
            </ul>
          </li>
          <li>
            입원 중 진단되었거나, 퇴원 시 최종진단에 가능한, 의심되는, 배제로 기록되어 있는 경우, 입원 시 존재하였다는 것이 명확한 상병 또는 상태는 ‘Y’ 로 기재한다.
            <div className="my-2 p-3 border border-slate-300 bg-slate-50 rounded-md">
              <p className="font-semibold text-slate-800">&lt; 입원 시 존재하였다는 것이 명확한 상병 또는 상태 &gt;</p>
              <ul className="list-disc list-inside mt-1 ml-4 text-sm text-slate-600">
                <li>입원 시 관련된 증상, 징후 또는 검사결과가 기록되어 있는 경우</li>
                <li>입원 시 기록 상 가능한, 의심되는, 배제의 내용이 기록되어 있는 경우</li>
              </ul>
            </div>
            <ul className="list-disc list-inside mt-2 ml-4 text-sm text-slate-600 space-y-1">
              <li>(예시 1) 심한기침과 호흡곤란에 대한 진단적 검사를 위해 입원하였고, 입원 중 조직검사로 ‘폐암’ 을 진단받은 경우</li>
              <li>(예시 2) 가슴통증으로 심근경색 의심 하 입원하여 최종적으로 ‘심근경색’ 을 진단받은 경우</li>
              <li>(예시 3) 고혈당으로 입원하여 입원 중 검사를 통해 ‘혈당 조절이 되지 않는 당뇨병’ 을 진단받은 경우</li>
            </ul>
          </li>
          <li>
            입원 중 진단받은 만성질환은 입원 시 존재여부가 확인되지 않더라도 ‘Y’ 로 기재한다.
            <ul className="list-disc list-inside mt-2 ml-4 text-sm text-slate-600 space-y-1">
              <li>(예시) 입원 당시 기록 상 관련 증상, 진단 등 확인되지 않으나, 입원 중 만성 부비동염을 진단받은 경우</li>
            </ul>
          </li>
          <li>
            입원 시 존재하지 않은 상병 또는 상태는 ‘N’ 으로 기재한다.
            <ul className="list-disc list-inside mt-2 ml-4 text-sm text-slate-600 space-y-1">
              <li>(예시 1) 고관절 수술을 위해 입원하였고 수술 후 감염(수술 후 발열)으로 항생제가 투여된 경우</li>
              <li>(예시 2) 입원 후 낙상, 약물 부작용</li>
            </ul>
          </li>
          <li>
            입원 시 존재하였는지에 대한 기록이 없거나 불명확한 많은 상병 또는 상태는 ‘U’ 로 기재한다. 단, 의무기록이 불명확하다면 ‘U’ 로 기재하기 전에 의사의 확인이 필요하며, ‘U’ 코드는 매우 제한적인 상황에서만 사용되어야 한다.
          </li>
          <li>
            입원 시 존재하였는지를 임상적으로 판단할 수 없다고 기록되어 있는 상병 또는 상태는 ‘W’ 로 기재한다.
            <ul className="list-disc list-inside mt-2 ml-4 text-sm text-slate-600 space-y-1">
              <li>(예시 1) 환자가 정상 분만을 하고 입원을 하여 모유수유를 할 때 유방에 농양이 보임. 의료진은 유방의 농양이 입원 시 존재하였는지 여부를 임상적으로 판단할 수 없음으로 기재</li>
              <li>(예시 2) 폐렴과 고열로 입원한 환자가 급속히 악화되어 패혈증에 빠짐. 퇴원 시 최종 진단은 패혈증과 폐렴이었으며 의료진은 입원 시 패혈증 여부가 확실하지 않은 것으로 기재</li>
            </ul>
          </li>
          <li>
            두 개 이상의 상병 또는 상태, 만성질환의 급성악화를 표현하는 상병 또는 상태에서 모든 내용이 입원 시부터 존재한 경우는 ‘Y’ 로, 입원 시에 하나라도 존재하지 않는 내용이 있는 경우는 ‘N’ 으로 기재한다.
            <ul className="list-disc list-inside mt-2 ml-4 text-sm text-slate-600 space-y-1">
                <li>(예시 1) 혈뇨를 동반한 전립선 증식증으로 입원한 경우(PoA Y)</li>
                <li>(예시 2) 천공이 있는 심이지장 궤양으로 입원한 경우(PoA Y)</li>
                <li>(예시 3) 급성악화를 동반한 상세불명의 만성폐쇄성폐질환으로 입원한 경우(PoA Y)</li>
                <li>(예시 4) 출혈이 있는 급성 위궤양) 급성 위궤양으로 입원하였고, 입원 기간 중 출혈이 발생한 경우(PoA N)</li>
                <li>(예시 5) 간성혼수가 있는 델타-병원체를 가진 급성 B형 간염) 급성 B형 간염으로 입원하였고, 입원기간 중 간성혼수가 발생한 경우(PoA N)</li>
                <li>(예시 6) 급성악화를 동반한 상세불명의 만성폐쇄성폐질환) 상세불명의 만성폐쇄성 폐질환으로 입원하였고, 입원 기간 중 급성악화가 된 경우(PoA N)</li>
            </ul>
          </li>
          <li>
            감염원을 포함하는 감염코드는 감염원이 입원 이후에 밝혀졌다고 하더라도 입원 시 감염체를 확인하기 위한 검사를 시행했거나 감염의 증상이 입원 시에 있었다면 ‘Y’ 로 기재한다.
            <ul className="list-disc list-inside mt-2 ml-4 text-sm text-slate-600 space-y-1">
                <li>(예시) 폐렴으로 입원하여 균 배양검사를 시행하였고, 며칠 후 검사결과 폐렴간균이 나와 ‘폐렴간균에 의한 폐렴’ 으로 진단된 경우</li>
            </ul>
          </li>
          <li>
            입원 기간에 분만은 하였는지 여부는 입원 시 상병 코드에 영향을 미치지 않으며, 임신의 합병증이나 산과적 상병 또는 상태가 입원 시 존재하였다면 ‘Y’ 로, 입원 시 존재하지 않았다면 ‘N’ 으로 기재한다. (산과관련 병태 우선 적용)
            <ul className="list-disc list-inside mt-2 ml-4 text-sm text-slate-600 space-y-1">
                <li>(예시 1) 분만없는 조기진통) 조기진통으로 입원하여 분만하지 않고 퇴원한 경우(PoA Y)</li>
                <li>(예시 2) 분만 후 출혈) 입원하여 분만을 시행하였고, 분만 후 출혈이 발생한 경우(PoA N)</li>
                <li>(예시 3) 고도 회음열상) 입원하여 분만 중 고도 회음열상이 발생한 경우(PoA N)</li>
            </ul>
          </li>
          <li>
            신생아는 출생 이전까지는 입원으로 간주되지 않으므로 출생 시 존재가 확인되었거나, 자궁 내에서 분만 또는 분만 중 발생한 상병 또는 상태는 ‘Y’ 로 기재한다.
            <ul className="list-disc list-inside mt-2 ml-4 text-sm text-slate-600 space-y-1">
                <li>(예시 1) 신생아 태변흡인) 출산 당시 신생아 태변흡인이 발생한 경우</li>
                <li>(예시 2) 태아 서맥) 제왕절개 분만으로 태어난 신생아가 분만 중 태아 서맥이 발생한 경우</li>
                <li>(예시 3) 선천폐렴, 선천성 음낭수종 등(PoA 예외코드 목록에 해당하지 않은 선천성 상병)</li>
            </ul>
          </li>
          <li>
            PoA 예외코드 목록에 해당하는 상병 또는 상태는 ‘E’ 로 기재한다.
          </li>
        </ol>
      </InfoCard>
      
      <InfoCard title="4. 입원 시 상병 코딩사례">
        <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-2">사례 1: 입원 후 발생한 합병증</h4>
                <p className="text-sm text-gray-600 mb-3"><strong>상황:</strong> 환자는 전립선 비대증으로 계획된 전립선 절제술을 위해 입원했습니다. 수술 2일 후 39℃의 고열이 발생하여 '수술 후 감염'이 의심되어 항생제 치료 후 퇴원했습니다. 최종 진단은 '달리 분류되지 않은 처치에 따른 감염(T81.4)'입니다.</p>
                <div className="bg-white p-3 rounded-md border border-gray-200">
                    <p><strong>올바른 PoA 코드: <span className="font-mono bg-red-100 text-red-700 px-2 py-1 rounded">N</span></strong></p>
                    <p className="mt-2 text-sm text-gray-700"><strong>해설:</strong> 감염은 입원 시점에는 없었고 수술 후에 발생한 합병증입니다. PoA 코딩 원칙에 따라, 입원 시 존재하지 않은 상병 또는 상태는 'N'으로 기재해야 합니다. 환자는 입원 당시 감염 증상이 없었고 수술 후에 발열이 시작되었으므로 입원 후 발생한 것으로 판단해야 합니다.</p>
                </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-2">사례 2: 입원 원인이 된 상태</h4>
                <p className="text-sm text-gray-600 mb-3"><strong>상황:</strong> 37주 산모가 질 출혈(vaginal bleeding)을 주소로 입원했습니다. 입원 시 초음파에서 전치태반이 확인되었고, 응급 제왕절개술(O82.1)을 시행했습니다. 산모와 아기 모두 건강하게 퇴원했습니다.</p>
                <div className="bg-white p-3 rounded-md border border-gray-200">
                    <p><strong>올바른 PoA 코드: <span className="font-mono bg-green-100 text-green-700 px-2 py-1 rounded">Y</span></strong></p>
                    <p className="mt-2 text-sm text-gray-700"><strong>해설:</strong> PoA 코딩 원칙에 따라, 분만 여부는 PoA 코드에 영향을 주지 않으며 임신의 합병증이나 산과적 상태가 입원 시 존재했다면 'Y'로 기재합니다. 이 사례에서 응급 제왕절개술의 원인이 된 질 출혈과 전치태반은 모두 입원 시점에 확인된 상태이므로, 그 결과로 시행된 O82.1 코드 역시 'Y'로 부여해야 합니다.</p>
                </div>
            </div>
        </div>
      </InfoCard>
    </div>
  );
};

export default LearningMaterial;