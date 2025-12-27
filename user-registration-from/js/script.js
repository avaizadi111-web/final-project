const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');

const fields = {
    username: document.getElementById('username'),
    fullName: document.getElementById('fullName'),
    email: document.getElementById('email'),
    password: document.getElementById('password')
};

const validate = () => {
    const val = {
        u: fields.username.value,
        n: fields.fullName.value,
        e: fields.email.value,
        p: fields.password.value
    };

    // اعتبارسنجی طبق قوانین پروژه
    const userValid = val.u.length >= 3 && val.u.length <= 15 && /^[a-zA-Z0-9]+$/.test(val.u);
    const nameValid = val.n.trim().split(' ').length >= 2;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.e);
    
    const hasLen = val.p.length >= 8;
    const hasChar = /[\d!@#$%^&*]/.test(val.p);
    const noInfo = (val.n === "" || !val.p.includes(val.n)) && (val.e === "" || !val.p.includes(val.e));

    // تغییر رنگ راهنماها
    document.getElementById('lenHint').className = hasLen ? 'valid' : '';
    document.getElementById('charHint').className = hasChar ? 'valid' : '';
    document.getElementById('nameHint').className = (noInfo && val.p !== "") ? 'valid' : '';

    // فعال کردن دکمه
    submitBtn.disabled = !(userValid && nameValid && emailValid && hasLen && hasChar && noInfo);
};

Object.values(fields).forEach(el => el.addEventListener('input', validate));

form.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log("Submitted Data:", {
        username: fields.username.value,
        fullName: fields.fullName.value,
        email: fields.email.value
    });
    document.getElementById('successMsg').style.display = 'block';
    form.reset();
});