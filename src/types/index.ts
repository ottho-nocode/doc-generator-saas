export type UserPlan = 'free' | 'pro' | 'enterprise'
export interface Profile { id: string; email: string; full_name: string | null; plan: UserPlan; credits_remaining: number; stripe_customer_id: string | null; created_at: string; updated_at: string }
export interface Project { id: string; user_id: string; name: string; description: string | null; created_at: string; updated_at: string }
export interface Transcription { id: string; project_id: string; filename: string; content: string; uploaded_at: string }
export type DocumentType = 'user_stories' | 'user_flows' | 'cahier_charges' | 'screens_prompts'
export interface GeneratedDocument { id: string; project_id: string; type: DocumentType; content: string; generated_at: string }
export const PLAN_LIMITS: Record<UserPlan, { credits: number; maxProjects: number; features: string[] }> = {
  free: { credits: 3, maxProjects: 1, features: ['3 générations/mois', '1 projet', 'Export Markdown'] },
  pro: { credits: 50, maxProjects: -1, features: ['50 générations/mois', 'Projets illimités', 'Export MD + DOCX', 'Support email'] },
  enterprise: { credits: -1, maxProjects: -1, features: ['Générations illimitées', 'Projets illimités', 'Export MD + DOCX', 'API access', 'Support prioritaire'] }
}
export const DOCUMENT_TYPE_LABELS: Record<DocumentType, { label: string; description: string; icon: string }> = {
  user_stories: { label: 'User Stories', description: 'Stories utilisateur au format agile', icon: '📋' },
  user_flows: { label: 'User Flows', description: 'Parcours utilisateurs en diagrammes Mermaid', icon: '🔀' },
  cahier_charges: { label: 'Cahier des charges', description: 'Spécifications techniques complètes', icon: '📄' },
  screens_prompts: { label: 'Prompts écrans', description: 'Descriptions détaillées pour chaque interface', icon: '🖥️' }
}
