export const FormErrorBanner = ({ errors }) => {
    return (
        <>
            {/* 🔴 GENERAL SERVER OR CONNECTION ERROR */}
            {errors.root && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg text-sm text-center font-medium animate-fade-in my-3">
                    <p>{errors.root.message}</p>
                </div>
            )}
        </>
    );
};
