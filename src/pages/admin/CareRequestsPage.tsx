import { useEffect, useState } from 'react';
import type { CareRequest } from '@/types/firebase';
import { getAllCareRequests, updateCareRequestStatus } from '@/services/admin.service';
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
    { value: 'consulting', label: '상담 중' },
    { value: 'matched', label: '매칭 완료' },
    { value: 'cancelled', label: '취소됨' },
];

const STATUS_LABELS: Record<string, string> = {
    pending: '대기 중',
    consulting: '상담 중',
    matched: '매칭 완료',
    cancelled: '취소됨',
};

const STATUS_COLORS: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    consulting: 'bg-blue-100 text-blue-800',
    matched: 'bg-green-100 text-green-800',
    cancelled: 'bg-gray-100 text-gray-800',
};

export const CareRequestsPage = () => {
    const [requests, setRequests] = useState<CareRequest[]>([]);
    const [filteredRequests, setFilteredRequests] = useState<CareRequest[]>([]);
    const [selectedRequest, setSelectedRequest] = useState<CareRequest | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const { toast, showToast, hideToast } = useToast();

    useEffect(() => {
        fetchRequests();
    }, []);

    useEffect(() => {
        filterRequests();
    }, [requests, statusFilter, searchQuery]);

    const fetchRequests = async () => {
        try {
            setIsLoading(true);
            const data = await getAllCareRequests();
            setRequests(data);
        } catch (error: any) {
            console.error('간병 신청 조회 오류:', error);
            showToast(error.message || '데이터를 불러오는 중 오류가 발생했습니다.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const filterRequests = () => {
        let filtered = requests;

        // 상태 필터
        if (statusFilter !== 'all') {
            filtered = filtered.filter((req) => req.status === statusFilter);
        }

        // 검색 필터
        if (searchQuery) {
            filtered = filtered.filter((req) =>
                req.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                req.guardianName?.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        setFilteredRequests(filtered);
    };

    const handleRowClick = (request: CareRequest) => {
        setSelectedRequest(request);
        setIsModalOpen(true);
    };

    const handleStatusChange = async (newStatus: 'pending' | 'consulting' | 'matched' | 'cancelled') => {
        if (!selectedRequest) return;

        try {
            await updateCareRequestStatus(selectedRequest.id, newStatus);
            showToast('상태가 변경되었습니다.', 'success');
            setIsModalOpen(false);
            fetchRequests();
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
                <h1 className="text-3xl font-bold text-gray-900">간병 신청 관리</h1>
                <p className="text-gray-600 mt-2">총 {requests.length}건의 신청이 있습니다</p>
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
                        placeholder="환자 이름 또는 보호자 이름 검색"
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
                            <TableHead>환자 이름</TableHead>
                            <TableHead>보호자 이름</TableHead>
                            <TableHead>환자 상태</TableHead>
                            <TableHead>시작일</TableHead>
                            <TableHead>종료일</TableHead>
                            <TableHead>위치</TableHead>
                            <TableHead>상태</TableHead>
                            <TableHead>신청일</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredRequests.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={8} className="text-center text-gray-500 py-8">
                                    검색 결과가 없습니다
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredRequests.map((request) => (
                                <TableRow
                                    key={request.id}
                                    onClick={() => handleRowClick(request)}
                                >
                                    <TableCell className="font-medium">{request.patientName}</TableCell>
                                    <TableCell>{request.guardianName || '-'}</TableCell>
                                    <TableCell>{request.patientCondition}</TableCell>
                                    <TableCell>{request.careStartDate}</TableCell>
                                    <TableCell>{request.careEndDate}</TableCell>
                                    <TableCell className="max-w-xs truncate">{request.location}</TableCell>
                                    <TableCell>
                                        <span
                                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${STATUS_COLORS[request.status]
                                                }`}
                                        >
                                            {STATUS_LABELS[request.status]}
                                        </span>
                                    </TableCell>
                                    <TableCell>
                                        {formatDate(request.createdAt)}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* 상세 정보 모달 */}
            {selectedRequest && (
                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="간병 신청 상세 정보"
                    size="lg"
                    footer={
                        <>
                            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                                닫기
                            </Button>
                            {selectedRequest.status === 'pending' && (
                                <Button onClick={() => handleStatusChange('consulting')}>
                                    상담 중으로 변경
                                </Button>
                            )}
                            {selectedRequest.status === 'consulting' && (
                                <Button onClick={() => handleStatusChange('matched')}>
                                    매칭 완료로 변경
                                </Button>
                            )}
                            {selectedRequest.status !== 'cancelled' && (
                                <Button
                                    variant="outline"
                                    onClick={() => handleStatusChange('cancelled')}
                                    className="text-red-600 hover:bg-red-50"
                                >
                                    취소
                                </Button>
                            )}
                        </>
                    }
                >
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">환자 이름</h3>
                                <p className="text-gray-900">{selectedRequest.patientName}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">보호자 이름</h3>
                                <p className="text-gray-900">{selectedRequest.guardianName || '-'}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">환자 상태</h3>
                                <p className="text-gray-900">{selectedRequest.patientCondition}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">보호자 연락처</h3>
                                <p className="text-gray-900">
                                    <a href={`tel:${selectedRequest.guardianPhoneNumber}`} className="text-primary-600 hover:underline">
                                        {selectedRequest.guardianPhoneNumber}
                                    </a>
                                </p>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">간병 시작일</h3>
                                <p className="text-gray-900">{selectedRequest.careStartDate}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">간병 종료일</h3>
                                <p className="text-gray-900">{selectedRequest.careEndDate}</p>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 mb-1">병원 위치</h3>
                            <p className="text-gray-900">{selectedRequest.location}</p>
                        </div>
                        {selectedRequest.patientPhoneNumber && (
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">환자 연락처</h3>
                                <p className="text-gray-900">
                                    <a href={`tel:${selectedRequest.patientPhoneNumber}`} className="text-primary-600 hover:underline">
                                        {selectedRequest.patientPhoneNumber}
                                    </a>
                                </p>
                            </div>
                        )}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 mb-1">상태</h3>
                            <span
                                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${STATUS_COLORS[selectedRequest.status]
                                    }`}
                            >
                                {STATUS_LABELS[selectedRequest.status]}
                            </span>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 mb-1">신청일</h3>
                            <p className="text-gray-900">
                                {formatDate(selectedRequest.createdAt)}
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
