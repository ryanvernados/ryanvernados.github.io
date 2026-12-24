interface PageContainerProps {
    title: string;
    children: React.ReactNode;
}

export default function PageContainer({
    title,
    children,
}: PageContainerProps) {
    return (
        <main className="px-6 py-8 md:px-16">
            <h1 className="text-2xl font-semibold text-primary">
                {title}
            </h1>


            <div className="mt-8">
                {children}
            </div>
        </main>


    )
}