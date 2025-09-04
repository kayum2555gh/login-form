let signInBtn = document.querySelector('.signInBtn');
let signUpBtn = document.querySelector('.signUpBtn');
let nameField = document.querySelector('.nameField');
let title = document.querySelector('.title');
let underline =document.querySelector('.underline');
let text = document.querySelector('.text')

signInBtn.addEventListener('click',()=>{
    nameField.style.maxHeight = '0';
    title.innerHTML = 'Sign In';
    text.innerHTML = 'Lost Password';
    signUpBtn.classList.add('disable');
    signInBtn.classList.remove('disable');
    underline.style.transform = 'translateX(35px)';
})
signUpBtn.addEventListener('click',()=>{
    nameField.style.maxHeight = '60px';
    title.innerHTML = 'Sign Up';
    text.innerHTML = 'password Suggestion';
    signUpBtn.classList.remove('disable');
    signInBtn.classList.add('disable');
    underline.style.transform = 'translateX(0 px)';
})