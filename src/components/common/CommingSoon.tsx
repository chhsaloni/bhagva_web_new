interface ComingSoonProps {
    title?: string;
}

export const ComingSoon = ({ title = "Coming Soon" }: ComingSoonProps) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
            <h1 className="text-3xl font-bold text-primary">{title}</h1>
            <p className="mt-2 text-gray-600">This page is coming soon 🚧</p>
        </div>
    );
};
