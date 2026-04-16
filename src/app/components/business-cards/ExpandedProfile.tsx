import { X, Linkedin, Globe, Github, Instagram, Twitter, Youtube, Calendar, MessageCircle, ExternalLink, Phone, Mail } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

interface SocialLink {
  type: string;
  url: string;
  icon?: string;
}

interface ExpandedProfileProps {
  data: {
    name: string;
    title: string;
    company: string;
    phone: string;
    email: string;
    avatar?: string;
    social_links?: SocialLink[];
  };
  onClose: () => void;
}

const getLinkIcon = (type: string) => {
  const icons: Record<string, any> = {
    linkedin: Linkedin,
    github: Github,
    website: Globe,
    globe: Globe,
    instagram: Instagram,
    twitter: Twitter,
    youtube: Youtube,
    calendly: Calendar,
    whatsapp: MessageCircle,
    phone: Phone,
    mail: Mail,
    email: Mail,
  };
  return icons[type.toLowerCase()] || Globe;
};

export function ExpandedProfile({ data, onClose }: ExpandedProfileProps) {
  const initials = data.name.split(' ').map(n => n[0]).join('').toUpperCase();


  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-50 rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-white overflow-hidden flex-shrink-0 ring-4 ring-white/30">
              {data.avatar ? (
                <img src={data.avatar} alt={data.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-blue-600 font-bold text-xl">
                  {initials}
                </div>
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold mb-1">{data.name}</h2>
              <p className="text-sm text-blue-100">{data.title}</p>
              <p className="text-sm text-blue-100 font-medium">{data.company}</p>
            </div>
          </div>

          {/* Contact Quick Actions */}
          <div className="flex gap-2">
            <a
              href={`tel:${data.phone}`}
              className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg py-2 px-3 text-center text-sm font-medium transition-colors"
            >
              Call
            </a>
            <a
              href={`mailto:${data.email}`}
              className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg py-2 px-3 text-center text-sm font-medium transition-colors"
            >
              Email
            </a>
          </div>
        </div>

        {/* Scrollable Links */}
        <ScrollArea className="h-[500px] px-6 py-6">
          {data.social_links && data.social_links.length > 0 ? (
            <div className="space-y-2">
              {data.social_links.map((link, index) => {
                const Icon = getLinkIcon(link.type);
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-white hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 capitalize">{link.type}</p>
                        <p className="text-xs text-gray-500 truncate max-w-[200px]">{link.url}</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p className="text-sm">No additional links added yet</p>
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}
