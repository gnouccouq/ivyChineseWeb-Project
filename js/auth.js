import { auth } from './config.js';
import { GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const provider = new GoogleAuthProvider();

// Hàm đăng nhập
async function loginGoogle() {
    try {
        await signInWithPopup(auth, provider);
    } catch (error) {
        console.error("Lỗi đăng nhập:", error);
    }
}

// Theo dõi trạng thái đăng nhập để đổi giao diện nút
onAuthStateChanged(auth, (user) => {
    const authStatus = document.getElementById('auth-status');
    if (user) {
        // Nếu đã login: Hiện avatar và nút Logout
        authStatus.innerHTML = `
            <div class="user-profile">
                <img src="${user.photoURL}" class="user-avatar">
                <button id="logoutBtn" class="btn-logout">Thoát</button>
            </div>
        `;
        document.getElementById('logoutBtn').onclick = () => signOut(auth);
    } else {
        // Nếu chưa login: Hiện nút Login
        authStatus.innerHTML = `<button id="loginBtn" class="btn-login"><i class="fab fa-google"></i> Đăng nhập</button>`;
        document.getElementById('loginBtn').onclick = loginGoogle;
    }
});