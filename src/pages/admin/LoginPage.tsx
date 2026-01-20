import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { useToast } from '@/hooks/useToast';

export const LoginPage = () => {
    const navigate = useNavigate();
    const { signIn } = useAuth();
    const { toast, showToast, hideToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email || !password) {
            showToast('이메일과 비밀번호를 입력해주세요.', 'error');
            return;
        }

        try {
            setIsLoading(true);
            await signIn(email, password);
            showToast('로그인 성공!', 'success');

            // 대시보드로 이동
            setTimeout(() => {
                navigate('/admin/dashboard');
            }, 1000);
        } catch (error: any) {
            console.error('로그인 오류:', error);
            showToast(error.message || '로그인 중 오류가 발생했습니다.', 'error');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">간병24</h1>
                    <p className="mt-2 text-gray-600">관리자 로그인</p>
                </div>

                <Card variant="elevated">
                    <CardHeader>
                        <CardTitle>로그인</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <Input
                                label="이메일"
                                type="email"
                                placeholder="admin@ganbyeong24.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="email"
                            />

                            <Input
                                label="비밀번호"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                            />

                            <Button
                                type="submit"
                                className="w-full"
                                isLoading={isLoading}
                                disabled={isLoading}
                            >
                                로그인
                            </Button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600">
                                관리자 계정이 필요합니다
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Toast 알림 */}
            {toast.isVisible && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={hideToast}
                />
            )}
        </div>
    );
};
