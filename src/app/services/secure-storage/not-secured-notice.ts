// Outside a phone this app keeps the secrets as plain data in the browser's storage: whoever opens it is told so, at every start.
const TEXT =
  "This build has no secure storage. It keeps secrets as plain data in this app's browser storage, not in a phone's secure storage. Do not create a secret you rely on."

export function showNotSecuredNotice(): void {
  const notice = document.createElement('div')
  notice.setAttribute('role', 'alert')
  notice.style.cssText =
    'position:fixed;right:20px;bottom:20px;z-index:2147483647;max-width:360px;padding:16px 44px 16px 16px;border-radius:12px;background:#fff;color:#111;font:14px/1.5 sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)'
  notice.textContent = TEXT
  const close = document.createElement('button')
  close.type = 'button'
  close.setAttribute('aria-label', 'Close')
  close.textContent = '\u00d7'
  close.style.cssText = 'position:absolute;top:8px;right:8px;width:28px;height:28px;border:0;background:none;color:inherit;font-size:20px;cursor:pointer'
  close.addEventListener('click', () => notice.remove())
  notice.append(close)
  document.body.append(notice)
}
