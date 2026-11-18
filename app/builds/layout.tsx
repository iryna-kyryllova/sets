export default function BuildsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container mx-auto mx-w-5xl">
      { children }
    </div>
  )
}