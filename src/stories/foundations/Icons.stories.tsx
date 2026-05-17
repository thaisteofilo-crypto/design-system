import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  // Brand / UI
  Home, Search, Settings, User, Users, Bell, Mail, Lock, Unlock, Eye, EyeOff,
  // Navigation
  ChevronLeft, ChevronRight, ChevronUp, ChevronDown, ArrowLeft, ArrowRight, ArrowUp, ArrowDown,
  Menu, X, MoreHorizontal, MoreVertical, ExternalLink,
  // Actions
  Plus, Minus, Check, Trash2, Edit, Copy, Download, Upload, Share2, RefreshCw, RotateCcw,
  // Files
  File, FileText, Folder, FolderOpen, Image, Film, Music,
  // Communication
  MessageCircle, MessageSquare, Phone, Video, Send,
  // Status / Feedback
  Info, AlertCircle, AlertTriangle, CheckCircle, XCircle, HelpCircle, Loader2,
  // Layout
  Grid, List, Columns, Rows, Sidebar, PanelLeft, LayoutDashboard,
  // Text Formatting
  Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, AlignJustify,
  // Data
  BarChart, LineChart, PieChart, TrendingUp, TrendingDown,
  // Misc
  Star, Heart, Bookmark, Tag, Calendar, Clock, Globe, Link, Code, Terminal,
  Sun, Moon, Palette, Sparkles, Zap, Shield,
} from 'lucide-react'

const meta: Meta = {
  title: 'Design System/Foundations/Icons',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

function IconGrid({ icons }: { icons: { icon: React.ElementType; name: string }[] }) {
  return (
    <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
      {icons.map(({ icon: Icon, name }) => (
        <div
          key={name}
          className="flex flex-col items-center gap-1.5 rounded-lg border border-border p-3 hover:bg-muted transition-colors cursor-default"
          title={name}
        >
          <Icon className="size-5 text-foreground" />
          <span className="font-mono text-[9px] text-muted-foreground text-center leading-tight break-all">{name}</span>
        </div>
      ))}
    </div>
  )
}

export const AllIcons: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-base font-semibold text-foreground border-b border-border pb-2 mb-4">Interface</h2>
        <IconGrid icons={[
          { icon: Home, name: 'Home' }, { icon: Search, name: 'Search' },
          { icon: Settings, name: 'Settings' }, { icon: User, name: 'User' },
          { icon: Users, name: 'Users' }, { icon: Bell, name: 'Bell' },
          { icon: Mail, name: 'Mail' }, { icon: Lock, name: 'Lock' },
          { icon: Unlock, name: 'Unlock' }, { icon: Eye, name: 'Eye' },
          { icon: EyeOff, name: 'EyeOff' }, { icon: Globe, name: 'Globe' },
          { icon: Link, name: 'Link' }, { icon: Code, name: 'Code' },
          { icon: Terminal, name: 'Terminal' }, { icon: Shield, name: 'Shield' },
        ]} />
      </div>

      <div>
        <h2 className="text-base font-semibold text-foreground border-b border-border pb-2 mb-4">Navigation</h2>
        <IconGrid icons={[
          { icon: ChevronLeft, name: 'ChevronLeft' }, { icon: ChevronRight, name: 'ChevronRight' },
          { icon: ChevronUp, name: 'ChevronUp' }, { icon: ChevronDown, name: 'ChevronDown' },
          { icon: ArrowLeft, name: 'ArrowLeft' }, { icon: ArrowRight, name: 'ArrowRight' },
          { icon: ArrowUp, name: 'ArrowUp' }, { icon: ArrowDown, name: 'ArrowDown' },
          { icon: Menu, name: 'Menu' }, { icon: X, name: 'X' },
          { icon: MoreHorizontal, name: 'MoreHorizontal' }, { icon: MoreVertical, name: 'MoreVertical' },
          { icon: ExternalLink, name: 'ExternalLink' },
        ]} />
      </div>

      <div>
        <h2 className="text-base font-semibold text-foreground border-b border-border pb-2 mb-4">Actions</h2>
        <IconGrid icons={[
          { icon: Plus, name: 'Plus' }, { icon: Minus, name: 'Minus' },
          { icon: Check, name: 'Check' }, { icon: Trash2, name: 'Trash2' },
          { icon: Edit, name: 'Edit' }, { icon: Copy, name: 'Copy' },
          { icon: Download, name: 'Download' }, { icon: Upload, name: 'Upload' },
          { icon: Share2, name: 'Share2' }, { icon: RefreshCw, name: 'RefreshCw' },
          { icon: RotateCcw, name: 'RotateCcw' }, { icon: Send, name: 'Send' },
        ]} />
      </div>

      <div>
        <h2 className="text-base font-semibold text-foreground border-b border-border pb-2 mb-4">Status & Feedback</h2>
        <IconGrid icons={[
          { icon: Info, name: 'Info' }, { icon: AlertCircle, name: 'AlertCircle' },
          { icon: AlertTriangle, name: 'AlertTriangle' }, { icon: CheckCircle, name: 'CheckCircle' },
          { icon: XCircle, name: 'XCircle' }, { icon: HelpCircle, name: 'HelpCircle' },
          { icon: Loader2, name: 'Loader2' }, { icon: Sparkles, name: 'Sparkles' },
          { icon: Zap, name: 'Zap' },
        ]} />
      </div>

      <div>
        <h2 className="text-base font-semibold text-foreground border-b border-border pb-2 mb-4">Layout</h2>
        <IconGrid icons={[
          { icon: Grid, name: 'Grid' }, { icon: List, name: 'List' },
          { icon: Columns, name: 'Columns' }, { icon: Rows, name: 'Rows' },
          { icon: Sidebar, name: 'Sidebar' }, { icon: PanelLeft, name: 'PanelLeft' },
          { icon: LayoutDashboard, name: 'LayoutDashboard' },
        ]} />
      </div>

      <div>
        <h2 className="text-base font-semibold text-foreground border-b border-border pb-2 mb-4">Text Formatting</h2>
        <IconGrid icons={[
          { icon: Bold, name: 'Bold' }, { icon: Italic, name: 'Italic' },
          { icon: Underline, name: 'Underline' }, { icon: AlignLeft, name: 'AlignLeft' },
          { icon: AlignCenter, name: 'AlignCenter' }, { icon: AlignRight, name: 'AlignRight' },
          { icon: AlignJustify, name: 'AlignJustify' },
        ]} />
      </div>

      <div>
        <h2 className="text-base font-semibold text-foreground border-b border-border pb-2 mb-4">Data & Charts</h2>
        <IconGrid icons={[
          { icon: BarChart, name: 'BarChart' }, { icon: LineChart, name: 'LineChart' },
          { icon: PieChart, name: 'PieChart' }, { icon: TrendingUp, name: 'TrendingUp' },
          { icon: TrendingDown, name: 'TrendingDown' },
        ]} />
      </div>

      <div>
        <h2 className="text-base font-semibold text-foreground border-b border-border pb-2 mb-4">Miscellaneous</h2>
        <IconGrid icons={[
          { icon: Star, name: 'Star' }, { icon: Heart, name: 'Heart' },
          { icon: Bookmark, name: 'Bookmark' }, { icon: Tag, name: 'Tag' },
          { icon: Calendar, name: 'Calendar' }, { icon: Clock, name: 'Clock' },
          { icon: File, name: 'File' }, { icon: FileText, name: 'FileText' },
          { icon: Folder, name: 'Folder' }, { icon: FolderOpen, name: 'FolderOpen' },
          { icon: Image, name: 'Image' }, { icon: Film, name: 'Film' },
          { icon: Music, name: 'Music' }, { icon: MessageCircle, name: 'MessageCircle' },
          { icon: MessageSquare, name: 'MessageSquare' }, { icon: Phone, name: 'Phone' },
          { icon: Video, name: 'Video' }, { icon: Sun, name: 'Sun' },
          { icon: Moon, name: 'Moon' }, { icon: Palette, name: 'Palette' },
        ]} />
      </div>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="space-y-6">
      {[
        { size: 'size-3', label: '12px (xs)' },
        { size: 'size-4', label: '16px (sm)' },
        { size: 'size-5', label: '20px (default)' },
        { size: 'size-6', label: '24px (md)' },
        { size: 'size-8', label: '32px (lg)' },
        { size: 'size-10', label: '40px (xl)' },
      ].map(({ size, label }) => (
        <div key={size} className="flex items-center gap-4">
          <Star className={`${size} text-primary`} />
          <span className="font-mono text-sm text-muted-foreground">.{size} — {label}</span>
        </div>
      ))}
    </div>
  ),
}
