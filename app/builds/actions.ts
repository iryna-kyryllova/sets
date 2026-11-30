'use server'

import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { revalidatePath } from "next/cache";

export async function getMyBuilds(userId: string) {
  return prisma.build.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { email: true } },
      components: {
        include: {
          component: {
            select: { name: true, type: true, price: true }
          }
        }
      }
    }
  })
}

export async function setBuildPublicAction(formData: FormData) {
  const session = await auth();

  if (!session?.user.id) return

  const buildId = String(formData.get('buildId')) ?? ''
  const isPublic = formData.get('isPublic') === 'true'

  if (!buildId) return

  await prisma.build.updateMany({
    where: {
      id: buildId,
      userId: session.user.id
    },
    data: { isPublic }
  })

  revalidatePath('/builds')
  revalidatePath('/builds/explore')
}

export async function deleteBuildAction(formData: FormData) {
  const session = await auth();

  if (!session?.user.id) return

  const buildId = String(formData.get('buildId')) ?? ''

  if (!buildId) return

  await prisma.build.deleteMany({
    where: {
      id: buildId,
      userId: session.user.id
    }
  })

  revalidatePath('/builds')
}

export async function getPublicBuild(userId: string) {
   return prisma.build.findMany({
    where: { isPublic: true },
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { email: true, name: true } },
      components: {
        include: {
          component: {
            select: { name: true }
          }
        }
      },
      _count: { select: { likes: true } },
      likes: { where: { userId }, select: { id: true } }
    }
  })
}