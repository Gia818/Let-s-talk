// 用户登录和注册的表单项验证的通用代码
class FieldValidator {
    constructor(id, validatorFunc) {
        this.input = document.querySelector('#' + id)
        this.p = this.input.nextElementSibling
        this.validatorFunc = validatorFunc
        this.input.addEventListener('blur', () => {
            this.validate()
        })
        this.input.addEventListener('focus', () => this.clearErr())
    }

    clearErr() {
        if (this.p) {
            this.p.innerHTML = ''
        }
    }

    async validate() {
        const err = await this.validatorFunc(this.input.value)
        if (err) {
            this.p.innerHTML = err
            return false
        }
        else {
            this.p.innerHTML = ''
            return true
        }
    }

    static async validate(...validators) {
        const proms = validators.map((v) => v.validate());
        const results = await Promise.all(proms);
        return results.every((r) => r);
    }
}



