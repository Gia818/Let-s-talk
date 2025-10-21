const inputValidate = new FieldValidator('txtLoginId', async (value) => {
    if (!value) {
        return '账号不能为空'
    }
})

const loginPwdValidator = new FieldValidator('txtLoginPwd', async (value) => {
    if (!value) {
        return '请填写密码'
    }
})

const form = document.querySelector('.user-form')
form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const result = await FieldValidator.validate(inputValidate, loginPwdValidator)
    if (!result) {
        return
    }
    data = {
        loginId: inputValidate.input.value,
        loginPwd: loginPwdValidator.input.value,
    }
    console.log(data)

    const resp = await API.login(data)
    console.log(resp)
    if (resp.code === 0) {
        alert('登陆成功')
        location.href = './index.html'
    }
    else {
        loginPwdValidator.p.innerHTML = '账号或密码错误'
        inputValidate.input.value = ''
        loginPwdValidator.input.value = ''
    }
})
