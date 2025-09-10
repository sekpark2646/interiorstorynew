// 게시글 목록 관리
let allPosts = [];
let filteredPosts = [];

// 페이지 로드 시 게시글 목록 불러오기
document.addEventListener('DOMContentLoaded', function() {
    loadPosts();
});

// 게시글 목록 불러오기
async function loadPosts() {
    try {
        const response = await fetch('/api/posts');
        if (!response.ok) {
            throw new Error('게시글을 불러오는데 실패했습니다.');
        }
        
        allPosts = await response.json();
        filteredPosts = [...allPosts];
        displayPosts(filteredPosts);
    } catch (error) {
        console.error('Error:', error);
        showError('게시글을 불러오는데 실패했습니다.');
    }
}

// 게시글 목록 표시
function displayPosts(posts) {
    const container = document.getElementById('postsContainer');
    const noPosts = document.getElementById('noPosts');
    
    if (posts.length === 0) {
        container.style.display = 'none';
        noPosts.style.display = 'block';
        return;
    }
    
    container.style.display = 'grid';
    noPosts.style.display = 'none';
    
    container.innerHTML = posts.map(post => createPostCard(post)).join('');
}

// 게시글 카드 생성
function createPostCard(post) {
    const postDate = new Date(post.createdAt).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const contentPreview = post.content.length > 100 
        ? post.content.substring(0, 100) + '...' 
        : post.content;
    
    const imageHtml = post.image 
        ? `<img src="${post.image}" alt="게시글 이미지" class="post-image">` 
        : '';
    
    return `
        <div class="post-card">
            <div class="post-header">
                <div>
                    <h2 class="post-title" onclick="viewPost(${post.id})">${escapeHtml(post.title)}</h2>
                    <div class="post-meta">
                        <span>👤 ${escapeHtml(post.author)}</span>
                        <span>📅 ${postDate}</span>
                    </div>
                </div>
            </div>
            
            ${imageHtml}
            
            <div class="post-content">${escapeHtml(contentPreview)}</div>
            
            <div class="post-stats">
                <span>👁️ 조회수 ${post.viewCount}</span>
                <span>❤️ 좋아요 ${post.likeCount}</span>
            </div>
            
            <div class="post-actions">
                <button class="btn btn-primary" onclick="viewPost(${post.id})">
                    📖 자세히 보기
                </button>
                <button class="btn btn-secondary" onclick="editPost(${post.id})">
                    ✏️ 수정
                </button>
                <button class="btn btn-danger" onclick="deletePost(${post.id})">
                    🗑️ 삭제
                </button>
            </div>
        </div>
    `;
}

// 게시글 상세보기
function viewPost(postId) {
    window.location.href = `view.html?id=${postId}`;
}

// 게시글 수정
function editPost(postId) {
    // 수정 페이지로 이동 (구현 예정)
    alert('수정 기능은 추후 구현 예정입니다.');
}

// 게시글 삭제
async function deletePost(postId) {
    if (!confirm('정말로 이 게시글을 삭제하시겠습니까?')) {
        return;
    }
    
    try {
        const response = await fetch(`/api/posts/${postId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('게시글 삭제에 실패했습니다.');
        }
        
        // 목록에서 제거
        allPosts = allPosts.filter(post => post.id !== postId);
        filteredPosts = filteredPosts.filter(post => post.id !== postId);
        displayPosts(filteredPosts);
        
        showSuccess('게시글이 삭제되었습니다.');
    } catch (error) {
        console.error('Error:', error);
        showError('게시글 삭제에 실패했습니다.');
    }
}

// 게시글 검색
function searchPosts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredPosts = [...allPosts];
    } else {
        filteredPosts = allPosts.filter(post => 
            post.title.toLowerCase().includes(searchTerm) ||
            post.content.toLowerCase().includes(searchTerm) ||
            post.author.toLowerCase().includes(searchTerm)
        );
    }
    
    displayPosts(filteredPosts);
}

// 게시글 목록 새로고침
function refreshPosts() {
    loadPosts();
    document.getElementById('searchInput').value = '';
}

// HTML 이스케이프
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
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

// 검색 입력 필드에서 Enter 키 이벤트 처리
document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchPosts();
    }
}); 