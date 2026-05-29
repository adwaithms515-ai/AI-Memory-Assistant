import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <SignUp appearance={{
          elements: {
            card: "bg-card border-border shadow-2xl",
            headerTitle: "text-foreground",
            headerSubtitle: "text-muted-foreground",
            socialButtonsBlockButton: "border-border text-foreground hover:bg-secondary",
            formFieldLabel: "text-foreground",
            formFieldInput: "bg-background border-border text-foreground",
            footerActionLink: "text-indigo-500 hover:text-indigo-400",
            primaryButton: "bg-indigo-600 hover:bg-indigo-700 text-white"
          }
      }} />
    </div>
  );
}
