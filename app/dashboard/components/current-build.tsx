"use client"

import { Button } from "@/components/ui/button"
import { TypographyH1 } from "@/components/ui/typography-h1"
import type { Component } from "@/lib/types"
import { useCallback, useState } from "react"
import { TableParts } from "./table"
import { componentCategories } from "@/lib/constants"
import { SaveBuildDialog } from "./save-build-dialog"

export const CurrentBuild = () => {
  const [selectedbyCategory, setSelectedbyCategory] = useState<Record<string, Component | null>>({})
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)

  const onSelectedComponent = useCallback((categoryId: string, component: Component | null) => {
    setSelectedbyCategory(prev => ({...prev, [categoryId]: component}))
  }, [])

  return (
    <>
      <div className="flex justify-between mb-8">
        <TypographyH1>Create your own set</TypographyH1>
        <Button onClick={() => setSaveDialogOpen(true)}>Create</Button>
      </div>
      <div className="min-w-0 overflow-x-auto">
        <TableParts components={componentCategories} selectedByCategory={selectedbyCategory} onSelectedComponent={onSelectedComponent} />
        <SaveBuildDialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen} selectedByCategory={selectedbyCategory} />
      </div>
    </>
  )
}