export interface ChatDataType {
  id: string
  description: string
  role: string
  created_at: Date
  pinned: boolean
}

export interface AgentDataType {
  id: string
  agent_id: string
  name: string
  description: string
  version: number
  agent_type: string
  created_at: string
  updated_at: string
  category?: string
  creator?: string
  input_instructions?: string
  output_instructions?: string
  icon?: string
  welcome_message?: string,
  installed?: boolean
  pinned?: boolean
}

export interface DocumentPreviewType {
  name?: string
  type?: string | null
  uri?: string | null
}

export interface GroupedItems {
  [key: string]: ChatDataType[]
}

export interface ToggleType {
  id: number
  type: string
  state: boolean
  active?: boolean
  length?: boolean
}

export interface ChatFileType {
  id: string
  fine_link: string
  chat_content_id?: string
  user_id: string
  created_at: Date
}

export interface FileProcessType {
  file: File
  progress: number
  id: string
  publicUrl?: string
  fileId: string
}

export interface AIAgentUserChat {
  id: string
  user_id: string
  agent_id: string
  title: string
  created_at: string
  updated_at: string
}

export interface AIAgentChatType {
  id: string
  agent_id: string
  user_id: string
  title: string
  updated_at: string
  created_at: string
}

export interface ChatFileProcessType {
  id: string
  file: File
  publicUrl?: string
  state: number //1: uploading, 2:parsing //3: error parsing //4: success
}