import { atom } from "jotai"
import { CustomFileProps } from "./props"

export const userDataAtom = atom<any>(null)
export const checkedFilesAtom = atom<CustomFileProps[]>([])
export const uploadFileListAtom = atom<any[]>([])
export const fileListAtom = atom<CustomFileProps[]>([])
export const chatSyncAtom = atom<boolean>(true)
export const DashboardEditAtom = atom<boolean>(false)
export const newChatAtom = atom<boolean>(false)
export const breadCrumbAtom = atom<any[]>([])
export const chatRefreshItemAtom = atom<any | null>(null)
export const dashboardLayoutAtom = atom<any[]>([])
export const dashboardDropdownAtom = atom<boolean>(false)