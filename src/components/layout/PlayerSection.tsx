interface PlayerSectionProps {
  dataItem: {
    title: string
    release_date?: string
    runtime?: string | number
    age_restrictor?: string
    id: number
  }
}

export default function PlayerSection({ dataItem }: PlayerSectionProps) {
  return (
    <div className="bg-[#0a0a0a]">
      <div className="flex flex-col md:flex-row w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto mt-4 h-screen md:h-80">
        <div className="md:flex-1 xl:flex-2 bg-blue-500 h-full">
          {/* player + info */}
        </div>
        <div className="md:flex-1 xl:flex-1 bg-red-600 w-full h-full">
          {/* sidebar */}
        </div>
      </div>
    </div>
  )
}