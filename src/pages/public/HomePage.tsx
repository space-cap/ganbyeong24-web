import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { StructuredData } from '@/components/seo/StructuredData';
import heroBackground from '@/assets/images/hero-background.png';
import serviceIllustration from '@/assets/images/service-illustration.png';
import appMockup from '@/assets/images/app-mockup.png';

export const HomePage = () => {
    return (
        <div className="min-h-screen">
            {/* SEO Structured Data */}
            <StructuredData type="LocalBusiness" />
            <StructuredData type="Service" />
            <StructuredData type="Organization" />
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white py-24 md:py-32 overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-20"
                    style={{ backgroundImage: `url(${heroBackground})` }}
                ></div>
                <div className="absolute inset-0 bg-black opacity-30"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Text Content */}
                        <div className="text-center md:text-left">
                            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                                믿을 수 있는<br />
                                간병 매칭 서비스
                            </h1>
                            <p className="text-lg md:text-2xl mb-10 text-primary-50">
                                24시간 언제든지 간병 서비스를 신청하고,<br />
                                경력과 자격을 갖춘 전문 간병사를 만나보세요
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                <Link to="/care-request">
                                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-primary-700 shadow-lg">
                                        🏥 간병 신청하기
                                    </Button>
                                </Link>
                                <Link to="/caregiver-register">
                                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-primary-700 shadow-lg">
                                        👨‍⚕️ 간병사 등록하기
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Hero Image */}
                        <div className="hidden md:block">
                            <img
                                src={heroBackground}
                                alt="전문 간병 서비스"
                                className="rounded-2xl shadow-2xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">왜 간병24인가요?</h2>
                        <p className="text-gray-600 text-lg">간병24만의 특별한 서비스를 경험해보세요</p>
                    </div>

                    {/* Service Illustration */}
                    <div className="mb-16 flex justify-center">
                        <img
                            src={serviceIllustration}
                            alt="서비스 소개"
                            className="max-w-3xl w-full rounded-2xl shadow-lg"
                        />
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <Card variant="elevated" className="hover:shadow-xl transition-shadow">
                            <CardHeader>
                                <div className="text-5xl mb-4 text-center">🏥</div>
                                <CardTitle className="text-center">간편한 신청</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 text-center">
                                    복잡한 절차 없이 간단한 정보 입력만으로<br />
                                    빠르게 간병 서비스를 신청할 수 있습니다.
                                </p>
                            </CardContent>
                        </Card>
                        <Card variant="elevated" className="hover:shadow-xl transition-shadow">
                            <CardHeader>
                                <div className="text-5xl mb-4 text-center">👨‍⚕️</div>
                                <CardTitle className="text-center">전문 간병사</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 text-center">
                                    경력과 자격증을 검증받은<br />
                                    전문 간병사를 매칭해드립니다.
                                </p>
                            </CardContent>
                        </Card>
                        <Card variant="elevated" className="hover:shadow-xl transition-shadow">
                            <CardHeader>
                                <div className="text-5xl mb-4 text-center">📞</div>
                                <CardTitle className="text-center">24시간 상담</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 text-center">
                                    언제든지 전화 상담을 통해<br />
                                    맞춤형 서비스를 제공합니다.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">이용 방법</h2>
                        <p className="text-gray-600 text-lg">간단한 3단계로 시작하세요</p>
                    </div>

                    {/* 간병 신청 프로세스 */}
                    <div className="mb-16">
                        <h3 className="text-2xl font-bold text-center mb-8 text-primary-700">간병 신청 프로세스</h3>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                    1
                                </div>
                                <h4 className="text-xl font-semibold mb-2">정보 입력</h4>
                                <p className="text-gray-600">
                                    환자 정보와 간병 기간을<br />
                                    입력해주세요
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                    2
                                </div>
                                <h4 className="text-xl font-semibold mb-2">상담 진행</h4>
                                <p className="text-gray-600">
                                    담당자가 전화드려<br />
                                    자세한 상담을 진행합니다
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                    3
                                </div>
                                <h4 className="text-xl font-semibold mb-2">간병사 매칭</h4>
                                <p className="text-gray-600">
                                    조건에 맞는 전문 간병사를<br />
                                    매칭해드립니다
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* 간병사 등록 프로세스 */}
                    <div>
                        <h3 className="text-2xl font-bold text-center mb-8 text-primary-700">간병사 등록 프로세스</h3>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                    1
                                </div>
                                <h4 className="text-xl font-semibold mb-2">등록 신청</h4>
                                <p className="text-gray-600">
                                    경력과 자격증 정보를<br />
                                    입력해주세요
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                    2
                                </div>
                                <h4 className="text-xl font-semibold mb-2">검토 및 승인</h4>
                                <p className="text-gray-600">
                                    담당자가 등록 내용을<br />
                                    검토하고 승인합니다
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                    3
                                </div>
                                <h4 className="text-xl font-semibold mb-2">매칭 시작</h4>
                                <p className="text-gray-600">
                                    조건에 맞는 간병 요청이<br />
                                    있을 때 연락드립니다
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* App Download Section */}
            <section className="py-20 bg-gradient-to-r from-primary-50 to-primary-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* App Mockup */}
                        <div className="flex justify-center">
                            <img
                                src={appMockup}
                                alt="간병24 앱"
                                className="max-w-md w-full drop-shadow-2xl"
                            />
                        </div>

                        {/* Text Content */}
                        <div className="text-center md:text-left">
                            <div className="text-5xl mb-6">📱</div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">지금 바로 시작하세요</h2>
                            <p className="text-gray-700 text-lg mb-8">
                                간병24 앱을 다운로드하여 더 편리하게 이용하실 수 있습니다.<br />
                                언제 어디서나 간병 서비스를 신청하고 관리하세요.
                            </p>
                            <a
                                href="https://play.google.com/store/apps/details?id=com.ganbyeong24"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block"
                            >
                                <Button size="lg" className="shadow-lg">
                                    <span className="flex items-center gap-2">
                                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                                        </svg>
                                        Google Play에서 다운로드
                                    </span>
                                </Button>
                            </a>
                            <p className="text-sm text-gray-600 mt-4">
                                * 현재 Android 앱만 제공됩니다
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
