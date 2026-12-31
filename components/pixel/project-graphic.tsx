import type { ProjectGraphicId } from '@/data/projects'
import { cn } from '@/lib/utils'
import { PixelCornerBrackets, PixelStatusDot } from './pixel-ui'

const graphicMeta: Record<ProjectGraphicId, { tag: string; code: string }> = {
  medagentix: { tag: 'MULTI_AGENT_CLINICAL.PX', code: 'SYS_01' },
  sqli: { tag: 'HYBRID_IDS_SCAN.PX', code: 'SEC_02' },
  'notes-motion': { tag: 'VECTOR_RAG_PIPE.PX', code: 'RAG_03' },
  ecommerce: { tag: 'COMMERCE_QUOTE_API.PX', code: 'WEB_04' },
}

/** MedAgentix AI: Multi-agent clinical orchestration + medical ECG waveform */
function MedAgentixGraphic() {
  return (
    <svg
      viewBox="0 0 180 76"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="pixel-crisp h-full max-h-36 w-auto transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-[1.03]"
    >
      {/* Bus connections */}
      <rect x="38" y="20" width="38" height="2" fill="var(--border)" />
      <rect x="38" y="20" width="18" height="2" fill="var(--primary)" opacity="0.8" />
      <rect x="104" y="20" width="38" height="2" fill="var(--border)" />
      <rect x="122" y="20" width="20" height="2" fill="var(--accent)" opacity="0.8" />
      <rect x="89" y="34" width="2" height="14" fill="var(--primary)" />
      <rect x="26" y="30" width="2" height="18" fill="var(--border)" />
      <rect x="152" y="30" width="2" height="18" fill="var(--border)" />

      {/* Left agent node: XGBoost */}
      <rect x="14" y="10" width="26" height="20" fill="var(--background)" stroke="var(--foreground)" strokeWidth="1" />
      <rect x="14" y="10" width="26" height="5" fill="var(--accent)" />
      <rect x="18" y="19" width="6" height="2" fill="var(--foreground)" opacity="0.8" />
      <rect x="26" y="19" width="10" height="2" fill="var(--primary)" />
      <rect x="18" y="23" width="12" height="2" fill="var(--muted-foreground)" opacity="0.65" />

      {/* Central orchestrator core: LangGraph + Medical Cross */}
      <rect x="74" y="6" width="32" height="28" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.5" />
      <rect x="88" y="12" width="4" height="16" fill="var(--primary)" className="animate-pixel-pulse" />
      <rect x="82" y="18" width="16" height="4" fill="var(--primary)" className="animate-pixel-pulse" />
      <rect x="88" y="18" width="4" height="4" fill="var(--background)" />
      {/* Corner active pixels */}
      <rect x="76" y="8" width="2" height="2" fill="var(--foreground)" />
      <rect x="102" y="8" width="2" height="2" fill="var(--accent)" className="animate-pixel-blink" />
      <rect x="76" y="30" width="2" height="2" fill="var(--accent)" />
      <rect x="102" y="30" width="2" height="2" fill="var(--foreground)" />

      {/* Right agent node: Medical LLM */}
      <rect x="140" y="10" width="26" height="20" fill="var(--background)" stroke="var(--foreground)" strokeWidth="1" />
      <rect x="140" y="10" width="26" height="5" fill="var(--primary)" />
      <rect x="144" y="19" width="8" height="2" fill="var(--accent)" />
      <rect x="154" y="19" width="8" height="2" fill="var(--foreground)" opacity="0.8" />
      <rect x="144" y="23" width="14" height="2" fill="var(--muted-foreground)" opacity="0.65" />

      {/* Lower ECG / triage telemetry strip */}
      <rect x="14" y="48" width="152" height="20" fill="var(--background)" stroke="var(--border)" strokeWidth="1" />
      {/* Flat baseline */}
      <rect x="18" y="59" width="26" height="2" fill="var(--accent)" opacity="0.6" />
      {/* Stepped pixel ECG spike */}
      <rect x="44" y="57" width="3" height="2" fill="var(--primary)" />
      <rect x="47" y="55" width="3" height="2" fill="var(--primary)" />
      <rect x="50" y="59" width="3" height="2" fill="var(--primary)" />
      <rect x="53" y="61" width="3" height="4" fill="var(--primary)" />
      <rect x="56" y="51" width="3" height="10" fill="var(--primary)" />
      <rect x="59" y="54" width="3" height="9" fill="var(--primary)" />
      <rect x="62" y="59" width="16" height="2" fill="var(--accent)" opacity="0.7" />
      {/* Second gentle pulse */}
      <rect x="78" y="57" width="3" height="2" fill="var(--primary)" />
      <rect x="81" y="53" width="3" height="6" fill="var(--primary)" />
      <rect x="84" y="59" width="26" height="2" fill="var(--accent)" opacity="0.7" />
      {/* Status readout blocks */}
      <rect x="116" y="54" width="14" height="3" fill="var(--foreground)" opacity="0.7" />
      <rect x="116" y="60" width="24" height="2" fill="var(--accent)" />
      <rect x="150" y="54" width="8" height="8" fill="var(--primary)" className="animate-pixel-blink [animation-duration:1.6s]" />
      <rect x="152" y="56" width="4" height="4" fill="var(--background)" />
    </svg>
  )
}

/** SQL Injection Detection: Query stream -> Hybrid Rules/RF shield -> Alert/Pass matrix */
function SQLiGraphic() {
  return (
    <svg
      viewBox="0 0 156 76"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="pixel-crisp h-full max-h-32 w-auto transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-[1.03]"
    >
      {/* Incoming query packets */}
      <rect x="6" y="14" width="34" height="8" fill="var(--background)" stroke="var(--accent)" strokeWidth="1" />
      <rect x="10" y="17" width="18" height="2" fill="var(--accent)" />
      <rect x="40" y="17" width="18" height="2" fill="var(--accent)" opacity="0.7" />

      <rect x="6" y="34" width="34" height="8" fill="var(--background)" stroke="var(--destructive)" strokeWidth="1" />
      <rect x="10" y="37" width="10" height="2" fill="var(--destructive)" />
      <rect x="22" y="37" width="14" height="2" fill="var(--destructive)" className="animate-pixel-blink" />
      <rect x="40" y="37" width="18" height="2" fill="var(--destructive)" opacity="0.8" />

      <rect x="6" y="54" width="34" height="8" fill="var(--background)" stroke="var(--foreground)" strokeWidth="1" />
      <rect x="10" y="57" width="22" height="2" fill="var(--foreground)" opacity="0.7" />
      <rect x="40" y="57" width="18" height="2" fill="var(--border)" />

      {/* Shield / Firewall gate */}
      <rect x="60" y="8" width="36" height="60" fill="var(--surface)" stroke="var(--foreground)" strokeWidth="1" />
      <rect x="64" y="12" width="28" height="6" fill="var(--primary)" />
      <rect x="68" y="14" width="12" height="2" fill="var(--background)" />
      <rect x="86" y="14" width="2" height="2" fill="var(--background)" />

      {/* Random Forest miniature pixel tree */}
      <rect x="76" y="25" width="4" height="4" fill="var(--primary)" />
      <rect x="70" y="31" width="16" height="1" fill="var(--foreground)" opacity="0.6" />
      <rect x="77" y="29" width="2" height="2" fill="var(--foreground)" opacity="0.6" />
      <rect x="68" y="32" width="4" height="4" fill="var(--accent)" />
      <rect x="84" y="32" width="4" height="4" fill="var(--destructive)" className="animate-pixel-pulse" />
      <rect x="66" y="40" width="24" height="2" fill="var(--border)" />
      <rect x="66" y="45" width="14" height="2" fill="var(--foreground)" opacity="0.6" />
      <rect x="66" y="50" width="18" height="2" fill="var(--accent)" opacity="0.8" />
      <rect x="66" y="55" width="10" height="2" fill="var(--primary)" />
      <rect x="84" y="54" width="6" height="6" fill="var(--primary)" className="animate-pixel-blink [animation-duration:2s]" />

      {/* Outgoing classification lanes */}
      <rect x="96" y="17" width="16" height="2" fill="var(--primary)" />
      <rect x="112" y="11" width="38" height="14" fill="var(--background)" stroke="var(--primary)" strokeWidth="1" />
      <rect x="118" y="16" width="6" height="4" fill="var(--primary)" />
      <rect x="128" y="17" width="16" height="2" fill="var(--foreground)" opacity="0.8" />

      <rect x="96" y="37" width="16" height="2" fill="var(--destructive)" />
      <rect x="112" y="31" width="38" height="14" fill="var(--background)" stroke="var(--destructive)" strokeWidth="1" />
      <rect x="118" y="35" width="2" height="2" fill="var(--destructive)" />
      <rect x="122" y="35" width="2" height="2" fill="var(--destructive)" />
      <rect x="120" y="37" width="2" height="2" fill="var(--destructive)" />
      <rect x="118" y="39" width="2" height="2" fill="var(--destructive)" />
      <rect x="122" y="39" width="2" height="2" fill="var(--destructive)" />
      <rect x="128" y="37" width="16" height="2" fill="var(--destructive)" opacity="0.8" />

      <rect x="96" y="57" width="16" height="2" fill="var(--accent)" />
      <rect x="112" y="51" width="38" height="14" fill="var(--background)" stroke="var(--accent)" strokeWidth="1" />
      <rect x="118" y="56" width="6" height="4" fill="var(--accent)" />
      <rect x="128" y="57" width="14" height="2" fill="var(--foreground)" opacity="0.65" />
    </svg>
  )
}

/** NOTES_MOTION: Stacked PDFs -> Vector FAISS grid -> LLM chat output */
function NotesMotionGraphic() {
  return (
    <svg
      viewBox="0 0 156 76"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="pixel-crisp h-full max-h-32 w-auto transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-[1.03]"
    >
      {/* Stacked PDF documents */}
      <rect x="12" y="16" width="24" height="34" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
      <rect x="18" y="22" width="24" height="34" fill="var(--background)" stroke="var(--foreground)" strokeWidth="1" />
      <rect x="22" y="27" width="10" height="3" fill="var(--primary)" />
      <rect x="22" y="33" width="16" height="2" fill="var(--foreground)" opacity="0.7" />
      <rect x="22" y="38" width="12" height="2" fill="var(--muted-foreground)" />
      <rect x="22" y="43" width="16" height="2" fill="var(--accent)" opacity="0.7" />
      <rect x="22" y="48" width="10" height="2" fill="var(--foreground)" opacity="0.5" />

      {/* Retrieval connector */}
      <rect x="44" y="37" width="14" height="2" fill="var(--primary)" />
      <rect x="54" y="34" width="2" height="8" fill="var(--primary)" />

      {/* FAISS vector embedding matrix */}
      <rect x="60" y="18" width="38" height="38" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3].map((col) => {
          const isHot = (row === 1 && col === 2) || (row === 2 && col === 1) || (row === 0 && col === 3)
          const isMid = (row + col) % 2 === 0
          return (
            <rect
              key={`${row}-${col}`}
              x={66 + col * 7}
              y={24 + row * 7}
              width="5"
              height="5"
              fill={isHot ? 'var(--primary)' : isMid ? 'var(--accent)' : 'var(--border)'}
              opacity={isHot ? 1 : isMid ? 0.65 : 0.7}
              className={row === 1 && col === 2 ? 'animate-pixel-blink' : undefined}
            />
          )
        }),
      )}

      {/* Output connector */}
      <rect x="98" y="37" width="14" height="2" fill="var(--accent)" />

      {/* LLM response bubble */}
      <rect x="114" y="20" width="32" height="34" fill="var(--background)" stroke="var(--foreground)" strokeWidth="1" />
      <rect x="114" y="20" width="32" height="6" fill="var(--primary)" />
      <rect x="118" y="31" width="22" height="2" fill="var(--foreground)" opacity="0.8" />
      <rect x="118" y="36" width="18" height="2" fill="var(--foreground)" opacity="0.6" />
      <rect x="118" y="41" width="24" height="2" fill="var(--accent)" />
      <rect x="118" y="47" width="5" height="3" fill="var(--primary)" className="animate-pixel-blink" />
    </svg>
  )
}

/** E-Commerce Website: Catalog grid + Custom quotation sheet + REST API flow */
function EcommerceGraphic() {
  return (
    <svg
      viewBox="0 0 180 76"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="pixel-crisp h-full max-h-36 w-auto transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-[1.03]"
    >
      {/* Storefront window */}
      <rect x="10" y="10" width="76" height="56" fill="var(--background)" stroke="var(--foreground)" strokeWidth="1" />
      <rect x="10" y="10" width="76" height="9" fill="var(--surface)" />
      <rect x="15" y="13" width="3" height="3" fill="var(--primary)" />
      <rect x="20" y="13" width="3" height="3" fill="var(--accent)" />
      <rect x="25" y="13" width="3" height="3" fill="var(--border)" />
      <rect x="44" y="14" width="34" height="2" fill="var(--muted-foreground)" opacity="0.6" />

      {/* 2x2 product grid */}
      {[
        [16, 25, true],
        [50, 25, false],
        [16, 46, false],
        [50, 46, true],
      ].map(([x, y, hi], idx) => (
        <g key={idx}>
          <rect
            x={Number(x)}
            y={Number(y)}
            width="28"
            height="16"
            fill="var(--surface)"
            stroke={hi ? 'var(--primary)' : 'var(--border)'}
            strokeWidth="1"
          />
          <rect
            x={Number(x) + 3}
            y={Number(y) + 3}
            width="8"
            height="10"
            fill={hi ? 'var(--primary)' : 'var(--accent)'}
            opacity={hi ? 0.9 : 0.65}
          />
          <rect x={Number(x) + 14} y={Number(y) + 4} width="10" height="2" fill="var(--foreground)" opacity="0.8" />
          <rect x={Number(x) + 14} y={Number(y) + 9} width="7" height="2" fill="var(--muted-foreground)" />
        </g>
      ))}

      {/* REST API bridge */}
      <rect x="86" y="36" width="24" height="2" fill="var(--primary)" />
      <rect x="94" y="33" width="8" height="8" fill="var(--primary)" className="animate-pixel-pulse" />
      <rect x="96" y="35" width="4" height="4" fill="var(--background)" />

      {/* Quotation sheet */}
      <rect x="110" y="10" width="60" height="56" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1" />
      <rect x="110" y="10" width="60" height="9" fill="var(--accent)" />
      <rect x="116" y="13" width="24" height="3" fill="var(--background)" />
      {/* Quotation line items */}
      <rect x="116" y="26" width="26" height="2" fill="var(--foreground)" opacity="0.75" />
      <rect x="150" y="26" width="14" height="2" fill="var(--primary)" />
      <rect x="116" y="33" width="22" height="2" fill="var(--foreground)" opacity="0.6" />
      <rect x="150" y="33" width="14" height="2" fill="var(--foreground)" opacity="0.75" />
      <rect x="116" y="40" width="28" height="2" fill="var(--foreground)" opacity="0.6" />
      <rect x="150" y="40" width="14" height="2" fill="var(--accent)" />
      {/* Divider & total CTA */}
      <rect x="116" y="48" width="48" height="1" fill="var(--border)" />
      <rect x="116" y="54" width="20" height="4" fill="var(--foreground)" opacity="0.85" />
      <rect x="142" y="53" width="22" height="7" fill="var(--primary)" className="animate-pixel-pulse [animation-delay:0.4s]" />
      <rect x="146" y="56" width="14" height="1" fill="var(--background)" />
    </svg>
  )
}

const renderers: Record<ProjectGraphicId, () => React.ReactNode> = {
  medagentix: () => <MedAgentixGraphic />,
  sqli: () => <SQLiGraphic />,
  'notes-motion': () => <NotesMotionGraphic />,
  ecommerce: () => <EcommerceGraphic />,
}

export function ProjectGraphic({
  id,
  className,
}: {
  id: ProjectGraphicId
  className?: string
}) {
  const meta = graphicMeta[id]

  return (
    <div
      className={cn(
        'relative flex flex-col justify-between overflow-hidden border border-border bg-surface/90 p-3.5 transition-colors duration-200 group-hover:border-primary/40',
        className,
      )}
    >
      <div aria-hidden="true" className="bg-pixel-dots pointer-events-none absolute inset-0 opacity-65" />
      <PixelCornerBrackets colorClass="bg-border transition-colors duration-200 group-hover:bg-primary" />

      <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <PixelStatusDot tone="primary" className="size-1.5" />
          <span>{meta.tag}</span>
        </span>
        <span className="text-muted-foreground/70 transition-colors group-hover:text-primary">
          {meta.code}
        </span>
      </div>

      <div className="relative flex flex-1 items-center justify-center py-4">
        {renderers[id]()}
      </div>
    </div>
  )
}
