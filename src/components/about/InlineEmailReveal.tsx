import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/site.config";

interface InlineEmailRevealProps {
	revealLabel: string;
	copyLabel: string;
	copiedLabel: string;
}

const InlineEmailReveal = ({
	revealLabel,
	copyLabel,
	copiedLabel,
}: InlineEmailRevealProps) => {
	const [isRevealed, setIsRevealed] = useState(false);
	const [isCopied, setIsCopied] = useState(false);
	const email = useMemo(
		() => (isRevealed ? siteConfig.contact.publicEmail : ""),
		[isRevealed],
	);

	const copyEmail = async () => {
		if (!email) return;

		try {
			await navigator.clipboard.writeText(email);
			setIsCopied(true);
			window.setTimeout(() => setIsCopied(false), 1500);
		} catch {
			setIsCopied(false);
		}
	};

	if (!isRevealed) {
		return (
			<button
				type="button"
				onClick={() => setIsRevealed(true)}
				className="my-link-no-icon inline-flex items-center underline-offset-4 transition-colors hover:text-accent-foreground hover:underline"
			>
				{revealLabel}
			</button>
		);
	}

	return (
		<span className="inline-flex items-center gap-1 align-baseline">
			<span className="font-mono text-[0.95em] text-foreground">{email}</span>
			<button
				type="button"
				onClick={copyEmail}
				title={isCopied ? copiedLabel : copyLabel}
				aria-label={isCopied ? copiedLabel : copyLabel}
				className="inline-flex h-5 w-5 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground"
			>
				{isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
			</button>
		</span>
	);
};

export default InlineEmailReveal;
