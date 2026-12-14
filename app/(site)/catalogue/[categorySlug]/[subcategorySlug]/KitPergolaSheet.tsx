import Image from "next/image";
import {
  ClockIcon,
  CubeIcon,
  ConnectorIcon,
  PlateIcon,
  ScrewIcon,
  PlusIcon,
  ShieldIcon,
  CutleryIcon,
  LoungerIcon,
  SproutIcon,
} from "@/components/Icons";
import { formatPrice, formatStatus } from "@/lib/priceUnits";
import s from "./kit-pergola.module.css";

const KIT_ITEMS = [
  {
    Icon: CubeIcon,
    title: "9 Poteaux",
    detail: "section 90/90 mm",
    note: "bois traité autoclave classe 4 marron",
  },
  {
    Icon: ConnectorIcon,
    title: "4 Connecteurs robustes",
    detail: "thermo laqués",
    note: "pour l'assemblage",
  },
  {
    Icon: PlateIcon,
    title: "4 Platines à visser",
    detail: "thermo laquées",
    note: "pour une fixation stable",
  },
  {
    Icon: ScrewIcon,
    title: "Visserie complète",
    detail: "incluse",
    note: "",
  },
];

const ADVANTAGES = [
  {
    Icon: ClockIcon,
    title: "Montage simple et rapide,",
    detail: "même pour les bricoleurs débutants.",
  },
  {
    Icon: ShieldIcon,
    title: "Bois traité autoclave classe 4 :",
    detail: "Durable et résistant aux intempéries.",
  },
];

const IDEAL_FOR = [
  { Icon: CutleryIcon, label: "Créer un espace repas ombragé" },
  { Icon: LoungerIcon, label: "Un coin détente" },
  { Icon: SproutIcon, label: "Et bien plus…" },
];

type KitPergolaProduct = {
  name: string;
  longDescription: string | null;
  priceStatus: string | null;
  priceUnit: string | null;
  images: { url: string }[];
  dimensions: { price: number | null; priceUnitSuffix: string | null }[];
};

export default function KitPergolaSheet({ product }: { product: KitPergolaProduct }) {
  const photoUrl = product.images[0]?.url ?? "/images/kit-pergola.png";
  const pricedDimension = product.dimensions.find((d) => d.price != null);
  const priceText = pricedDimension
    ? formatPrice(pricedDimension.price, product.priceUnit, pricedDimension.priceUnitSuffix)
    : null;
  const priceDisplay = priceText ?? formatStatus(product.priceStatus) ?? "Nous consulter";

  return (
    <div className={s.sheet}>
      <div className={s.header}>
        <h2 className={s.title}>{product.name}</h2>
        <p className={s.subtitle}>Créez un espace de vie extérieur</p>
      </div>

      <div className={s.hero}>
        <div className={s.heroPhoto}>
          <Image src={photoUrl} alt="Kit pergola toit plat 3x3m installé sur une terrasse" fill sizes="(max-width: 800px) 100vw, 55vw" />
        </div>

        <div className={s.heroInfo}>
          {product.longDescription && (
            <div className={s.heroText} dangerouslySetInnerHTML={{ __html: product.longDescription }} />
          )}

          <div className={s.priceBox}>
            <span className={s.priceLabel}>Kit complet</span>
            <span className={s.priceValue}>{priceDisplay}</span>
          </div>
        </div>
      </div>

      <h3 className={s.sectionTitle}>Le kit comprend</h3>
      <div className={s.kitGrid}>
        {KIT_ITEMS.map((item) => (
          <div key={item.title} className={s.kitCard}>
            <item.Icon className={s.kitIcon} />
            <p className={s.kitTitle}>{item.title}</p>
            <p className={s.kitDetail}>{item.detail}</p>
            {item.note && <p className={s.kitNote}>{item.note}</p>}
          </div>
        ))}

        <PlusIcon className={s.kitPlus} />

        <div className={`${s.kitCard} ${s.kitCardExtra}`}>
          <div className={s.kitExtraPhoto}>
            <Image src="/images/pin-des-landes.jpg" alt="Ganivelle en pin des Landes CL4 marron" fill sizes="220px" />
          </div>
          <p className={s.kitTitle}>Ganivelle en Pin des Landes</p>
          <p className={s.kitDetail}>CL4 marron</p>
        </div>
      </div>

      <div className={s.lowerGrid}>
        <div className={s.advantages}>
          <h3 className={s.sectionTitle}>Les avantages</h3>
          <div className={s.advantagesGrid}>
            {ADVANTAGES.map((a) => (
              <div key={a.title} className={s.advantageCard}>
                <a.Icon className={s.advantageIcon} />
                <p className={s.advantageTitle}>{a.title}</p>
                <p className={s.advantageDetail}>{a.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={s.idealFor}>
          <h3 className={s.sectionTitle}>Idéal pour :</h3>
          <div className={s.idealForGrid}>
            {IDEAL_FOR.map((item) => (
              <div key={item.label} className={s.idealForCard}>
                <item.Icon className={s.idealForIcon} />
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
