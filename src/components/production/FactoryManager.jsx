import Badge from '../ui/Badge';

export default function FactoryManager({
  factoryConfig,
  data,
  newFactoryName,
  setNewFactoryName,
  newLineInputs,
  setNewLineInputs,
  onAddFactory,
  onDeleteFactory,
  onAddLine,
  onDeleteLine,
}) {
  const factories = Object.keys(factoryConfig);

  const getFactoryUsage = (factoryName) => {
    return data.filter((item) => item.factory === factoryName).length;
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">工厂与生产线管理</h2>
          <p className="mt-1 text-sm text-slate-500">
            可随时新增工厂、删除工厂，并对每个工厂的生产线做增加或减少。待排池分配选项会自动同步。
          </p>
        </div>
        <Badge className="bg-purple-100 text-purple-700 border border-purple-200">动态工厂 / 动态产线</Badge>
      </div>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto]">
          <input
            value={newFactoryName}
            onChange={(e) => setNewFactoryName(e.target.value)}
            placeholder="输入新工厂名称，例如：武汉一厂"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-400"
          />
          <button
            onClick={onAddFactory}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
          >
            新增工厂
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4">
        {factories.map((factory) => {
          const lines = factoryConfig[factory] || [];
          const usageCount = getFactoryUsage(factory);
          const lineInputValue = newLineInputs[factory] || '';

          return (
            <div key={factory} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="text-lg font-bold text-slate-800">{factory}</div>
                    <Badge className="bg-slate-100 text-slate-700 border border-slate-200">
                      {lines.length} 条生产线
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-700 border border-blue-200">
                      {usageCount} 条记录
                    </Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {lines.map((line) => (
                      <div
                        key={`${factory}-${line}`}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700"
                      >
                        <span>{line}</span>
                        <button
                          onClick={() => onDeleteLine(factory, line)}
                          className="rounded-full bg-rose-50 px-2 py-0.5 text-xs text-rose-600 hover:bg-rose-100"
                        >
                          删除
                        </button>
                      </div>
                    ))}
                    <div className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-sm text-amber-700">
                      备选池（固定保留）
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 w-full lg:w-auto lg:min-w-80">
                  <div className="flex gap-2">
                    <input
                      value={lineInputValue}
                      onChange={(e) =>
                        setNewLineInputs((prev) => ({
                          ...prev,
                          [factory]: e.target.value,
                        }))
                      }
                      placeholder="新增生产线，例如：3线"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:border-blue-400"
                    />
                    <button
                      onClick={() => onAddLine(factory)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                      增加线体
                    </button>
                  </div>

                  <button
                    onClick={() => onDeleteFactory(factory)}
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-700 hover:bg-rose-100"
                  >
                    删除工厂
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}