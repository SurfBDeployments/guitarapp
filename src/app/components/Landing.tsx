import landingbassImg from "../../imports/landingbass.png";

import JamMasterLogo from "../../imports/jammasterlogo2.png";

interface Props {
  onGetStarted: () => void;
  onLogin: () => void;
  onPrivacy: () => void;
}


export function Landing({ onGetStarted, onLogin, onPrivacy }: Props) {
  return (
    <div className="flex flex-col items-center px-6" style={{ minHeight: "100%", paddingBottom: 40 }}>
      <main>

        {/* Title block */}
        <div className="text-center mt-8 mb-1" style={{
          display: 'flex', alignItems: 'center'
        }}>
          <img
            src={JamMasterLogo}
            alt="JamMaster Tuning"
            className="w-[50px] h-[50px]"
          />
          <h1 className="font-bold text-foreground leading-tight" style={{ fontSize: 28, letterSpacing: "-0.02em" }}>
            JamMaster<span style={{ fontWeight: 'normal', fontStyle: 'italic' }}>Tuning</span>
          </h1>

        </div>
        <span className="text-foreground font-semibold text-center mb-6" style={{ fontSize: 18, textAlign: 'center', display: 'flow' }}>
          Get Tuned, Jam Hard!
        </span>



        {/* Guitar image */}
        <div
          className="flex items-center justify-center flex-1 w-full"
          style={{ minHeight: 300, maxHeight: 360 }}
        >
          <img
            src={landingbassImg}
            alt="Red sunburst electric bass guitar"
            className="object-contain drop-shadow-2xl"
            style={{ maxHeight: 340, maxWidth: 280 }}
          />
        </div>

        {/* Buttons */}
        <div className="w-full flex flex-col gap-3 mt-6 justify-center" style={{ maxWidth: "325px", margin: "20 auto", width: "100%" }}>
          <button
            onClick={onGetStarted}
            className="w-full py-3.5 rounded-xl shadow-md bg-muted text-foreground font-medium text-sm border border-border" id="getstarted"
          >
            Get Started
          </button>
          <button
            onClick={onLogin}
            className="w-full py-3.5 rounded-xl shadow-md bg-muted text-foreground font-medium text-sm border border-border" id="login"
          >
            Log in
          </button>
          {/* Privacy */}

          <button
            className="text-sm underline text-foreground underline-offset-2 mt-4 justify-center" id="priv"
            onClick={() => onPrivacy()}
          >
            Privacy Policy
          </button>
        </div>


      </main>
    </div>
  );
}
