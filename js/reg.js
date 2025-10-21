const inputValidate = new FieldValidator('txtLoginId', async (value) => {
    if (!value) {
        return '账号不能为空'
    }
    const resp = await API.exists(value)
    if (resp.data) {
        return '账号已存在'
    }
})

const nicknameValidator = new FieldValidator('txtNickname', async (value) => {
    if (!value) {
        return '请填写昵称'
    }
})

const loginPwdValidator = new FieldValidator('txtLoginPwd', async (value) => {
    if (!value) {
        return '请填写密码'
    }
})

const loginPwdConfirmValidator = new FieldValidator('txtLoginPwdConfirm', async (value) => {
    if (!value) {
        return '请再次填写密码'
    }
    if (value !== loginPwdValidator.input.value) {
        return '两次密码不一致'
    }
})


const form = document.querySelector('.user-form')
form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const result = await FieldValidator.validate(inputValidate, nicknameValidator, loginPwdValidator, loginPwdConfirmValidator)
    console.log(result)
    if (!result) {
        return
    }
    data = {
        loginId: inputValidate.input.value,
        loginPwd: loginPwdValidator.input.value,
        nickname: nicknameValidator.input.value,
    }
    console.log(data)

    const resp = await API.reg(data)
    console.log(resp)
    if (resp.code === 0) {
        alert('注册成功')
        location.href = './login.html'
    }
})
