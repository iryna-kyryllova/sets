'use client'

import { SaveBuildDialog } from "@/app/dashboard/components/save-build-dialog";
import { TableParts } from "@/app/dashboard/components/table";
import { Button } from "@/components/ui/button";
import { TypographyH3 } from "@/components/ui/typography-h3";
import { componentCategories } from "@/lib/constants";
import { Component, dbTypeToCategoryId } from "@/lib/types";
import { useCallback, useMemo, useState } from "react";

type BuildComponentsInput = {
  id: string;
  name: string;
  price: number;
  type: Component['type'];
  socket: string | null;
}

type SelectedComponents = Record<string, Component | null>

type Props = {
  buildName: string;
  buildcomponents: BuildComponentsInput[]
}

function buildInitialSelected(buildComponents: BuildComponentsInput[]): SelectedComponents {
  const selected: SelectedComponents = {}

  for (const c of buildComponents) {
    const categoryId = dbTypeToCategoryId[c.type]

    if (categoryId) {
      selected[categoryId] = {
        id: c.id,
        name: c.name,
        price: c.price,
        type: c.type,
        socket: c.socket
      }
    }
  }

  return selected
}

export default function EditBuildForm({ buildName, buildcomponents }: Props) {
  const initialSelected = useMemo(() => {
    return buildInitialSelected(buildcomponents)
  }, [buildcomponents])

  const [selectedByCategory, setSelectedByCategory] = useState<SelectedComponents>(initialSelected)
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)

  const onSelectedComponent = useCallback((categoryId: string, component: Component | null) => {
    setSelectedByCategory(prev => ({
      ...prev,
      [categoryId]: component
    }))
  }, [])

  return (
    <>
      <div className="flex justify-between mb-8">
        <TypographyH3>Editing of Set - {buildName}</TypographyH3>
        <Button onClick={(() => setSaveDialogOpen(true))}>Save</Button>
      </div>
      <div className="flex-justify-center">
        <TableParts
          components={componentCategories}
          selectedByCategory={selectedByCategory}
          onSelectedComponent={onSelectedComponent} />
      </div>
      <SaveBuildDialog
        open={saveDialogOpen}
        onOpenChange={setSaveDialogOpen}
        selectedByCategory={selectedByCategory}
        defaultName={buildName}
        redirectPath="/builds"
      />
    </>
  )
}