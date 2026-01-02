// Maintenance Update Card Component
const MaintenanceUpdateCard = ({ asset, message }) => {
    if (!asset) {
        return (
            <div className="bg-white border border-slate-200 rounded-xl p-4">
                <p className="text-sm text-slate-600">Update information not available.</p>
            </div>
        );
    }

    return (
        <div className="bg-white border border-amber-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
                <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-600" />
                    <h3 className="font-semibold text-sm text-slate-800">Status Updated</h3>
                </div>
            </div>
            <div className="p-4">
                <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center shrink-0">
                        <Wrench className="w-5 h-5 text-amber-600" />
                    </div>
                    <div className="flex-1">
                        <p className="font-medium text-slate-800 mb-1">{asset.name || "Asset"}</p>
                        <p className="text-sm text-slate-600">{message || "Has been marked as under maintenance"}</p>
                    </div>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-600">New Status:</span>
                        <StatusBadge status={asset.status || "Under Maintenance"} />
                    </div>
                </div>
            </div>
        </div>
    );
};
export default MaintenanceUpdateCard;