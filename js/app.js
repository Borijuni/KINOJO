import { firebaseConfig } from './firebase-config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js';
import { getFirestore, collection, addDoc } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.getElementById('applyForm').addEventListener('submit', async (e)=>{
 e.preventDefault();
 await addDoc(collection(db,'applications'),{
   nickname: document.getElementById('nickname').value,
   job: document.getElementById('job').value,
   createdAt: new Date().toISOString()
 });
 alert('신청 완료');
});
