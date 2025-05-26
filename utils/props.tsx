import { DragControls } from "framer-motion"

import { RefObject, KeyboardEvent, SetStateAction, Dispatch } from "react"
import { ChatDataType, DocumentPreviewType, FileProcessType, ToggleType, AgentDataType, ChatFileProcessType } from "./datatypes"

export interface IconProps {
  id?: string
  className?: string
  width?: string
  height?: string
  dragControls?: DragControls
}

export interface ButtonProps {
  children?: React.ReactNode
  type?: "primary" | "secondary" | "link"
  className?: string
  disabled?: boolean
  loading?: boolean
  onClick?: (e?: any) => void
}

export interface CardProps {
  type: string,
  children?: React.ReactNode,
  className?: string
}

export interface InputProps {
  label?: string,
  name?: string,
  type?: 'text' | 'password' | 'email' | 'number',
  value?: string,
  placeholder?: string,
  onChange?: (v: string) => void,
  className?: string,
  error?: string,
  setPasswordState?: (value: boolean) => void,
}

export interface ChatDeleteModalProps {
  id: string,
  isOpen: boolean
  onClose: () => void
  setChatList: (e: any) => void
}

export interface ChatNameProps {
  value?: string
  header?: boolean
  editable?: boolean
  className?: string
  onEdit?: () => void
  onClose?: () => void
  dropDownItems?: DropdownItem[]
  onUpdate?: (v: string) => void
  handlePress?: (e: KeyboardEvent<HTMLInputElement>) => void
}

export interface MenuItemsProps {
  index: number
  name: string
  href: string
  disabled: boolean
  icon: React.ReactNode
}

export interface PasswordDataProps {
  password: string
  confirmPassword: string
}

export interface UserDataProps {
  email: string
  name: string
  password: string
  confirmPassword: string
}

export interface MenuBackgroundIconProps extends React.SVGProps<SVGSVGElement> {
  translateX?: number
}

export interface MenuItemProps {
  name?: string
  disabled: boolean
  icon?: React.ReactNode
  onClick?: (index: number) => void
  isCollapsed?: boolean
  index?: number
  href?: string
  isActive?: boolean
}

export interface HeaderProps {
  title?: "Documents" | "Notifications" | "AI MarketPlace" | "Settings" | "AI Agents"
}

export interface CustomFileProps {
  id?: string
  filename: string
  original_filename: string
  file_type: string
  file_size: number
  path: string
  created_at?: string
  download_url?: string
  processed?: boolean
  user_id?: string,
  documents?: any[],
  pinned?: boolean
}

export interface FileCardProps {
  type?: string
  cloudType?: string
  fileData: CustomFileProps
  parentRef?: RefObject<HTMLDivElement | null>
  onExpandPreview?: (e: DocumentPreviewType) => void
  showCheckBox?: boolean
  onPinDocument?: ({ id, value }: { id: string, value: boolean }) => void
  setShowCheckBox?: React.Dispatch<React.SetStateAction<boolean>>
  onChangeFileName?: ({ id, value }: { id: string, value: string }) => void
}

export interface FolderCardProps {
  type?: string,
  fileData: CustomFileProps
  showCheckBox?: boolean
  onPinDocument?: ({ id, value }: { id: string, value: boolean }) => void
  onChangeFolderName?: ({ id, value }: { id: string, value: string }) => void
  setShowCheckBox?: React.Dispatch<React.SetStateAction<boolean>>
}
interface DropdownItem {
  label: any
  onClick: () => void
  className?: string
}

export interface DropBoxProps {
  button: React.ReactNode
  className?: string
  items: DropdownItem[]
}

export interface ChatListProps {
  item: ChatDataType
  selected?: boolean
  onPin: () => void
  onDelete: () => void
}

export interface AgentListProps {
  item: AgentDataType
  selected?: boolean
  onPin: () => void
  onDelete: () => void
}

export interface ChatDataProps {
  chatcontent?: Array<ChatDataType>
  /* eslint-disable @typescript-eslint/no-explicit-any */
  setChatContent?: (content: any) => void
}

export interface ChatSendBoxProps {
  id: string
  userId: string
  chatContent: any[]
  setChatContent: (content: any) => void
}

export interface FileUploadCacheProps {
  batchId: string
  progress: number
  state: number
  name: string
}

export interface SocketProps {
  batch_id: string
  progress: number
  file_id?: string
  index?: number
}

export interface FileExpandCardProps {
  previewData: DocumentPreviewType | null
  onClose?: () => void
}

export interface AgentExpandCardProps {
  userId: string
  isVerified: boolean
  previewAgent: AgentDataType
  setAgentList: (e: any) => void
  setAgentPreview: (e: any) => void
  onClose?: () => void
}

export interface FileDeleteModalProps {
  isOpen: boolean
  onClose: () => void
  file: any
}

export interface FilesDeleteModalProps {
  isOpen: boolean
  onClose: () => void
}

export interface onUploadRespone {
  file_name: string
  message: string
  part_num: number[]
  presigned_url: string[]
  s3_path: string
  upload_id: string
}

export interface FileStateItemProps {
  progress: number
  state: number //0: init, 1: uploading, 2: success, 3: cancel, 4: error
  name: string
  index: string
}

export interface FilesUploadModalProps {
  isOpen: boolean
  onClose: () => void
  consumedTime: number
  setTotalProgres: Dispatch<SetStateAction<number>>
}

export interface CheckBoxProps {
  onClick: (e: any) => void
  file: CustomFileProps
}

export interface ParamsProps {
  file_type?: string[]
  search?: string
  created_at?: Date
  sort_by?: SortOptionProps
}
export interface SortOptionProps {
  state: boolean
  name: string
  direction: boolean
}

export interface SortByProps {
  className?: string
  label?: string
  options?: SortOptionProps[]
  default_option?: SortOptionProps
  icon?: React.ReactNode
  type?: string
  selectedOption?: SortOptionProps
  setParams?: React.Dispatch<React.SetStateAction<ParamsProps>>
}

export interface DropDownProps {
  options?: any[]
  multiple?: boolean
  type?: string
  label?: string
  className?: string
  defaultOption?: string
  selectedOption?: string | string[]
  icon?: React.ReactNode
  onDropDownClick?: (value: string | string[]) => void
}

export interface DaySelectorProps {
  className: string
  label: string
  defaultOption: string
  selectedDate: Date | undefined
  type: string
  setParams: React.Dispatch<React.SetStateAction<ParamsProps>>
}

export interface SearchProps {
  className?: string
  placeholder?: string
  icon?: React.ReactNode
  setParams: React.Dispatch<React.SetStateAction<ParamsProps>>
}

export interface ChatContentType {
  id: string
  userId: string
  chatId?: string
  type: string
  content?: string
  role?: string
  createdAt?: Date
  pinned?: boolean
  promptId: string
  chatFiles?: any[]
  voteList: any[]
  isGenerating: boolean
  metadata?: any
  setChatVoteList: (e: any) => void
  pinChat?: (id: string, pinned: boolean) => void,
  setChatContent: (e: any) => void
}

export interface DashboardDesktopSettingsProps {
  items: ToggleType[]
  setItems: (e: any) => void
  isOpen: boolean
}

export interface ToggleButtonProps {
  id: number
  isToggled: boolean
  active?: boolean
  setIsToggled: (e: any) => void
}

export interface DashboardSettingsMobileProps {
  items: ToggleType[]
  setItems: (e: any) => void
  isOpen: boolean
  onClose: () => void
}

export interface SendBoxFilesProps {
  filesProcess: ChatFileProcessType[]
  setFilesProcess: (e: any) => void
}

export interface SendBoxFileCardProps {
  id?: string
  type: string
  name: string
  publicUrl?: string
  state?: number
  setClose?: (e: any) => void
}

export interface ChatFileDropBoxProps {
  disabled: boolean
  userId: string
  setFilesProcess: (e: any) => void
}

export interface CollapseItemProps {
  title: string
  content: string[]
}

export interface ChatSBFilesUploadedModalProps {
  isOpen: boolean
  onClose: () => void
  files: File[]
  consumedTime: number
}

export interface AIAgentCategoryProps {
  className?: string
  options: string[]
  default_option: string
  category: string
  setCategory: (e: any) => void
}


export interface FeedThumbModalProps {
  id: string
  userId: string
  isOpen: boolean
  voteList: any[]
  onClose: () => void
  setChatVoteList: (e: any) => void
}

export interface AIAgentMenuItemProps {

}

export interface TabProps {
  tab: string
  tabList: string[]
  setTab: (e: any) => void
  mainClass?: string
  divideClass?: string
}

export interface AIAgentDashBoardProps {
  info: AgentDataType
  setIsChat: (e: any) => void
}

export interface AIAgentBoxProps {
  icon: React.ReactElement
  title: string
  descirption: string
}

export interface AIAgentIconBoxProps {
  icon: React.ReactElement
  title: string
}

export interface AIAgentChatSendBoxProps {
  id: string
  chatId: string
  userId: string
  agentChatList: any[]
  setAgentChatList: (e: any) => void
}

export interface AIAgentFileDropBoxProps {
  setFileList: (e: any) => void
  disabled: boolean
}

export interface AIAgentChatBoardProps {
  id: string
  agent: AgentDataType
  userId: string
  chatId: string
}

export interface AIAgentResponseProps {
  agent: any
}

export interface AIAgentFileBoxProps {
  fileList: FileProcessType[]
  setFileList: (e: any) => void
  consumedTime: number
}

export interface AgentCardProps {
  userId: string
  agentData: AgentDataType
  isVerified: boolean
  onExpandPreview?: () => void
  setAgentPreview: (e: any) => void
  setAgentList: (e: any) => void
}

export interface AIMarketplaceBoardProps {
  userId: string
  agentList: AgentDataType[]
  setAgentList: (e: any) => void
}

export interface AIAgentSendFileCardProps {
  id?: string
  type: string
  name: string
  progress?: number
  setClose?: (e: any) => void
}