import Image from "next/image";
import { Sparkles } from "lucide-react";
import { RefineButton } from "../ui/RefineButton";
import { usePrompt } from "@/app/context/PromptContext";
import { Footer } from "../ui/Footer";
import PromptPreview from "./PromptPreview";
import { OriginalPrompt } from "./OriginalPrompt";
import { ImprovementsList } from "./ImprovementsList";

export function PromptResponse() {
  const { improvements, refinedPrompt, setCurrentView, originalPrompt } =
    usePrompt();

  return (
    <div className="mx-4 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
      <div className="flex flex-col gap-4">
        <OriginalPrompt value={originalPrompt} />
        <Footer />
        <Image
          src="/flow.png"
          alt="Refine AI!"
          width={1000}
          height={250}
          className="mt-4"
        />
      </div>
      <div className="flex flex-col ">
        <PromptPreview
          preview={refinedPrompt}
          title="Tu prompt refinado"
          readOnly={false}
          icon={Sparkles}
        />

        <ImprovementsList improvements={improvements} />
        <RefineButton
          variant="secondary"
          label="Comenzar de nuevo"
          onClick={() => setCurrentView("builder")}
        />
      </div>
    </div>
  );
}
