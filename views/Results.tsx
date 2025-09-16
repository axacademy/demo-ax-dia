import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { AnalysisResult, AnalysisItem, CategorizedRecommendation } from '../types';
import Card from '../components/Card';
import RadarChartComponent from '../components/RadarChartComponent';
import BarChartComponent from '../components/BarChartComponent';
import StatCard from '../components/StatCard';
import { useAppContext } from '../contexts/AppContext';
import { SAMPLE_ANALYSIS_RESULT } from '../sampleData';

// This is to avoid TS errors for libraries loaded via CDN
declare const jspdf: any;
declare const html2canvas: any;

const AnalysisSection: React.FC<{ title: string; items: AnalysisItem[] }> = ({ title, items }) => {
    return (
        <section>
            <h3 className="text-xl font-bold text-white pb-4 mb-4 border-b border-slate-700">
                {title}
            </h3>
            <div className="space-y-6">
                {items.map((item, index) => (
                    <div key={index}>
                        <h4 className="font-bold text-lg text-slate-100 mb-2 flex items-start">
                            <span className="text-blue-400 mr-3 mt-1.5 font-semibold text-xl leading-none">›</span>
                            <span>{item.title}</span>
                        </h4>
                        <p
                            className="pl-7 text-slate-300 leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: item.analysis.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />') }}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
};

const RecommendationsSection: React.FC<{ title: string; items: CategorizedRecommendation[] }> = ({ title, items }) => {
    return (
        <section>
            <h3 className="text-xl font-bold text-white pb-4 mb-4 border-b border-slate-700">
                {title}
            </h3>
            <div className="space-y-8">
                {items.map((cat, index) => (
                    <div key={index}>
                        <h4 className="font-semibold text-lg text-slate-100 mb-3 pb-2 border-b border-slate-800">
                            {cat.category}
                        </h4>
                        <ul className="space-y-3 list-disc pl-5">
                            {cat.recommendations.trim().split('\n').map((item, r_index) => (
                                <li key={r_index} className="text-slate-300 leading-relaxed marker:text-slate-400">
                                   <span dangerouslySetInnerHTML={{ __html: item.replace(/^- /, '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

const ResultsSkeleton: React.FC = () => (
  <div className="space-y-6">
    <div>
        <div className="h-8 bg-slate-700 rounded-md w-1/3 mb-2 animate-pulse"></div>
        <div className="h-5 bg-slate-700 rounded-md w-1/2 animate-pulse"></div>
    </div>
    <Card>
      <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8 animate-pulse">
        <div className="w-full md:w-1/3 flex-shrink-0">
          <div className="h-6 w-2/3 bg-slate-700 rounded-md mb-2"></div>
          <div className="h-12 w-1/2 bg-slate-600 rounded-md"></div>
        </div>
        <div className="flex-grow w-full">
          <div className="h-6 w-1/3 bg-slate-700 rounded-md mb-3"></div>
          <div className="h-5 w-full bg-slate-700 rounded-md mb-2"></div>
          <div className="h-5 w-5/6 bg-slate-700 rounded-md"></div>
        </div>
      </div>
    </Card>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Card key={i} className="animate-pulse">
          <div className="h-4 bg-slate-700 rounded w-2/3 mb-2"></div>
          <div className="h-8 bg-slate-600 rounded w-1/3"></div>
        </Card>
      ))}
    </div>
     <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-2 h-80 animate-pulse bg-slate-700/50"></Card>
        <Card className="lg:col-span-3 h-80 animate-pulse bg-slate-700/50"></Card>
     </div>
  </div>
);


const Results: React.FC = () => {
  const { goToWelcome } = useAppContext();
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPrinting, setIsPrinting] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLoading(true);
    // Simulate loading sample data for a smoother UI transition
    const timer = setTimeout(() => {
        setAnalysis(SAMPLE_ANALYSIS_RESULT);
        setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);
  
  const handleDownloadPdf = useCallback(() => {
    if (!reportRef.current) return;
    setIsPrinting(true);
  }, []);

  useEffect(() => {
    if (!isPrinting) return;

    const generatePdf = async () => {
        if (!reportRef.current) return;
        
        const { jsPDF } = jspdf;
        const reportElement = reportRef.current;
      
        try {
            const canvas = await html2canvas(reportElement, {
                scale: 2,
                useCORS: true,
                backgroundColor: '#ffffff'
            });
            
            const imgData = canvas.toDataURL('image/png');
            const pdfWidth = 1200;
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            
            const pdf = new jsPDF({
                orientation: 'p',
                unit: 'px',
                format: [pdfWidth, pdfHeight],
                compress: true
            });
    
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save('AI_Transformation_Diagnosis_Report.pdf');
        } catch (e) {
            console.error("Error generating PDF:", e);
        } finally {
            setIsPrinting(false);
        }
    };

    // Use a timeout to ensure the DOM has re-rendered with printing styles before capturing
    const timer = setTimeout(generatePdf, 500);

    return () => clearTimeout(timer);
  }, [isPrinting]);

  if (loading) {
    return <ResultsSkeleton />;
  }

  if (!analysis) {
    return (
      <Card>
        <div className="text-center py-12 text-red-400">
          <h2 className="text-2xl font-bold">오류 발생</h2>
          <p className="mt-2">분석 결과를 불러올 수 없습니다.</p>
          <button onClick={goToWelcome} className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-xl shadow-lg transition-colors">
            시작 화면으로 돌아가기
          </button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
        <div className="p-4 bg-yellow-500/10 border-l-4 border-yellow-500 text-yellow-300 rounded-r-lg opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <p className="font-bold">AI트랜스포메이션 역량진단 샘플진단 결과입니다.</p>
            <p>실제 진단을 시작하여 조직의 AI트랜스포메이션 역량을 확인해보세요.</p>
        </div>

        <div ref={reportRef} className={`space-y-6 p-4 sm:p-6 rounded-lg -m-4 sm:-m-6 ${isPrinting ? 'pdf-render' : ''}`} id="pdf-report">
            <Card className="opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8">
                    <div className="w-full md:w-1/3 flex-shrink-0 text-center md:text-left p-4 md:border-r md:border-slate-700 md:pr-8">
                        <h4 className="text-base font-medium text-slate-400">종합 역량 점수</h4>
                        <p className="text-5xl font-bold text-white mt-2">
                            {analysis.overallScore.toFixed(2)}
                        </p>
                        <p className="text-slate-500 text-sm">/ 5점 만점</p>
                    </div>
                    <div className="flex-grow">
                        <h4 className="text-lg font-bold text-slate-100 mb-2">종합 분석 요약</h4>
                        <p
                            className="text-slate-300 leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: analysis.overallAnalysis.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />') }}
                        />
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {analysis.categoryScores.map((item, index) => (
                   <StatCard key={item.name} title={item.name} value={item.score.toFixed(2)} style={{ animationDelay: `${300 + index * 100}ms` }} className="opacity-0 animate-fade-in-up" />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <Card className="lg:col-span-2 opacity-0 animate-fade-in-up" style={{ animationDelay: '800ms' }}>
                    <h3 className="text-lg font-semibold text-white mb-2 text-left">종합 역량 밸런스</h3>
                    <RadarChartComponent data={analysis.categoryScores} />
                </Card>
                <Card className="lg:col-span-3 opacity-0 animate-fade-in-up" style={{ animationDelay: '900ms' }}>
                    <h3 className="text-lg font-semibold text-white mb-4 text-left">세부 역량 현황</h3>
                    <BarChartComponent data={analysis.subCategoryScores} />
                </Card>
            </div>
            
            <Card className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1000ms' }}>
              <div className="space-y-12">
                <AnalysisSection title="조직의 강점" items={analysis.strengths} />
                <AnalysisSection title="개선 필요 영역" items={analysis.weaknesses} />
                <RecommendationsSection title="실행 권장 사항" items={analysis.recommendations} />
              </div>
            </Card>
      </div>
      
      <div className="mt-8 pt-6 border-t border-slate-700 flex justify-center items-center gap-4">
          <button onClick={handleDownloadPdf} className="bg-slate-800/50 hover:bg-slate-700/70 text-slate-200 font-bold py-3 px-8 rounded-xl shadow-md border border-slate-600 transition-all">
              PDF 저장
          </button>
          <button onClick={goToWelcome} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-xl transition-all">
              시작 화면으로
          </button>
      </div>
    </div>
  );
};

export default Results;