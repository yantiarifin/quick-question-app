import { motion } from 'motion/react';
import { User } from '../types';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Menu } from 'lucide-react';

interface HeaderProps {
  user: User;
  onMenuClick: () => void;
}

export function Header({ user, onMenuClick }: HeaderProps) {
  const getCreditColor = () => {
    if (user.credits >= 10) return 'from-green-500 to-emerald-600';
    if (user.credits >= 5) return 'from-blue-500 to-cyan-600';
    if (user.credits >= 3) return 'from-yellow-500 to-orange-600';
    return 'from-orange-500 to-red-600';
  };

  return (
    <div className="bg-white/80 backdrop-blur-md border-b border-border px-4 py-3 flex items-center justify-between sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="hover:bg-teal-50"
        >
          <Menu className="w-5 h-5 text-teal-600" />
        </Button>
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Avatar className="w-10 h-10 ring-2 ring-teal-200">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-teal-600 text-white">
              {user.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
        </motion.div>
        <div>
          <h3 className="text-foreground">{user.name}</h3>
        </div>
      </div>
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Badge 
          variant="secondary" 
          className={`flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r ${getCreditColor()} text-white border-0 shadow-md`}
        >
          <motion.svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 24 24"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </motion.svg>
          <span>{user.credits} credits</span>
        </Badge>
      </motion.div>
    </div>
  );
}
