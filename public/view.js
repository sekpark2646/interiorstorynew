// 게시글 상세보기 및 댓글 관리
let currentPost = null;
let currentComments = [];

// 페이지 로드 시 게시글과 댓글 불러오기
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');
    
    if (!postId) {
        showError('게시글 ID가 없습니다.');
        return;
    }
    
    loadPost(postId);
    loadComments(postId);
    incrementViewCount(postId);
});

// 게시글 불러오기
async function loadPost(postId) {
    try {
        const response = await fetch(`/api/posts/${postId}`);
        if (!response.ok) {
            throw new Error('게시글을 불러오는데 실패했습니다.');
        }
        
        currentPost = await response.json();
        displayPost(currentPost);
    } catch (error) {
        console.error('Error:', error);
        showError('게시글을 불러오는데 실패했습니다.');
    }
}

// 게시글 표시
function displayPost(post) {
    const container = document.getElementById('postDetail');
    
    const postDate = new Date(post.createdAt).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const updatedDate = post.updatedAt !== post.createdAt 
        ? ` (수정됨: ${new Date(post.updatedAt).toLocaleDateString('ko-KR')})`
        : '';
    
    const imageHtml = post.image 
        ? `<img src="${post.image}" alt="게시글 이미지" class="post-image">` 
        : '';
    
    container.innerHTML = `
        <div class="post-header">
            <h1 class="post-title">${escapeHtml(post.title)}</h1>
            <div class="post-meta">
                <span>👤 ${escapeHtml(post.author)}</span>
                <span>📅 ${postDate}${updatedDate}</span>
            </div>
        </div>
        
        ${imageHtml}
        
        <div class="post-content">${escapeHtml(post.content)}</div>
        
        <div class="post-stats">
            <span>👁️ 조회수 ${post.viewCount}</span>
            <span>❤️ 좋아요 ${post.likeCount}</span>
        </div>
        
        <div class="post-actions">
            <button class="btn btn-secondary" onclick="location.href='index.html'">
                ↩️ 목록으로
            </button>
            <button class="btn btn-primary" onclick="editPost(${post.id})">
                ✏️ 수정
            </button>
            <button class="btn btn-danger" onclick="deletePost(${post.id})">
                🗑️ 삭제
            </button>
        </div>
    `;
}

// 댓글 불러오기
async function loadComments(postId) {
    try {
        const response = await fetch(`/api/posts/${postId}/comments`);
        if (!response.ok) {
            throw new Error('댓글을 불러오는데 실패했습니다.');
        }
        
        currentComments = await response.json();
        displayComments(currentComments);
    } catch (error) {
        console.error('Error:', error);
        showError('댓글을 불러오는데 실패했습니다.');
    }
}

// 댓글 표시
function displayComments(comments) {
    const container = document.getElementById('commentsList');
    
    if (comments.length === 0) {
        container.innerHTML = '<p class="no-comments">아직 댓글이 없습니다. 첫 번째 댓글을 작성해보세요! 💬</p>';
        return;
    }
    
    container.innerHTML = comments.map(comment => createCommentHtml(comment)).join('');
}

// 댓글 HTML 생성
function createCommentHtml(comment) {
    const commentDate = new Date(comment.createdAt).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const repliesHtml = comment.replies && comment.replies.length > 0
        ? `<div class="replies">${comment.replies.map(reply => createReplyHtml(reply)).join('')}</div>`
        : '';
    
    return `
        <div class="comment" data-comment-id="${comment.id}">
            <div class="comment-header">
                <span class="comment-author">${escapeHtml(comment.author)}</span>
                <span class="comment-date">${commentDate}</span>
            </div>
            <div class="comment-content">${escapeHtml(comment.content)}</div>
            <div class="comment-actions">
                <button class="btn btn-small btn-secondary" onclick="showReplyForm(${comment.id})">
                    💬 답글
                </button>
                <button class="btn btn-small btn-primary" onclick="editComment(${comment.id})">
                    ✏️ 수정
                </button>
                <button class="btn btn-small btn-danger" onclick="deleteComment(${comment.id})">
                    🗑️ 삭제
                </button>
            </div>
            ${repliesHtml}
        </div>
    `;
}

// 답글 HTML 생성
function createReplyHtml(reply) {
    const replyDate = new Date(reply.createdAt).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    return `
        <div class="reply" data-comment-id="${reply.id}">
            <div class="comment-header">
                <span class="comment-author">${escapeHtml(reply.author)}</span>
                <span class="comment-date">${replyDate}</span>
            </div>
            <div class="comment-content">${escapeHtml(reply.content)}</div>
            <div class="comment-actions">
                <button class="btn btn-small btn-primary" onclick="editComment(${reply.id})">
                    ✏️ 수정
                </button>
                <button class="btn btn-small btn-danger" onclick="deleteComment(${reply.id})">
                    🗑️ 삭제
                </button>
            </div>
        </div>
    `;
}

// 댓글 작성
async function submitComment() {
    const author = document.getElementById('commentAuthor').value.trim();
    const content = document.getElementById('commentContent').value.trim();
    
    if (!author || !content) {
        alert('닉네임과 댓글 내용을 모두 입력해주세요.');
        return;
    }
    
    if (content.length > 500) {
        alert('댓글은 500자 이하여야 합니다.');
        return;
    }
    
    try {
        const response = await fetch(`/api/posts/${currentPost.id}/comments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                content,
                author
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || '댓글 작성에 실패했습니다.');
        }
        
        // 입력 필드 초기화
        document.getElementById('commentAuthor').value = '';
        document.getElementById('commentContent').value = '';
        
        // 댓글 목록 새로고침
        loadComments(currentPost.id);
        
        showSuccess('댓글이 작성되었습니다!');
        
    } catch (error) {
        console.error('Error:', error);
        showError(error.message || '댓글 작성에 실패했습니다.');
    }
}

// 답글 폼 표시
function showReplyForm(parentId) {
    const commentDiv = document.querySelector(`[data-comment-id="${parentId}"]`);
    
    // 기존 답글 폼이 있다면 제거
    const existingForm = commentDiv.querySelector('.reply-form');
    if (existingForm) {
        existingForm.remove();
        return;
    }
    
    const replyForm = document.createElement('div');
    replyForm.className = 'reply-form';
    replyForm.innerHTML = `
        <div class="comment-form" style="margin-top: 15px;">
            <div class="form-group">
                <label>닉네임 *</label>
                <input type="text" id="replyAuthor_${parentId}" placeholder="닉네임을 입력하세요" required>
            </div>
            <div class="form-group">
                <label>답글 내용 *</label>
                <textarea id="replyContent_${parentId}" placeholder="답글을 입력하세요" rows="2" required></textarea>
            </div>
            <button onclick="submitReply(${parentId})" class="btn btn-primary">💬 답글 작성</button>
            <button onclick="cancelReply(${parentId})" class="btn btn-secondary">❌ 취소</button>
        </div>
    `;
    
    commentDiv.appendChild(replyForm);
}

// 답글 제출
async function submitReply(parentId) {
    const author = document.getElementById(`replyAuthor_${parentId}`).value.trim();
    const content = document.getElementById(`replyContent_${parentId}`).value.trim();
    
    if (!author || !content) {
        alert('닉네임과 답글 내용을 모두 입력해주세요.');
        return;
    }
    
    if (content.length > 500) {
        alert('답글은 500자 이하여야 합니다.');
        return;
    }
    
    try {
        const response = await fetch(`/api/posts/${currentPost.id}/comments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                content,
                author,
                parentId
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || '답글 작성에 실패했습니다.');
        }
        
        // 답글 폼 제거
        const replyForm = document.querySelector(`[data-comment-id="${parentId}"] .reply-form`);
        if (replyForm) {
            replyForm.remove();
        }
        
        // 댓글 목록 새로고침
        loadComments(currentPost.id);
        
        showSuccess('답글이 작성되었습니다!');
        
    } catch (error) {
        console.error('Error:', error);
        showError(error.message || '답글 작성에 실패했습니다.');
    }
}

// 답글 작성 취소
function cancelReply(parentId) {
    const replyForm = document.querySelector(`[data-comment-id="${parentId}"] .reply-form`);
    if (replyForm) {
        replyForm.remove();
    }
}

// 댓글 수정
function editComment(commentId) {
    const commentDiv = document.querySelector(`[data-comment-id="${commentId}"]`);
    const contentDiv = commentDiv.querySelector('.comment-content');
    const currentContent = contentDiv.textContent;
    
    // 수정 폼 생성
    const editForm = document.createElement('div');
    editForm.className = 'edit-form';
    editForm.innerHTML = `
        <textarea id="editContent_${commentId}" rows="3" style="width: 100%; margin-bottom: 10px;">${currentContent}</textarea>
        <button onclick="saveCommentEdit(${commentId})" class="btn btn-small btn-primary">💾 저장</button>
        <button onclick="cancelCommentEdit(${commentId})" class="btn btn-small btn-secondary">❌ 취소</button>
    `;
    
    contentDiv.style.display = 'none';
    commentDiv.insertBefore(editForm, contentDiv);
}

// 댓글 수정 저장
async function saveCommentEdit(commentId) {
    const newContent = document.getElementById(`editContent_${commentId}`).value.trim();
    
    if (!newContent) {
        alert('댓글 내용을 입력해주세요.');
        return;
    }
    
    if (newContent.length > 500) {
        alert('댓글은 500자 이하여야 합니다.');
        return;
    }
    
    try {
        const response = await fetch(`/api/comments/${commentId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                content: newContent
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || '댓글 수정에 실패했습니다.');
        }
        
        // 수정 폼 제거하고 내용 업데이트
        const commentDiv = document.querySelector(`[data-comment-id="${commentId}"]`);
        const editForm = commentDiv.querySelector('.edit-form');
        const contentDiv = commentDiv.querySelector('.comment-content');
        
        editForm.remove();
        contentDiv.textContent = newContent;
        contentDiv.style.display = 'block';
        
        showSuccess('댓글이 수정되었습니다!');
        
    } catch (error) {
        console.error('Error:', error);
        showError(error.message || '댓글 수정에 실패했습니다.');
    }
}

// 댓글 수정 취소
function cancelCommentEdit(commentId) {
    const commentDiv = document.querySelector(`[data-comment-id="${commentId}"]`);
    const editForm = commentDiv.querySelector('.edit-form');
    const contentDiv = commentDiv.querySelector('.comment-content');
    
    editForm.remove();
    contentDiv.style.display = 'block';
}

// 댓글 삭제
async function deleteComment(commentId) {
    if (!confirm('정말로 이 댓글을 삭제하시겠습니까?')) {
        return;
    }
    
    try {
        const response = await fetch(`/api/comments/${commentId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || '댓글 삭제에 실패했습니다.');
        }
        
        // 댓글 목록 새로고침
        loadComments(currentPost.id);
        
        showSuccess('댓글이 삭제되었습니다!');
        
    } catch (error) {
        console.error('Error:', error);
        showError(error.message || '댓글 삭제에 실패했습니다.');
    }
}

// 게시글 수정
function editPost(postId) {
    // 수정 페이지로 이동 (구현 예정)
    alert('수정 기능은 추후 구현 예정입니다.');
}

// 게시글 삭제
async function deletePost(postId) {
    if (!confirm('정말로 이 게시글을 삭제하시겠습니까? 모든 댓글도 함께 삭제됩니다.')) {
        return;
    }
    
    try {
        const response = await fetch(`/api/posts/${postId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || '게시글 삭제에 실패했습니다.');
        }
        
        showSuccess('게시글이 삭제되었습니다.');
        
        // 잠시 후 목록 페이지로 이동
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
    } catch (error) {
        console.error('Error:', error);
        showError(error.message || '게시글 삭제에 실패했습니다.');
    }
}

// 조회수 증가
async function incrementViewCount(postId) {
    try {
        await fetch(`/api/posts/${postId}/view`, {
            method: 'POST'
        });
    } catch (error) {
        console.error('조회수 증가 실패:', error);
    }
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
    
    .reply-form {
        border-top: 1px solid #e0e0e0;
        padding-top: 15px;
    }
    
    .edit-form {
        margin-bottom: 15px;
    }
    
    .no-comments {
        text-align: center;
        color: #7f8c8d;
        font-style: italic;
        padding: 20px;
    }
`;
document.head.appendChild(style); 