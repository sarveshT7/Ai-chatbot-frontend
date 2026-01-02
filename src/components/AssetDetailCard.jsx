// Asset Detail Card Component
const AssetDetailCard = ({ asset }) => {
    if (!asset) {
        return (
            <div className="bg-white border border-slate-200 rounded-xl p-4">
                <p className="text-sm text-slate-600">Asset not found.</p>
            </div>
        );
    }

    return (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-blue-600" />
                    <h3 className="font-semibold text-sm text-slate-800">Asset Details</h3>
                </div>
            </div>
            <div className="p-4 space-y-3">
                <div>
                    <p className="text-xs text-slate-500 mb-1">Name</p>
                    <p className="font-semibold text-slate-800">{asset.name || "N/A"}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    {asset.id && (
                        <div>
                            <p className="text-xs text-slate-500 mb-1">Asset ID</p>
                            <p className="font-mono text-sm text-slate-700">{asset.id}</p>
                        </div>
                    )}
                    <div>
                        <p className="text-xs text-slate-500 mb-1">Status</p>
                        <StatusBadge status={asset.status || "Unknown"} />
                    </div>
                </div>
                {asset.owner && (
                    <div>
                        <p className="text-xs text-slate-500 mb-1">Owner</p>
                        <p className="text-sm text-slate-700">{asset.owner}</p>
                    </div>
                )}
                {asset.location && (
                    <div>
                        <p className="text-xs text-slate-500 mb-1">Location</p>
                        <p className="text-sm text-slate-700">{asset.location}</p>
                    </div>
                )}
            </div>
        </div>
    );
};
export default AssetDetailCard;