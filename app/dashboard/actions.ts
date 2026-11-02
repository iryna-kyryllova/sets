'use server'

import { prisma } from "@/lib/db";
import { categoryIdToDbType, Component } from "@/lib/types";

export async function getComponentsByCategory(categoryId: string): Promise<Component[]> {
  const dbType = categoryIdToDbType[categoryId]

  if (!dbType) {
    return []
  }

  const components = await prisma.component.findMany({
    where: { type: dbType },
    orderBy: { price: 'asc' }
  })

  return components.map(c => ({
    id: c.id,
    name: c.name,
    price: c.price,
    type: c.type,
    socket: c.socket
  }))
}