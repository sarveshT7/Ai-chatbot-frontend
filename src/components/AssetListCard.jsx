// Asset List Card Component
const AssetListCard = ({ assets, title }) => {
    if (!assets || !Array.isArray(assets) || assets.length === 0) {
        return (
            <div className="bg-white border border-slate-200 rounded-xl p-4">
                <p className="text-sm text-slate-600">No assets found.</p>
            </div>
        );
    }

    return (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-blue-600" />
                    <h3 className="font-semibold text-sm text-slate-800">{title || "All Assets"}</h3>
                    <span className="ml-auto text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                        {assets.length} total
                    </span>
                </div>
            </div>
            <div className="divide-y divide-slate-100">
                {assets.map((asset, idx) => (
                    <div key={idx} className="px-4 py-3 hover:bg-slate-50 transition-colors">
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm text-slate-800 truncate">
                                    {asset.name || "Unnamed Asset"}
                                </p>
                                {asset.owner && (
                                    <p className="text-xs text-slate-500">Owner: {asset.owner}</p>
                                )}
                            </div>
                            <StatusBadge status={asset.status || "Unknown"} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default AssetListCard;