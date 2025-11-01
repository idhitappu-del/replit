import { Mail, Phone, Github, Linkedin } from "lucide-react";

interface ProfileHeaderProps {
  name: string;
  email: string;
  phone: string;
  githubUrl?: string;
  linkedinUrl?: string;
  summary: string;
  imageUrl: string;
}

export default function ProfileHeader({
  name,
  email,
  phone,
  githubUrl,
  linkedinUrl,
  summary,
  imageUrl,
}: ProfileHeaderProps) {
  return (
    <header className="py-12">
      <div className="flex gap-6 items-start">
        <img
          src={imageUrl}
          alt={name}
          className="w-24 h-24 rounded-full object-cover flex-shrink-0"
          data-testid="img-profile"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2" data-testid="text-name">
            {name}
          </h1>
          <p className="text-base text-foreground leading-relaxed mb-3" data-testid="text-summary">
            {summary}
          </p>
          <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
            <a
              href={`mailto:${email}`}
              className="hover:text-foreground transition-colors flex items-center gap-1.5"
              data-testid="link-email"
            >
              <Mail className="w-4 h-4" />
              {email}
            </a>
            <span>•</span>
            <a
              href={`tel:${phone}`}
              className="hover:text-foreground transition-colors flex items-center gap-1.5"
              data-testid="link-phone"
            >
              <Phone className="w-4 h-4" />
              {phone}
            </a>
            <span>•</span>
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
                data-testid="link-github"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
