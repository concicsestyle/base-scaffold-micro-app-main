/*
 * @Description: 消息提示组件
 * @Author: zhiyong.yu@ytever.com
 * @Date: 2022-09-14 14:38:06
 * @LastEditors: 王瑶
 * @LastEditTime: 2025-06-25 14:25:19
 */
import warnImg from '@/assets/msg/warning.png'
import deleteImg from '@/assets/msg/delete.png'
import { ElMessage, ElMessageBox } from 'element-plus'
import './index.scss'

export class E_Msg {
    // 成功弹窗
    static success(msg?: string) {
        const message = msg ?? '保存成功'
        ElMessage({
            message,
            type: 'success',
            showClose: true,
            customClass: 'ever-msg__success',
            duration: 3000,
            offset: 90,
            grouping: true,
        })
    }

    // 失败
    static error(msg?: string) {
        const message = msg ?? '操作失败！'
        ElMessage({
            message,
            type: 'error',
            customClass: 'ever-msg__error',
            duration: 10000,
            offset: 90,
            showClose: true,
            grouping: true,
        })
    }

    // 提示
    static warn(title?: string | undefined, msg?: string) {
        return new Promise(resolve => {
            let messageText = ''
            let messageTitle = ''
            let classStand = ''
            if (msg && msg != '') {
                messageText += '<div class="ever-msg-text__content">'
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
                messageTitle += `<div class="ever-msg-text__title ${classStand}">${title}</div>`
            }

            const message = `
                <div class="ever-msg__img ${classStand}"><img src="${warnImg}" /></div>
                <div class="ever-msg__text">
                    ${messageTitle + messageText}
                </div>
                `

            ElMessageBox.confirm(message, {
                autofocus: false,
                dangerouslyUseHTMLString: true,
                closeOnPressEscape: false,
                confirmButtonText: '确 定',
                showClose: false,
                customClass: 'ever-msg__warn',
                showCancelButton: false,
                callback: () => {
                    resolve('')
                },
            })
        })
    }

    // 删除是的确认弹框
    static delete(title?: string | undefined, msg?: string) {
        return new Promise((resolve, reject) => {
            let messageText = ''
            let messageTitle = ''
            let classStand = ''

            if (msg && msg != '') {
                messageText += '<div class="ever-msg-text__content">'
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
                messageTitle += `<div class="ever-msg-text__title ${classStand}">${title}</div>`
            }

            if (title == undefined && msg == undefined) {
                messageTitle = `<div class="ever-msg-text__title ${classStand}">确认要删除所选数据么？</div>`
            }

            const message = `
                <div class="ever-msg__img ${classStand}"><img src="${deleteImg}" /></div>
                <div class="ever-msg__text">
                    ${messageTitle + messageText}
                </div>
                `

            ElMessageBox.confirm(message, {
                autofocus: false,
                dangerouslyUseHTMLString: true,
                closeOnPressEscape: false,
                confirmButtonText: '确 定',
                cancelButtonText: '取 消',
                showClose: false,
                customClass: 'ever-msg__delete',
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
