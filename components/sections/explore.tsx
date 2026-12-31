import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import { PixelSeparator } from '@/components/pixel/pixel-ui'
import { ArchitectureExplorer } from '@/components/sections/architecture-explorer'
import { SqlPlayground } from '@/components/sections/sql-playground'

export function Explore() {
  return (
    <SectionShell
      id="explore"
      index="04"
      label="Interactive Lab"
      title={
        <>
          {'Explore My '}
          <span className="text-primary">Engineering.</span>
        </>
      }
      description="Don't just read about my projects. Explore how they work."
    >
      <div className="flex flex-col gap-14">
        <Reveal>
          <SqlPlayground />
        </Reveal>

        <PixelSeparator label="ARCHITECTURE" />

        <Reveal delay={0.08}>
          <ArchitectureExplorer />
        </Reveal>
      </div>
    </SectionShell>
  )
}
