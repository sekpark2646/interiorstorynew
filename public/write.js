// 게시글 작성 폼 관리
document.addEventListener('DOMContentLoaded', function() {
    setupImagePreview();
    setupFormSubmission();
});

// 이미지 미리보기 설정
function setupImagePreview() {
    const imageInput = document.getElementById('image');
    const previewDiv = document.getElementById('previewImage');
    const previewImg = document.getElementById('previewImg');
    
    imageInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        
        if (file) {
            // 파일 크기 체크 (5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('파일 크기는 5MB 이하여야 합니다.');
                imageInput.value = '';
                previewDiv.style.display = 'none';
                return;
            }
            
            // 이미지 파일 타입 체크
            if (!file.type.startsWith('image/')) {
                alert('이미지 파일만 업로드 가능합니다.');
                imageInput.value = '';
                previewDiv.style.display = 'none';
                return;
            }
            
            const reader = new FileReader();
            reader.onload = function(e) {
                previewImg.src = e.target.result;
                previewDiv.style.display = 'block';
            };
            reader.readAsDataURL(file);
        } else {
            previewDiv.style.display = 'none';
        }
    });
}

// 폼 제출 설정
function setupFormSubmission() {
    const form = document.getElementById('writeForm');
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        await submitPost();
    });
}

// 폼 유효성 검사
function validateForm() {
    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();
    const content = document.getElementById('content').value.trim();
    
    if (!title) {
        alert('제목을 입력해주세요.');
        document.getElementById('title').focus();
        return false;
    }
    
    if (!author) {
        alert('작성자를 입력해주세요.');
        document.getElementById('author').focus();
        return false;
    }
    
    if (!content) {
        alert('내용을 입력해주세요.');
        document.getElementById('content').focus();
        return false;
    }
    
    if (title.length > 100) {
        alert('제목은 100자 이하여야 합니다.');
        document.getElementById('title').focus();
        return false;
    }
    
    if (content.length > 5000) {
        alert('내용은 5000자 이하여야 합니다.');
        document.getElementById('content').focus();
        return false;
    }
    
    return true;
}

// 게시글 제출
async function submitPost() {
    const formData = new FormData();
    
    formData.append('title', document.getElementById('title').value.trim());
    formData.append('author', document.getElementById('author').value.trim());
    formData.append('content', document.getElementById('content').value.trim());
    
    const imageFile = document.getElementById('image').files[0];
    if (imageFile) {
        formData.append('image', imageFile);
    }
    
    try {
        // 제출 버튼 비활성화
        const submitBtn = document.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '📤 업로드 중...';
        submitBtn.disabled = true;
        
        const response = await fetch('/api/posts', {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || '게시글 작성에 실패했습니다.');
        }
        
        const newPost = await response.json();
        
        // 성공 메시지 표시
        showSuccess('게시글이 성공적으로 작성되었습니다!');
        
        // 잠시 후 메인 페이지로 이동
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
    } catch (error) {
        console.error('Error:', error);
        showError(error.message || '게시글 작성에 실패했습니다.');
        
        // 제출 버튼 다시 활성화
        const submitBtn = document.querySelector('button[type="submit"]');
        submitBtn.textContent = '📝 게시글 등록';
        submitBtn.disabled = false;
    }
}

// 성공 메시지 표시
function showSuccess(message) {
    showMessage(message, 'success');
}

// 에러 메시지 표시
function showError(message) {
    showMessage(message, 'error');
}

// 메시지 표시
function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    
    // 스타일 적용
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        ${type === 'success' ? 'background: #27ae60;' : 'background: #e74c3c;'}
    `;
    
    document.body.appendChild(messageDiv);
    
    // 3초 후 자동 제거
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 300);
    }, 3000);
}

// 애니메이션 CSS 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 페이지 떠날 때 경고
window.addEventListener('beforeunload', function(e) {
    const title = document.getElementById('title').value.trim();
    const content = document.getElementById('content').value.trim();
    
    if (title || content) {
        e.preventDefault();
        e.returnValue = '작성 중인 내용이 있습니다. 정말로 페이지를 떠나시겠습니까?';
        return '작성 중인 내용이 있습니다. 정말로 페이지를 떠나시겠습니까?';
    }
}); 