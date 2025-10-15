import React, { useRef, useEffect } from "react";
import powerbi from "powerbi-visuals-api";
// Avoid crashing Node-based tests by guarding asset import
declare const require: any;
let logoUrl: string = "";
try { logoUrl = require("../../assets/landing.png"); } catch {}

type HostWithLaunchUrl = powerbi.extensibility.IVisualHost & { launchUrl?: (url: string) => void };

interface Props { 
  localizationManager: powerbi.extensibility.ILocalizationManager;
  host: powerbi.extensibility.IVisualHost;
}

export const Landing: React.FC<Props> = ({ localizationManager, host }) => {
  console.log("Landing component rendering");

  return (
    <div className="landing-page">
      <div className="landing-content">
        <div className="landing-logo">
          <img
            src={logoUrl}
            alt="Logo"
            className="landing-logo-image"
            onError={(e) => {
              console.log("Image failed to load");
              e.currentTarget.style.display = 'none';
            }}
            onLoad={() => {
              console.log("Image loaded successfully");
            }}
          />
        </div>
        <div className="landing-button-container">
          <button
            className="landing-doc-button"
            onClick={() => window.open("https://www.invisiolabs.com/support", "_blank")}
          >
            <div className="button-main-text">View documentation</div>
            <div className="button-sub-text">Guides, examples, and tutorials</div>
          </button>
        </div>
      </div>
    </div>
  );
};