export default function ClientWatchLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="between-contents flex flex-col transition-all duration-200">
              <div className="first-content relative flex min-h-[70dvh]">
                    {children}
              </div>
            </div>
    )
}