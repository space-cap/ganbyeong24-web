import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export const HomePage = () => {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl font-bold mb-6">믿을 수 있는 간병 매칭 서비스</h1>
                    <p className="text-xl mb-8 text-primary-100">
                        24시간 언제든지 간병 서비스를 신청하고, 전문 간병사를 만나보세요
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link to="/care-request">
                            <Button size="lg" variant="secondary">
                                간병 신청하기
                            </Button>
                        </Link>
                        <Link to="/caregiver-register">
                            <Button size="lg" variant="outline" className="bg-white text-primary-600 hover:bg-gray-100">
                                간병사 등록하기
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">서비스 소개</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card variant="elevated">
                            <CardHeader>
                                <CardTitle>🏥 간편한 신청</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600">
                                    간단한 정보 입력만으로 간병 서비스를 신청할 수 있습니다.
                                </p>
                            </CardContent>
                        </Card>
                        <Card variant="elevated">
                            <CardHeader>
                                <CardTitle>👨‍⚕️ 전문 간병사</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600">
                                    경력과 자격증을 갖춘 전문 간병사를 매칭해드립니다.
                                </p>
                            </CardContent>
                        </Card>
                        <Card variant="elevated">
                            <CardHeader>
                                <CardTitle>📞 24시간 상담</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600">
                                    언제든지 전화 상담을 통해 맞춤형 서비스를 제공합니다.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-6">지금 바로 시작하세요</h2>
                    <p className="text-gray-600 mb-8">
                        간병24 앱을 다운로드하여 더 편리하게 이용하실 수 있습니다
                    </p>
                    <Button size="lg">
                        앱 다운로드 (Google Play)
                    </Button>
                </div>
            </section>
        </div>
    );
};
