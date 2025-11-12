import { ElMessage, ElMessageBox } from 'element-plus'
import './index.scss'

export class E_Msg {

    // 提示-统一弹窗 type:'success' | 'warning' | 'info' | 'error'
    static newMessage(msg?: string,type?: string,) {
        const message = msg ?? '保存成功'
        ElMessage({
            message,
            type: type??'success',
            duration: 3000,
            customClass: 'ever-msg_new',
            grouping: true,
        })
    }
    // 确认-统一样式
    static confirm(title?: string | undefined, msg?: string) {
        return new Promise((resolve, reject) => {
            let messageText = ''
            let messageTitle = ''
            let classStand = ''
            if (msg && msg != '') {
                messageText += '<div class="ever-msg-text__content ever-msg-text__content_new">'
                // 内容
                const msgs = (msg ?? '').split('\n')
                msgs.forEach(v => {
                    messageText += `<p>${v}</p>`
                })
                messageText += '</div>'
            } else {
                classStand = 'ever-msg-text__title--stand'
            }

            if (title != undefined && title != null) {
                messageTitle += `<div class="ever-msg-text__title ever-msg-text__title_new ${classStand}">${title}</div>`
            }

            const message = `
                <div class="ever-msg__text ever-msg__text_new">
                    ${messageTitle + messageText}
                </div>
                `

            ElMessageBox.confirm(message, {
                autofocus: false,
                dangerouslyUseHTMLString: true,
                center: true,
                closeOnPressEscape: false,
                confirmButtonText: '确 定',
                cancelButtonText: '取 消',
                showClose: false,
                customClass: 'ever-msg__warn',
                showCancelButton: true,
                callback: action => {
                    if (action == 'cancel') {
                        reject('')
                    } else {
                        resolve('')
                    }
                },
            })
        })
    }
}
