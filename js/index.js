(async function () {
    const resp = await API.profile()
    console.log(resp)
    if (!resp.data) {
        alert('未登录或登录已过期，请重新登录')
        location.href = './login.html'
        return
    }

    const doms = {
        aside: {
            nickname: document.querySelector('#nickname'),
            loginId: document.querySelector('#loginId')
        },
        close: document.querySelector('.close'),
        chat: document.querySelector('.chat-container'),
        input: document.querySelector('#txtMsg'),
        form: document.querySelector('form')
    }

    doms.aside.nickname.innerText = resp.data.nickname
    doms.aside.loginId.innerText = resp.data.loginId
    // console.log(resp.data)

    doms.close.addEventListener('click', () => {
        API.loginOut()
        location.href = './login.html'
    })
    doms.form.addEventListener('submit', async (e) => {
        e.preventDefault()

        const txtMessage = doms.input.value

        if (!txtMessage) {
            return
        }

        const chatdataMe = {
            content: txtMessage,
            createdAt: 111,
            from: resp.data.loginId
        }

        render(chatdataMe)
        doms.input.value = ''

        const respRobot = await API.sendChat(txtMessage)

        const chatdataRobot = {
            content: respRobot.data.content,
            createdAt: 111,
            from: null
        }

        render(chatdataRobot)
    })


    const respHistory = await API.getHistory()

    for (let item of respHistory.data) {
        render(item)
    }

    doms.chat.scrollTop = doms.chat.scrollHeight;


    function render(data) {
        const div = document.createElement('div')
        if (data.from) {
            div.classList.add('me')
        }
        div.classList.add('chat-item')
        const img = document.createElement('img')
        img.classList.add('chat-avatar')
        img.src = data.from === null ? "./asset/robot-avatar.jpg" : "./asset/avatar.png"
        const text = document.createElement('div')
        text.classList.add('chat-content')
        text.innerText = data.content
        const date = document.createElement('div')
        date.classList.add('chat-date')
        date.innerText = data.createdAt

        div.appendChild(img)
        div.append(text)
        div.append(date)
        doms.chat.appendChild(div)
    }

})()