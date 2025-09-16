import React from 'react';
import { useAppContext } from '../contexts/AppContext';

// Main Illustration for the hero section
const AITransformationIllustration = () => (
    <div className="rounded-xl overflow-hidden border border-slate-700/50 bg-slate-900/20 p-2">
        <svg viewBox="0 0 500 350" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                 <radialGradient id="bgGradient" cx="50%" cy="50%" r="70%">
                    <animate begin="0.5s" attributeName="r" dur="8s" values="70%;75%;70%" repeatCount="indefinite" />
                    <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="#1e293b" stopOpacity="0"/>
                </radialGradient>
                <pattern id="plus-pattern" width="50" height="50" patternUnits="userSpaceOnUse">
                     <animateTransform
                        begin="0.5s"
                        attributeName="patternTransform"
                        type="rotate"
                        from="0 25 25"
                        to="360 25 25"
                        dur="120s"
                        repeatCount="indefinite"
                    />
                    <path d="M25 20 V30 M20 25 H30" stroke="#3b82f6" strokeWidth="1" opacity="0.5" />
                </pattern>
                <mask id="fade-mask">
                    <rect width="500" height="350" fill="url(#mask-gradient)" />
                    <radialGradient id="mask-gradient" cx="50%" cy="50%" r="50%">
                        <animate begin="0.5s" attributeName="r" dur="8s" values="50%;48%;50%" repeatCount="indefinite" />
                        <stop offset="0%" stopColor="white" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </radialGradient>
                </mask>
            </defs>

            <rect width="500" height="350" fill="transparent"/>
            <circle cx="250" cy="175" r="170" fill="url(#bgGradient)"/>
            
            <rect width="500" height="350" fill="url(#plus-pattern)" mask="url(#fade-mask)" />
        </svg>
    </div>
);


// Icons for the feature section
const IconSystematic = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-blue-400 mb-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const IconDataDriven = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-blue-400 mb-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0 0 20.25 18V5.25A2.25 2.25 0 0 0 18 3H6A2.25 2.25 0 0 0 3.75 5.25v12.75A2.25 2.25 0 0 0 6 20.25Z" />
    </svg>
);

const IconStrategic = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-blue-400 mb-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
    </svg>
);

const Welcome: React.FC = () => {
    const { startSurvey, showResults } = useAppContext();
    return (
        <div>
            {/* Hero Section */}
            <main className="container mx-auto px-6 py-20 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
                    <div className="text-center lg:text-left lg:col-span-3">
                        <p className="text-xl md:text-2xl font-semibold text-blue-300 mb-4">
                            “당신의 조직은 AI트랜스포메이션을 추진할 준비가 되어 있습니까?”
                        </p>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
                            AI 트랜스포메이션 <br /> 역량 진단
                        </h1>
                        <p className="mt-6 text-lg text-slate-300 max-w-xl mx-auto lg:mx-0">
                             AI 준비도부터 비즈니스 모델 혁신까지, 전방위 AI트랜스포메이션 역량진단 제공.
                        </p>
                        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button
                                onClick={startSurvey}
                                className="bg-blue-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-blue-600 transition-all transform hover:scale-105 shadow-lg shadow-blue-500/20"
                            >
                                진단 샘플 설문보기
                            </button>
                            <button
                                onClick={showResults}
                                className="bg-slate-800/50 text-slate-200 font-bold py-3 px-8 rounded-lg text-lg border border-slate-600 hover:bg-slate-700/70 transition-all shadow-md text-center"
                            >
                                진단 샘플 결과보기
                            </button>
                        </div>
                         <div className="mt-8 text-center lg:text-left">
                            <a href="https://digitaltransformation.co.kr/ax-contact/" target="_blank" rel="noopener noreferrer" className="text-base font-medium text-slate-300 hover:text-blue-400 transition-colors">
                                AI트랜스포메이션 역량진단 문의하기 &rarr;
                            </a>
                        </div>
                    </div>
                    <div className="hidden lg:block lg:col-span-2">
                         <AITransformationIllustration />
                    </div>
                </div>
            </main>
            
            {/* Features Section */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold text-white">왜 진단이 필요한가요?</h2>
                        <p className="mt-4 text-slate-300">
                           AI 트랜스포메이션의 성공은 단순한 기술 도입이 아니라 조직 전반의 역량 강화에서 시작됩니다. 이 진단은 현재 위치를 명확히 파악하고, 앞으로 나아갈 방향을 제시하는 나침반이 됩니다.
                        </p>
                    </div>

                    <div className="text-center max-w-3xl mx-auto mt-16">
                         <h2 className="text-3xl font-bold text-white">무엇을 얻을 수 있나요?</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                        <div className="bg-slate-800/60 border border-slate-700 backdrop-blur-sm p-8 rounded-xl shadow-sm text-center">
                            <IconSystematic />
                            <h3 className="text-xl font-bold mb-2 text-white">체계적인 평가</h3>
                            <p className="text-slate-300 mb-4">5가지 핵심 역량을 중심으로 객관적인 점수를 통해 진단합니다.</p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {['AI 준비도', 'AI 리더십', '프로세스 우수성', 'Value Chain 활용도', 'AI 기반 비즈니스 모델 혁신'].map(item => (
                                    <span key={item} className="bg-slate-700/50 text-slate-200 text-xs font-medium px-3 py-1 rounded-full border border-slate-600">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="bg-slate-800/60 border border-slate-700 backdrop-blur-sm p-8 rounded-xl shadow-sm text-center">
                            <IconDataDriven />
                            <h3 className="text-xl font-bold mb-2 text-white">데이터 기반 분석</h3>
                            <p className="text-slate-300 mb-4">강점·약점·격차를 심층적으로 파악</p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {['종합역량점수', '각 분야별 역량 점수', '세부역량현황'].map(item => (
                                    <span key={item} className="bg-slate-700/50 text-slate-200 text-xs font-medium px-3 py-1 rounded-full border border-slate-600">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="bg-slate-800/60 border border-slate-700 backdrop-blur-sm p-8 rounded-xl shadow-sm text-center">
                             <IconStrategic />
                            <h3 className="text-xl font-bold mb-2 text-white">전략적 권장 사항</h3>
                            <p className="text-slate-300 mb-4">단기/중기/장기 실행 과제 제시</p>
                             <div className="flex flex-wrap justify-center gap-2">
                                {['조직의 강점', '개선 필요 영역', '실행 권장 사항'].map(item => (
                                    <span key={item} className="bg-slate-700/50 text-slate-200 text-xs font-medium px-3 py-1 rounded-full border border-slate-600">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Final CTA Section */}
            <section className="py-24">
                 <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">지금, 조직의 AI트랜스포메이션 역량을 진단하세요.</h2>
                    <p className="mt-4 text-lg text-slate-300 max-w-3xl mx-auto">
                        현재 조직의 AI트랜스포메이션 추진 역량을 파악하고 실행 가능한 전략 로드맵을 마련하세요.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={startSurvey}
                            className="bg-blue-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-blue-600 transition-all transform hover:scale-105 shadow-lg shadow-blue-500/20"
                        >
                            진단 샘플 설문보기
                        </button>
                        <button
                            onClick={showResults}
                            className="bg-slate-800/50 text-slate-200 font-bold py-3 px-8 rounded-lg text-lg border border-slate-600 hover:bg-slate-700/70 transition-all shadow-md text-center"
                        >
                            진단 샘플 결과보기
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900/50 border-t border-slate-800">
                <div className="container mx-auto px-6 py-6 text-center text-slate-400">
                    &copy; {new Date().getFullYear()} AI Capability Diagnosis. All Rights Reserved.
                </div>
            </footer>
        </div>
    );
};

export default Welcome;