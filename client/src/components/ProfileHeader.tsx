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
    <header className="text-center py-16">
      <img
        src={imageUrl}
        alt={name}
        className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
        data-testid="img-profile"
      />
      <h1 className="text-5xl font-bold mb-4" data-testid="text-name">
        {name}
      </h1>
      <div className="flex items-center justify-center gap-4 text-muted-foreground mb-6 flex-wrap">
        <a
          href={`mailto:${email}`}
          className="flex items-center gap-2 hover:text-foreground transition-colors"
          data-testid="link-email"
        >
          <Mail className="w-4 h-4" />
          <span>{email}</span>
        </a>
        <span className="text-muted-foreground/50">•</span>
        <a
          href={`tel:${phone}`}
          className="flex items-center gap-2 hover:text-foreground transition-colors"
          data-testid="link-phone"
        >
          <Phone className="w-4 h-4" />
          <span>{phone}</span>
        </a>
      </div>
      <div className="flex items-center justify-center gap-4 mb-8">
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-github"
          >
            <Github className="w-5 h-5" />
          </a>
        )}
        {linkedinUrl && (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-linkedin"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        )}
      </div>
      <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-summary">
        {summary}
      </p>
    </header>
  );
}
