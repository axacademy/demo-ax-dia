
import { SURVEY_DATA } from './constants';
import type { Answers, AnalysisResult } from './types';

export const SAMPLE_ANSWERS: Answers = {};

SURVEY_DATA.forEach(category => {
    category.subCategories.forEach(subCategory => {
        subCategory.questions.forEach(question => {
            let score = 3; // Default average score
            
            // Assign scores based on category to create a varied report
            switch (category.id) {
                case 'cat1': // AI 준비도 -> Weak area
                    score = Math.floor(Math.random() * 2) + 2; // Score: 2 or 3
                    break;
                case 'cat2': // AI 리더십 -> Strong area
                    score = Math.floor(Math.random() * 2) + 4; // Score: 4 or 5
                    break;
                case 'cat3': // 프로세스 우수성 -> Average area
                    score = Math.floor(Math.random() * 2) + 3; // Score: 3 or 4
                    break;
                case 'cat4': // Value Chain 활용도 -> Strong area
                    score = Math.floor(Math.random() * 2) + 4; // Score: 4 or 5
                    break;
                case 'cat5': // AI 기반 비즈니스 모델 혁신 -> Weak area
                    score = Math.floor(Math.random() * 2) + 2; // Score: 2 or 3
                    break;
                default:
                    score = 3;
            }
            SAMPLE_ANSWERS[question.id] = score;
        });
    });
});

export const SAMPLE_ANALYSIS_RESULT: AnalysisResult = {
  overallScore: 3.48,
  categoryScores: [
    { name: 'AI 준비도', score: 2.53 },
    { name: 'AI 리더십', score: 4.47 },
    { name: '프로세스 우수성', score: 3.50 },
    { name: 'Value Chain 활용도', score: 4.49 },
    { name: 'AI 기반 비즈니스 모델 혁신', score: 2.40 },
  ],
  subCategoryScores: [
    { name: '조직 구조 및 거버넌스', score: 2.6 },
    { name: '변화 준비도', score: 2.4 },
    { name: 'AI 전문성', score: 2.6 },
    { name: 'AI 비전 및 전략', score: 4.4 },
    { name: 'AI 투자 및 지원', score: 4.6 },
    { name: 'AI 윤리 및 책임', score: 4.4 },
    { name: 'AI 기반 KPI 측정', score: 3.6 },
    { name: '프로세스 자동화', score: 3.4 },
    { name: '데이터 활용', score: 3.6 },
    { name: 'AI 시스템 통합', score: 3.4 },
    { name: 'AI 기반 경영지원 및 재무 관리', score: 4.4 },
    { name: 'AI 기반 R&D 혁신', score: 4.6 },
    { name: 'AI 기반 제조 프로세스 개선', score: 4.4 },
    { name: 'AI 기반 물류 최적화', score: 4.6 },
    { name: 'AI 기반 마케팅 최적화', score: 4.4 },
    { name: 'AI 기반 서비스 효율화', score: 4.6 },
    { name: 'AI 도입의 비즈니스 가치', score: 2.4 },
    { name: '데이터 활용 혁신', score: 2.4 },
  ],
  overallAnalysis: '조직의 AI 트랜스포메이션 역량은 전반적으로 **보통 수준**이나, 역량별 편차가 매우 큰 **\'불균형 성장\'** 단계에 있습니다. **AI 리더십(4.47)** 및 **Value Chain 활용도(4.49)** 분야에서 강력한 실행력을 보여주고 있지만, **AI 준비도(2.53)**와 **비즈니스 모델 혁신(2.40)** 영역의 기반이 취약하여 전사적인 확산에 어려움을 겪을 수 있습니다. 장기적인 성공을 위해서는 취약 영역에 대한 체계적인 보완이 시급합니다.',
  strengths: [
    {
      title: '강력한 리더십과 명확한 AI 비전',
      analysis: '조직은 **AI 리더십(4.47)**, 특히 **AI 비전 및 전략(4.40)**과 **AI 투자 및 지원(4.60)** 부문에서 매우 높은 점수를 기록했습니다. 이는 경영진이 AI의 중요성을 명확히 인지하고, 전략적 방향성을 제시하며, 필요한 자원을 적극적으로 지원하고 있음을 의미합니다. 이러한 강력한 리더십은 조직 구성원들에게 동기를 부여하고, AI 트랜스포메이션의 추진 동력을 확보하는 핵심적인 역할을 합니다.'
    },
    {
      title: 'Value Chain 내 탁월한 AI 활용 능력',
      analysis: 'Value Chain 전반에 걸쳐 AI를 효과적으로 활용하는 능력이 뛰어납니다. 특히 **AI 기반 R&D 혁신(4.60)**과 **서비스 효율화(4.60)** 부문에서 높은 성과를 보이며, 이는 제품 개발과 고객 서비스 영역에서 AI를 통한 가시적인 성과를 창출하고 있음을 보여줍니다. 이는 단기적인 ROI 확보와 시장 경쟁력 강화에 크게 기여하고 있습니다.'
    }
  ],
  weaknesses: [
    {
      title: '전사적 AI 도입을 위한 준비 체계 미흡',
      analysis: '가장 시급한 개선 영역은 **AI 준비도(2.53)** 입니다. 특히 **변화 준비도(2.40)**와 **AI 전문성(2.60)** 점수가 낮게 나타났습니다. 이는 AI 도입에 대한 전사적인 공감대가 부족하고, 변화에 대한 구성원들의 저항이 존재하며, 핵심 AI 인력이 부족함을 시사합니다. 이 문제가 해결되지 않으면, 우수한 AI 기술이나 솔루션을 도입하더라도 조직 내부에 성공적으로 안착시키기 어렵고, \'기술 따로, 비즈니스 따로\' 현상이 발생할 수 있습니다.'
    },
    {
      title: 'AI를 활용한 비즈니스 모델 혁신 전략 부재',
      analysis: 'AI를 기존 업무 효율화 도구를 넘어 새로운 비즈니스 가치를 창출하는 데 활용하는 **AI 기반 비즈니스 모델 혁신(2.40)** 역량이 매우 부족합니다. 이는 조직이 AI의 방어적 활용(비용 절감, 효율화)에만 머물러 있으며, 공격적 활용(신규 시장 창출, 신사업 모델 개발)으로 나아가지 못하고 있음을 의미합니다. 시장의 패러다임이 AI 중심으로 빠르게 변화하는 상황에서, 이러한 약점은 장기적인 성장 동력을 잃게 만드는 심각한 리스크가 될 수 있습니다.'
    }
  ],
  recommendations: [
    {
      category: 'AI 준비도',
      recommendations: '- **(단기)** 전사 AI 리터러시 향상 교육 프로그램을 즉시 시행하여 AI에 대한 이해도와 공감대를 형성해야 합니다.\n- **(중기)** 직무별 AI 역량 모델을 정의하고, 체계적인 인재 양성 및 외부 전문가 채용 계획을 수립해야 합니다.'
    },
    {
      category: 'AI 리더십',
      recommendations: '- **(단기)** 현재의 강력한 리더십을 바탕으로, 성공적인 AI 도입 사례를 적극적으로 발굴하고 전사에 공유하여 성공 경험을 확산시켜야 합니다.\n- **(중기)** AI 윤리 가이드라인을 구체적으로 수립하고, 관련 위원회를 조직하여 책임 있는 AI 활용 체계를 구축해야 합니다.'
    },
    {
      category: '프로세스 우수성',
      recommendations: '- **(단기)** 데이터 거버넌스 체계를 재정비하고, 데이터 품질 관리 프로세스를 강화해야 합니다.\n- **(장기)** 전사 데이터 플랫폼을 고도화하여 현업 부서에서도 쉽게 데이터를 분석하고 활용할 수 있는 환경을 구축해야 합니다.'
    },
    {
      category: 'Value Chain 활용도',
      recommendations: '- **(단기)** 현재 성공적으로 운영 중인 R&D, 서비스 분야의 AI 활용 사례를 표준화하여 다른 Value Chain 영역으로 확산시키는 것을 고려해야 합니다.\n- **(중기)** 제조, 물류 등 상대적으로 점수가 낮은 영역에 대한 AI 도입 파일럿 프로젝트를 추진하여 성공 가능성을 검증해야 합니다.'
    },
    {
      category: 'AI 기반 비즈니스 모델 혁신',
      recommendations: '- **(단기)** 경영진과 핵심 인력들이 참여하는 \'AI 신사업 아이디어 워크숍\'을 정기적으로 개최하여 혁신적인 아이디어를 발굴해야 합니다.\n- **(장기)** AI 기술을 활용한 신규 서비스나 제품 프로토타입을 빠르게 개발하고 시장의 피드백을 받는 \'린 스타트업\' 방식의 접근을 도입해야 합니다.'
    }
  ]
};
