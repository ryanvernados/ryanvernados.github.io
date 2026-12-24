interface TagProps {
    label: string;
}

export default function Tag({ label }: TagProps) {
    return (
        <span className="inline-flex items-center rounded-md border border-border px-3 py-1.5 text-sm text-foreground transition-colors duration-200 hover:border-primary hover:text-primary">{label}</span>
    )
}