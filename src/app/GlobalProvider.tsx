import { store } from "@/store/store"
import React, { PropsWithChildren } from "react"
import { Provider } from "react-redux"
import { Toast } from "@heroui/react"

function GlobalProvider({ children }: PropsWithChildren) {
    return (
        <Provider store={store}>
            <Toast.Provider /> {/* Global toast component */}
            {children}
        </Provider>
    )
}

export default GlobalProvider
