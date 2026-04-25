function App({
  needRefresh = false,
  onRefreshApp = () => {},
  installReady = false,
  onInstallApp = () => {},
  showIOSGuide = false,
  onCloseIOSGuide = () => {}
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      {needRefresh && (
        <div className="sticky top-0 z-50 px-3 pt-3">
          <div className="mx-auto max-w-md rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-amber-900">
                  检测到新版本
                </div>
                <div className="mt-1 text-xs text-amber-700">
                  建议立即刷新，获取最新功能与修复。
                </div>
              </div>
              <button
                onClick={onRefreshApp}
                className="shrink-0 rounded-xl bg-amber-500 px-3 py-2 text-xs font-medium text-white"
              >
                立即刷新
              </button>
            </div>
          </div>
        </div>
      )}

      <div>
        {/* 这里保留你原有的全部页面内容 */}
      </div>

      {installReady && (
        <div className="fixed bottom-4 left-0 right-0 z-50 px-4">
          <div className="mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-white shadow-xl">
            <div>
              <div className="text-sm font-semibold">安装到桌面</div>
              <div className="mt-1 text-xs text-slate-300">
                安装后可像原生应用一样快速打开。
              </div>
            </div>
            <button
              onClick={onInstallApp}
              className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-900"
            >
              安装
            </button>
          </div>
        </div>
      )}

      {showIOSGuide && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/40 px-4 pb-4 pt-10">
          <div className="w-full max-w-md rounded-3xl bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  安装到 iPhone 主屏幕
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  这样下次就能像 App 一样直接打开。
                </p>
              </div>
              <button
                onClick={onCloseIOSGuide}
                className="rounded-full px-2 py-1 text-slate-400"
                aria-label="关闭"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 rounded-2xl bg-slate-50 p-4">
              <ol className="space-y-3 text-sm text-slate-700">
                <li>
                  <span className="font-semibold text-slate-900">1.</span>
                  {' '}点击 Safari 底部的
                  <span className="mx-1 font-semibold text-slate-900">分享按钮</span>
                  （方框上箭头）。
                </li>
                <li>
                  <span className="font-semibold text-slate-900">2.</span>
                  {' '}在菜单中向下滑动，找到
                  <span className="mx-1 font-semibold text-slate-900">“添加到主屏幕”</span>。
                </li>
                <li>
                  <span className="font-semibold text-slate-900">3.</span>
                  {' '}确认名称后，点击右上角
                  <span className="mx-1 font-semibold text-slate-900">“添加”</span>。
                </li>
              </ol>
            </div>

            <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-6 text-blue-900">
              请务必使用 <span className="font-semibold">Safari</span> 打开本系统。
              在 iPhone 上，安装入口位于 Safari 的分享菜单中，不能像 Android 那样由网页直接弹出安装框。
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={onCloseIOSGuide}
                className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;