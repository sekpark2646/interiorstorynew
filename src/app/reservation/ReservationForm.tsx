'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, CheckCircle, Calendar, MapPin, Phone, Mail, Search } from 'lucide-react';
import Link from 'next/link';
import DaumPostcode from 'react-daum-postcode';

interface CompanyInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
  description: string;
}

const companyData: { [key: string]: CompanyInfo } = {
  'MMK': {
    name: 'MMK',
    phone: '02-1234-5678',
    email: 'mmk@interior-space.com',
    address: '서울시 강남구 테헤란로 123',
    description: '1995년 설립된 프리미엄 인테리어 전문 기업'
  },
    'LX Z:IN': {
      name: 'LX Z:IN',
    phone: '02-2345-6789',
    email: 'lxhausys@interior-space.com',
    address: '서울시 강남구 테헤란로 456',
    description: '혁신적인 건자재 솔루션 제공'
  },
  'LIVART': {
    name: 'LIVART',
    phone: '02-3456-7890',
    email: 'livart@interior-space.com',
    address: '서울시 강남구 테헤란로 789',
    description: '다양한 상업 공간의 브랜드 아이덴티티 구현'
  }
};

export default function ReservationForm() {
  const searchParams = useSearchParams();
  const [company, setCompany] = useState('');
  const [project, setProject] = useState('');
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    postcode: '',
    address: '',
    detailAddress: '',
    spaceType: '',
    area: '',
    style: '',
    housingType: '',
    budget: '',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPostcode, setShowPostcode] = useState(false);

  useEffect(() => {
    const companyParam = searchParams.get('company');
    const projectParam = searchParams.get('project');
    
    if (companyParam) {
      setCompany(companyParam);
    }
    if (projectParam) {
      setProject(projectParam);
    }
  }, [searchParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePostcodeComplete = (data: any) => {
    let fullAddress = data.address;
    let extraAddress = '';

    if (data.addressType === 'R') {
      if (data.bname !== '' && /[동|로|가]$/g.test(data.bname)) {
        extraAddress += data.bname;
      }
      if (data.buildingName !== '' && data.apartment === 'Y') {
        extraAddress += (extraAddress !== '' ? `, ${data.buildingName}` : data.buildingName);
      }
      if (extraAddress !== '') {
        extraAddress = ` (${extraAddress})`;
      }
      fullAddress += extraAddress;
    }

    setFormData(prev => ({
      ...prev,
      postcode: data.zonecode,
      address: fullAddress
    }));
    setShowPostcode(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('예약 정보:', {
      company,
      project,
      ...formData
    });
    setIsSubmitted(true);
  };

  const selectedCompany = companyData[company];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* 뒤로가기 */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            메인으로 돌아가기
          </Link>
        </div>

        {!isSubmitted ? (
          <div className="interior-space__card">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">시공 상담 예약</h1>
              <p className="text-gray-600">전문 디자이너와 상담하여 꿈의 공간을 만들어보세요</p>
            </div>

            {/* 회사 정보 */}
            {selectedCompany && (
              <div className="bg-blue-50 rounded-lg p-6 mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">선택된 업체 정보</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">{selectedCompany.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">{selectedCompany.email}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">{selectedCompany.address}</span>
                  </div>
                  <div className="text-gray-700">{selectedCompany.description}</div>
                </div>
              </div>
            )}

            {/* 예약 폼 */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 기본 정보 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">기본 정보</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">고객명</label>
                    <input
                      type="text"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">연락처</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* 주소 정보 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">주소 정보</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">우편번호</label>
                    <div className="flex">
                      <input
                        type="text"
                        value={formData.postcode}
                        readOnly
                        className="flex-1 p-3 border border-gray-300 rounded-l-lg bg-gray-50"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPostcode(true)}
                        className="px-4 py-3 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition-colors"
                      >
                        <Search className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">기본주소</label>
                    <input
                      type="text"
                      value={formData.address}
                      readOnly
                      className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">상세주소</label>
                    <input
                      type="text"
                      name="detailAddress"
                      value={formData.detailAddress}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* 공간 정보 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">공간 정보</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">공간 유형</label>
                    <select
                      name="spaceType"
                      value={formData.spaceType}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">선택해주세요</option>
                      <option value="아파트">아파트</option>
                      <option value="빌라">빌라</option>
                      <option value="단독주택">단독주택</option>
                      <option value="오피스텔">오피스텔</option>
                      <option value="상업공간">상업공간</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">면적 (㎡)</label>
                    <input
                      type="number"
                      name="area"
                      value={formData.area}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">스타일</label>
                    <select
                      name="style"
                      value={formData.style}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">선택해주세요</option>
                      <option value="모던">모던</option>
                      <option value="미니멀">미니멀</option>
                      <option value="스칸디나비아">스칸디나비아</option>
                      <option value="빈티지">빈티지</option>
                      <option value="인더스트리얼">인더스트리얼</option>
                      <option value="내추럴">내추럴</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">주거형태</label>
                    <select
                      name="housingType"
                      value={formData.housingType}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">선택해주세요</option>
                      <option value="원룸">원룸</option>
                      <option value="투룸">투룸</option>
                      <option value="쓰리룸">쓰리룸</option>
                      <option value="포룸이상">포룸이상</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 예산 및 기타 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">예산 및 기타</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">예상 예산</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">선택해주세요</option>
                      <option value="1000만원 이하">1000만원 이하</option>
                      <option value="1000-3000만원">1000-3000만원</option>
                      <option value="3000-5000만원">3000-5000만원</option>
                      <option value="5000-8000만원">5000-8000만원</option>
                      <option value="8000만원 이상">8000만원 이상</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">추가 요청사항</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="원하시는 스타일이나 특별한 요청사항이 있으시면 적어주세요"
                    />
                  </div>
                </div>
              </div>

              {/* 제출 버튼 */}
              <div className="flex justify-center">
                <button
                  type="submit"
                  className="interior-space__btn--primary px-8 py-3 text-lg"
                >
                  상담 예약하기
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="interior-space__card text-center">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">예약이 완료되었습니다!</h2>
            <p className="text-gray-600 mb-6">
              상담 예약이 성공적으로 접수되었습니다.<br />
              담당자가 24시간 내에 연락드리겠습니다.
            </p>
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">예약 정보</h3>
              <div className="text-left space-y-2">
                <p><span className="font-medium">고객명:</span> {formData.customerName}</p>
                <p><span className="font-medium">연락처:</span> {formData.phone}</p>
                <p><span className="font-medium">주소:</span> {formData.postcode} {formData.address} {formData.detailAddress}</p>
                <p><span className="font-medium">공간 유형:</span> {formData.spaceType}</p>
                <p><span className="font-medium">면적:</span> {formData.area}㎡</p>
                <p><span className="font-medium">스타일:</span> {formData.style}</p>
                <p><span className="font-medium">예상 예산:</span> {formData.budget}</p>
              </div>
            </div>
            <Link
              href="/"
              className="interior-space__btn--primary"
            >
              메인으로 돌아가기
            </Link>
          </div>
        )}

        {/* 우편번호 검색 모달 */}
        {showPostcode && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold mb-4">주소 검색</h3>
              <DaumPostcode
                onComplete={handlePostcodeComplete}
                style={{ width: '100%', height: '400px' }}
              />
              <button
                onClick={() => setShowPostcode(false)}
                className="mt-4 w-full py-2 px-4 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                닫기
              </button>
            </div>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
}