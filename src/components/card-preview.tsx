"use client";

import { forwardRef, type CSSProperties } from "react";
import { ArrowDownRight, ArrowUpRight, Diamond, Zap } from "lucide-react";
import { ChainBadge } from "@/components/chain-badge";
import { MiniChart } from "@/components/mini-chart";
import { PnlStat } from "@/components/pnl-stat";
import { TokenStandardBadge } from "@/components/token-standard-badge";
import { calculatePnl, formatMoney, shortenAddress } from "@/lib/pnl";
import { getTemplate } from "@/lib/templates";
import { TEMPLATE_IDS, type CardData, type TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";

interface CardPreviewProps {
  data: CardData;
  className?: string;
  label?: string;
}

type CardStyle = CSSProperties & {
  "--pnl-accent": string;
  "--pnl-accent-soft": string;
};

function PreviewHeader({ data, isProfit, templateName }: { data: CardData; isProfit: boolean; templateName: string }) {
  return (
    <div className="flex items-center justify-between gap-[2cqw]">
      <div className="flex items-center gap-[1.1cqw]">
        <span className="pnl-card__logo-mark">
          <Zap className="size-[1.7cqw]" />
        </span>
        <div>
          <span className="pnl-card__brand">PNL Cards</span>
          <span className="pnl-card__status">
            <span className="pnl-card__status-dot" />
            {templateName} · {isProfit ? "profit" : "loss"}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-[.7cqw]">
        <ChainBadge chain={data.chain} className="pnl-card__badge h-auto border-current/15 bg-current/5 text-[1.15cqw] text-current" />
        <TokenStandardBadge standard={data.tokenStandard} className="pnl-card__badge h-auto border-current/15 bg-current/5 text-[1.05cqw] text-current/70" />
      </div>
    </div>
  );
}

function CardAtmosphere({ template, isProfit }: { template: TemplateId; isProfit: boolean }) {
  const tape = isProfit
    ? ["PNL captured", "realized gain", "onchain receipt", "share ready"]
    : ["loss logged", "risk note", "onchain receipt", "lesson saved"];

  return (
    <>
      <div className="pnl-card__grid-layer" aria-hidden="true" />
      <div className="pnl-card__orb pnl-card__orb-a" aria-hidden="true" />
      <div className="pnl-card__orb pnl-card__orb-b" aria-hidden="true" />
      <div className="pnl-card__tape" aria-hidden="true">
        {tape.map((item) => (
          <span key={`${template}-${item}`}>{item}</span>
        ))}
      </div>
    </>
  );
}

function RoiChip({ roi, isProfit, className }: { roi: number; isProfit: boolean; className?: string }) {
  const DirectionIcon = isProfit ? ArrowUpRight : ArrowDownRight;

  return (
    <div className={cn("pnl-card__roi-chip", className)}>
      <span className="pnl-card__roi-icon">
        <DirectionIcon className="size-[2.1cqw]" />
      </span>
      <span className="pnl-card__roi">{roi >= 0 ? "+" : ""}{roi.toFixed(2)}%</span>
      <span className="pnl-card__roi-label">ROI</span>
    </div>
  );
}

function AmountBlock({ amount, alignRight = false }: { amount: string; alignRight?: boolean }) {
  return (
    <div className={cn("pnl-card__amount-wrap", alignRight && "text-right")} data-amount={amount}>
      <div className="pnl-card__amount">{amount}</div>
    </div>
  );
}

function SignalBars({ isProfit }: { isProfit: boolean }) {
  const bars = isProfit ? ["28%", "52%", "42%", "76%", "61%", "92%"] : ["82%", "65%", "72%", "46%", "54%", "25%"];

  return (
    <div className="pnl-card__signal-bars" aria-hidden="true">
      {bars.map((height, index) => (
        <span key={`${height}-${index}`} style={{ height }} />
      ))}
    </div>
  );
}

function DepthLadder({ isProfit }: { isProfit: boolean }) {
  const rows = [0.94, 0.72, 0.55, 0.38, 0.26, 0.17, 0.1];

  return (
    <div className="pnl-card__ladder" aria-hidden="true">
      {rows.map((depth, index) => (
        <span key={`ask-${index}`} className="pnl-card__ladder-row pnl-card__ladder-row--ask" style={{ width: `${depth * 100}%` }} />
      ))}
      <span className="pnl-card__ladder-mid">{isProfit ? "filled" : "stopped"}</span>
      {[...rows].reverse().map((depth, index) => (
        <span key={`bid-${index}`} className="pnl-card__ladder-row pnl-card__ladder-row--bid" style={{ width: `${depth * 100}%` }} />
      ))}
    </div>
  );
}

function LayoutDecor({ layout, isProfit }: { layout: string; isProfit: boolean }) {
  if (layout === "blueprint") {
    return (
      <>
        <div className="pnl-card__ticks" aria-hidden="true">
          <span /><span /><span /><span />
        </div>
        <div className="pnl-card__dimension" aria-hidden="true">
          <span className="pnl-card__dimension-label">realized span</span>
        </div>
      </>
    );
  }

  if (layout === "telemetry") {
    return (
      <>
        <div className="pnl-card__brackets" aria-hidden="true">
          <span /><span /><span /><span />
        </div>
        <div className="pnl-card__reticle" aria-hidden="true">
          <span className="pnl-card__reticle-ring" />
          <span className="pnl-card__reticle-cross" />
          <span className="pnl-card__reticle-tag">{isProfit ? "TRK · LOCK" : "TRK · LOSS"}</span>
        </div>
      </>
    );
  }

  if (layout === "orderbook") {
    return <DepthLadder isProfit={isProfit} />;
  }

  return null;
}

function MetricRow({ data }: { data: CardData }) {
  const calculation = calculatePnl(data);

  return (
    <div className="grid grid-cols-4 gap-[2cqw] border-t border-current/12 pt-[2.6cqw]">
      <PnlStat label="Entry" value={formatMoney(calculation.entry, data.currency, true)} />
      <PnlStat label="Exit" value={formatMoney(calculation.exit, data.currency, true)} />
      <PnlStat label="Fees" value={formatMoney(calculation.fees, data.currency, true)} />
      <PnlStat label="Wallet" value={shortenAddress(data.walletAddress)} />
    </div>
  );
}

export const CardPreview = forwardRef<HTMLDivElement, CardPreviewProps>(function CardPreview(
  { data, className, label = "Generated PNL card preview" },
  ref,
) {
  const calculation = calculatePnl(data);
  const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }).format(new Date());
  const template = getTemplate(data.template);
  const isNft = template.layout === "collectible";
  const isPass = template.layout === "pass";
  const isSeal = template.layout === "seal";
  const isClean =
    template.layout === "report" || template.layout === "receipt" || template.layout === "minimal" || template.layout === "riso";
  const isMeme = template.layout === "poster" || template.layout === "pixel";
  const isSolana = template.layout === "neon";
  const isBlood = template.layout === "slash" || template.layout === "alert";
  const isCentered =
    template.layout === "metal" || template.layout === "sunset" || template.layout === "aurora" || template.layout === "contour";
  const amount = formatMoney(calculation.pnl, data.currency, true);
  const accent = calculation.isProfit
    ? { accent: template.accent, soft: template.soft }
    : { accent: template.lossAccent, soft: template.lossSoft };
  const cardStyle: CardStyle = {
    aspectRatio: data.aspect === "square" ? "1 / 1" : "16 / 9",
    "--pnl-accent": accent.accent,
    "--pnl-accent-soft": accent.soft,
  };

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className={cn(
        "pnl-card",
        `template-${data.template}`,
        `layout-${template.layout}`,
        calculation.isProfit ? "pnl-positive" : "pnl-negative",
        `pnl-aspect-${data.aspect}`,
        className,
      )}
      style={cardStyle}
    >
      {data.screenshot ? (
        <div
          className="pnl-card__screenshot-bg"
          style={{ backgroundImage: `url(${data.screenshot})`, opacity: data.screenshotBlend / 100 }}
        />
      ) : null}
      <div className="pnl-card__screenshot-shade" />
      <CardAtmosphere template={data.template} isProfit={calculation.isProfit} />

      <MiniChart positive={calculation.isProfit} className={cn("pnl-card__chart", isMeme && "opacity-15")} />

      {isBlood ? <div className="pnl-card__slash" aria-hidden="true" /> : null}
      {isSolana || template.layout === "orbit" ? <div className="pnl-card__neon-rail" aria-hidden="true" /> : null}
      {isMeme ? <div className="pnl-card__sticker">{calculation.isProfit ? "send it" : "rekt?"}</div> : null}
      <LayoutDecor layout={template.layout} isProfit={calculation.isProfit} />
      <div className="pnl-card__template-code" aria-hidden="true">{String(TEMPLATE_IDS.indexOf(data.template) + 1).padStart(2, "0")}</div>

      <div className="pnl-card__inner">
        <PreviewHeader data={data} isProfit={calculation.isProfit} templateName={template.name} />

        {isPass ? (
          <div className="pnl-card__pass">
            <div className="pnl-card__pass-main">
              <div className="pnl-card__kicker">{template.eyebrow} · {date}</div>
              <div className="pnl-card__pass-route">
                <div className="pnl-card__pass-point">
                  <span className="pnl-card__pass-code">ENT</span>
                  <span className="pnl-card__pass-sub">{formatMoney(calculation.entry, data.currency, true)}</span>
                </div>
                <span className="pnl-card__pass-line" aria-hidden="true" />
                <div className="pnl-card__pass-point pnl-card__pass-point--end">
                  <span className="pnl-card__pass-code">EXT</span>
                  <span className="pnl-card__pass-sub">{formatMoney(calculation.exit, data.currency, true)}</span>
                </div>
              </div>
              <div className="pnl-card__asset mt-[1.4cqw]">{data.assetName} <span className="font-mono text-[1.5cqw] opacity-45">{data.symbol}</span></div>
              <AmountBlock amount={amount} />
              <p className="pnl-card__caption mt-[2cqw]">{data.note || "Position boarded and closed."}</p>
            </div>
            <div className="pnl-card__pass-stub">
              <span className="pnl-card__side-label">net return</span>
              <RoiChip roi={calculation.roi} isProfit={calculation.isProfit} />
              <div>
                <span className="pnl-card__side-label">holder</span>
                <span className="block font-mono text-[1.35cqw]">{shortenAddress(data.walletAddress)}</span>
              </div>
              <span className="pnl-card__pass-barcode" aria-hidden="true" />
            </div>
          </div>
        ) : isSeal ? (
          <div className="pnl-card__seal-body">
            <div className="pnl-card__kicker">Certified record of a realized position</div>
            <div className="pnl-card__asset mt-[1.6cqw]">{data.assetName} <span className="font-mono text-[1.6cqw] opacity-50">/{data.symbol}</span></div>
            <AmountBlock amount={amount} />
            <RoiChip roi={calculation.roi} isProfit={calculation.isProfit} className="mt-[1.6cqw]" />
            <p className="pnl-card__caption mt-[2.4cqw] max-w-[52cqw]">{data.note || "Entered on thesis. Closed on evidence."}</p>
            <div className="pnl-card__seal-mark" aria-hidden="true">
              <span className="pnl-card__seal-mark-inner">{calculation.isProfit ? "GAIN" : "LOSS"}</span>
            </div>
          </div>
        ) : isNft ? (
          <div className="grid flex-1 grid-cols-[.78fr_1.22fr] items-center gap-[4cqw] py-[2.6cqw]">
            <div
              className="pnl-card__nft-frame"
              style={data.screenshot ? { backgroundImage: `url(${data.screenshot})`, backgroundPosition: "center", backgroundSize: "cover" } : undefined}
            >
              {!data.screenshot ? <Diamond className="absolute left-1/2 top-1/2 size-[10cqw] -translate-x-1/2 -translate-y-1/2 text-white/70" /> : null}
              <span className="absolute bottom-[1.6cqw] left-[1.6cqw] rounded-full bg-black/55 px-[1.3cqw] py-[.6cqw] text-[1.1cqw] backdrop-blur">NFT FLIP</span>
            </div>
            <div>
              <div className="pnl-card__kicker">Realized collection PNL</div>
              <div className="pnl-card__asset mt-[1.2cqw]">{data.assetName} <span className="opacity-45">#{data.symbol}</span></div>
              <AmountBlock amount={amount} />
              <RoiChip roi={calculation.roi} isProfit={calculation.isProfit} className="mt-[1.8cqw]" />
            </div>
          </div>
        ) : isClean ? (
          <div className="grid flex-1 grid-cols-[1.18fr_.82fr] items-center gap-[5cqw] py-[3.5cqw]">
            <div>
              <div className="pnl-card__kicker">{template.eyebrow} · {date}</div>
              <div className="pnl-card__asset mt-[1.4cqw]">{data.assetName} <span className="font-mono text-[1.5cqw] opacity-45">/{data.symbol}</span></div>
              <AmountBlock amount={amount} />
            </div>
            <div className="border-l border-black/15 pl-[4cqw]">
              <div className="pnl-card__kicker">Net return</div>
              <RoiChip roi={calculation.roi} isProfit={calculation.isProfit} className="mt-[1.5cqw]" />
              <p className="pnl-card__caption mt-[3cqw] text-black/70">{data.note || "A clear record of the trade."}</p>
            </div>
          </div>
        ) : (
          <div className={cn("pnl-card__main-layout", isMeme && "pnl-card__main-layout--meme")}>
            <div className={cn("pnl-card__primary", isBlood && "items-end text-right", isCentered && "items-center text-center")}>
              <div className="pnl-card__kicker">{template.eyebrow} · realized position</div>
              <div className="pnl-card__asset mt-[1.2cqw]">{data.assetName} <span className="font-mono text-[1.5cqw] opacity-45">{data.symbol}</span></div>
              <AmountBlock amount={amount} alignRight={isBlood} />
              <RoiChip roi={calculation.roi} isProfit={calculation.isProfit} className={cn("mt-[1.8cqw]", isBlood && "self-end")} />
              {!isMeme ? <p className={cn("pnl-card__caption mt-[2.4cqw]", isBlood && "self-end text-right")}>{data.note || "The trade, documented."}</p> : null}
            </div>
            <div className={cn("pnl-card__side-panel", isMeme && "pnl-card__side-panel--meme")}>
              <div>
                <span className="pnl-card__side-label">status</span>
                <strong>{calculation.isProfit ? "TAKE PROFIT" : "DAMAGE CONTROL"}</strong>
              </div>
              <SignalBars isProfit={calculation.isProfit} />
              <div>
                <span className="pnl-card__side-label">wallet</span>
                <span className="font-mono">{shortenAddress(data.walletAddress)}</span>
              </div>
            </div>
          </div>
        )}

        <div>
          <MetricRow data={data} />
          <div className="mt-[2cqw] flex items-center justify-between gap-[2cqw]">
            {isNft ? <span className="pnl-card__caption">{data.note || "Minted early. Sold into strength."}</span> : <span className="pnl-card__watermark">{date}</span>}
            <span className="pnl-card__watermark">made with PNL Cards</span>
          </div>
        </div>
      </div>
    </div>
  );
});
