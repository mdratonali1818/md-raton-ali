
import { signUp, signIn, signOut, supabase, resetPassword } from './supabase.js';
const app=document.getElementById('app');

async function checkAuth(){
 const {data}=await supabase.auth.getSession();
 if(data.session) dashboard();
 else loginPage();
}

function loginPage(){
 app.innerHTML=`<div class='card'>
 <h2>Login</h2>
 <input id='email' placeholder='Email'>
 <input id='pass' type='password' placeholder='Password'>
 <button onclick='login()'>Login</button>
 <button onclick='signup()'>Sign Up</button>
 <button onclick='forgot()'>Forgot Password</button>
 </div>`;
}

window.login = async ()=>{
 const {error}=await signIn(email.value,pass.value);
 if(error) alert(error.message); else dashboard();
};

window.signup = async ()=>{
 const {error}=await signUp(email.value,pass.value);
 if(error) alert(error.message);
 else alert('Verification email sent');
};

window.forgot = async ()=>{
 const e=prompt('Enter email');
 if(e){ await resetPassword(e); alert('Reset link sent'); }
};

async function dashboard(){
 app.innerHTML=`<div class='card'>
 <button onclick='newReport()'>New Report</button>
 <button onclick='logout()'>Logout</button>
 </div>`;
}

window.logout = async ()=>{
 await signOut(); loginPage();
};

window.newReport = ()=>{
 app.innerHTML=`<div class='card'>
 <h3>New Service Report</h3>
 <input placeholder='Customer Name'>
 <textarea placeholder='Complaint'></textarea>
 <button onclick='dashboard()'>Save</button>
 </div>`;
};

checkAuth();
