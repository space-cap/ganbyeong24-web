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
                req.patientName.toLowerCase().includes(searchQuery.toLowerCase())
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

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('ko-KR');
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
                        placeholder="환자 이름 검색"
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
                            <TableHead>나이/성별</TableHead>
                            <TableHead>병원</TableHead>
                            <TableHead>병실</TableHead>
                            <TableHead>시작일</TableHead>
                            <TableHead>기간</TableHead>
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
                                    <TableCell>
                                        {request.patientAge}세 / {request.patientGender === 'male' ? '남성' : '여성'}
                                    </TableCell>
                                    <TableCell>{request.hospitalName}</TableCell>
                                    <TableCell>{request.roomNumber}</TableCell>
                                    <TableCell>{formatDate(request.startDate)}</TableCell>
                                    <TableCell>{request.duration}일</TableCell>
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
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">나이 / 성별</h3>
                                <p className="text-gray-900">
                                    {selectedRequest.patientAge}세 / {selectedRequest.patientGender === 'male' ? '남성' : '여성'}
                                </p>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">병원명</h3>
                                <p className="text-gray-900">{selectedRequest.hospitalName}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">병실</h3>
                                <p className="text-gray-900">{selectedRequest.roomNumber}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">간병 시작일</h3>
                                <p className="text-gray-900">{formatDate(selectedRequest.startDate)}</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">간병 기간</h3>
                                <p className="text-gray-900">{selectedRequest.duration}일</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">보호자 연락처</h3>
                                <p className="text-gray-900">
                                    <a href={`tel:${selectedRequest.guardianPhone}`} className="text-primary-600 hover:underline">
                                        {selectedRequest.guardianPhone}
                                    </a>
                                </p>
                            </div>
                        </div>
                        {selectedRequest.specialNotes && (
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">특이사항</h3>
                                <p className="text-gray-900 whitespace-pre-wrap">{selectedRequest.specialNotes}</p>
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
                                {new Date(selectedRequest.createdAt).toLocaleString('ko-KR')}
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
