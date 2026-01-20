import { useEffect, useState } from 'react';
import type { Caregiver } from '@/types/firebase';
import { getAllCaregivers, updateCaregiverStatus } from '@/services/admin.service';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { Loading } from '@/components/ui/Loading';
import { Toast } from '@/components/ui/Toast';
import { useToast } from '@/hooks/useToast';

const STATUS_OPTIONS = [
    { value: 'all', label: '전체' },
    { value: 'pending', label: '대기 중' },
    { value: 'active', label: '활성' },
    { value: 'inactive', label: '비활성' },
];

const STATUS_LABELS: Record<string, string> = {
    pending: '대기 중',
    active: '활성',
    inactive: '비활성',
};

const STATUS_COLORS: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
};

export const CaregiversPage = () => {
    const [caregivers, setCaregivers] = useState<Caregiver[]>([]);
    const [filteredCaregivers, setFilteredCaregivers] = useState<Caregiver[]>([]);
    const [selectedCaregiver, setSelectedCaregiver] = useState<Caregiver | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const { toast, showToast, hideToast } = useToast();

    useEffect(() => {
        fetchCaregivers();
    }, []);

    useEffect(() => {
        filterCaregivers();
    }, [caregivers, statusFilter, searchQuery]);

    const fetchCaregivers = async () => {
        try {
            setIsLoading(true);
            const data = await getAllCaregivers();
            setCaregivers(data);
        } catch (error: any) {
            console.error('간병사 조회 오류:', error);
            showToast(error.message || '데이터를 불러오는 중 오류가 발생했습니다.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const filterCaregivers = () => {
        let filtered = caregivers;

        // 상태 필터
        if (statusFilter !== 'all') {
            filtered = filtered.filter((cg) => cg.status === statusFilter);
        }

        // 검색 필터
        if (searchQuery) {
            filtered = filtered.filter((cg) =>
                cg.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        setFilteredCaregivers(filtered);
    };

    const handleRowClick = (caregiver: Caregiver) => {
        setSelectedCaregiver(caregiver);
        setIsModalOpen(true);
    };

    const handleStatusChange = async (newStatus: 'pending' | 'active' | 'inactive') => {
        if (!selectedCaregiver) return;

        try {
            await updateCaregiverStatus(selectedCaregiver.id, newStatus);
            showToast('상태가 변경되었습니다.', 'success');
            setIsModalOpen(false);
            fetchCaregivers();
        } catch (error: any) {
            console.error('상태 변경 오류:', error);
            showToast(error.message || '상태 변경 중 오류가 발생했습니다.', 'error');
        }
    };

    const formatDate = (dateValue: any) => {
        // Firebase Timestamp 객체인 경우
        if (dateValue && typeof dateValue === 'object' && 'seconds' in dateValue) {
            return new Date(dateValue.seconds * 1000).toLocaleDateString('ko-KR');
        }
        // 문자열인 경우
        if (typeof dateValue === 'string') {
            return new Date(dateValue).toLocaleDateString('ko-KR');
        }
        return '-';
    };

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">간병사 관리</h1>
                <p className="text-gray-600 mt-2">총 {caregivers.length}명의 간병사가 등록되어 있습니다</p>
            </div>

            {/* 필터 및 검색 */}
            <div className="mb-6 flex flex-col sm:flex-row gap-4">
                <div className="w-full sm:w-48">
                    <Select
                        label="상태 필터"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        options={STATUS_OPTIONS}
                    />
                </div>
                <div className="flex-1">
                    <Input
                        label="검색"
                        placeholder="간병사 이름 검색"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* 테이블 */}
            <div className="bg-white rounded-lg shadow">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>이름</TableHead>
                            <TableHead>경력</TableHead>
                            <TableHead>자격증</TableHead>
                            <TableHead>가능 지역</TableHead>
                            <TableHead>연락처</TableHead>
                            <TableHead>상태</TableHead>
                            <TableHead>등록일</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredCaregivers.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center text-gray-500 py-8">
                                    검색 결과가 없습니다
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredCaregivers.map((caregiver) => (
                                <TableRow
                                    key={caregiver.id}
                                    onClick={() => handleRowClick(caregiver)}
                                >
                                    <TableCell className="font-medium">{caregiver.name}</TableCell>
                                    <TableCell>{caregiver.experience}</TableCell>
                                    <TableCell>{caregiver.hasCertificate ? '보유' : '미보유'}</TableCell>
                                    <TableCell className="max-w-xs truncate">
                                        {Array.isArray(caregiver.availableRegions)
                                            ? caregiver.availableRegions.join(', ')
                                            : caregiver.availableRegions}
                                    </TableCell>
                                    <TableCell>{caregiver.phone}</TableCell>
                                    <TableCell>
                                        <span
                                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${STATUS_COLORS[caregiver.status]
                                                }`}
                                        >
                                            {STATUS_LABELS[caregiver.status]}
                                        </span>
                                    </TableCell>
                                    <TableCell>
                                        {formatDate(caregiver.createdAt)}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* 상세 정보 모달 */}
            {selectedCaregiver && (
                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="간병사 상세 정보"
                    size="lg"
                    footer={
                        <>
                            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                                닫기
                            </Button>
                            {selectedCaregiver.status === 'pending' && (
                                <>
                                    <Button onClick={() => handleStatusChange('active')}>
                                        승인
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={() => handleStatusChange('inactive')}
                                        className="text-red-600 hover:bg-red-50"
                                    >
                                        거부
                                    </Button>
                                </>
                            )}
                            {selectedCaregiver.status === 'active' && (
                                <Button
                                    variant="outline"
                                    onClick={() => handleStatusChange('inactive')}
                                    className="text-red-600 hover:bg-red-50"
                                >
                                    비활성화
                                </Button>
                            )}
                            {selectedCaregiver.status === 'inactive' && (
                                <Button onClick={() => handleStatusChange('active')}>
                                    활성화
                                </Button>
                            )}
                        </>
                    }
                >
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">이름</h3>
                                <p className="text-gray-900">{selectedCaregiver.name}</p>
                            </div>
                            <div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-700 mb-1">연락처</h3>
                                    <p className="text-gray-900">
                                        <a href={`tel:${selectedCaregiver.phone}`} className="text-primary-600 hover:underline">
                                            {selectedCaregiver.phone}
                                        </a>
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-700 mb-1">경력</h3>
                                    <p className="text-gray-900">{selectedCaregiver.experience}</p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-700 mb-1">자격증</h3>
                                    <p className="text-gray-900">{selectedCaregiver.hasCertificate ? '보유' : '미보유'}</p>
                                </div>              </div>
                        </div>
                        <div>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">가능 지역</h3>
                                <p className="text-gray-900">
                                    {Array.isArray(selectedCaregiver.availableRegions)
                                        ? selectedCaregiver.availableRegions.join(', ')
                                        : selectedCaregiver.availableRegions}
                                </p>
                            </div>            </div>
                        {selectedCaregiver.desiredSalary && (
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">희망 급여</h3>
                                <p className="text-gray-900">{selectedCaregiver.desiredSalary.toLocaleString()}원</p>
                            </div>
                        )}
                        {selectedCaregiver.introduction && (
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">자기소개</h3>
                                <p className="text-gray-900 whitespace-pre-wrap">{selectedCaregiver.introduction}</p>
                            </div>
                        )}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 mb-1">상태</h3>
                            <span
                                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${STATUS_COLORS[selectedCaregiver.status]
                                    }`}
                            >
                                {STATUS_LABELS[selectedCaregiver.status]}
                            </span>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 mb-1">등록일</h3>
                            <p className="text-gray-900">
                                {formatDate(selectedCaregiver.createdAt)}
                            </p>
                        </div>
                    </div>
                </Modal>
            )}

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
