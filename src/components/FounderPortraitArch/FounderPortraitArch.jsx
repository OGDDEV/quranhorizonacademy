import { MEDIA_ASSETS } from "../../data/academyData";
import { ResponsivePicture } from "../ResponsivePicture/ResponsivePicture";
import "./FounderPortraitArch.css";
export function FounderPortraitArch({
  className = ""
}) {
  return <div className={`founderportraitarch__utility-006 ${className} `}>
      <div
    className="founderportraitarch__utility-001"
    aria-hidden="true"
  />
      <div
    className="founderportraitarch__utility-002 pattern-lattice"
    aria-hidden="true"
  />

      <div className="founderportraitarch__utility-003 arch">
        <ResponsivePicture
    asset={MEDIA_ASSETS.founder}
    sizes="(min-width: 640px) 360px, 85vw"
    alt="Founder of Quran Horizon Academy"
    className="founderportraitarch__utility-004"
  />
        <div
    className="founderportraitarch__utility-005 arch-sm"
    aria-hidden="true"
  />
      </div>
    </div>;
}
