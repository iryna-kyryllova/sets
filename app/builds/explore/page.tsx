import { auth } from "@/auth";
import { notFound } from "next/navigation";
import { getPublicBuild } from "../actions";
import { TypographyH1 } from "@/components/ui/typography-h1";
import { BuildCard } from "../components/builds-card";

export default async function ExplorePage() {
  const session = await auth()

  if (!session?.user.id) {
    notFound()
  }

  const builds = await getPublicBuild(session.user.id)

  return (
    <div className="py-6">
      <TypographyH1>Public Sets</TypographyH1>
      <br />
      {
        builds.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-3">
            {
              builds.map(b => {
                const isLiked = Array.isArray(b.likes) && b.likes.length > 0
                return (
                  <BuildCard key={b.id} build={b}>...</BuildCard>
                )
              })
            }
          </div>
        ) : (
          <p>No public sets.</p>
        )
      }
    </div>
  )
}