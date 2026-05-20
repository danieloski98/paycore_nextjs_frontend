import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import {
    FormProvider,
    useForm as useHookForm,
    type DefaultValues,
} from "react-hook-form"

interface IProps<
    TFieldValues extends Record<string, any> = Record<string, any>,
> {
    defaultValues?: TFieldValues
    validationSchema?: any
    mode?: "onChange" | "onBlur" | "onSubmit" | "all"
}

const useForm = <
    TFieldValues extends Record<string, any> = Record<string, any>,
>({
    defaultValues,
    validationSchema,
    mode = "all",
}: IProps<TFieldValues>) => {
    const defaults = defaultValues as TFieldValues | undefined
    const methods = useHookForm<TFieldValues>({
        defaultValues: defaults as DefaultValues<TFieldValues> | undefined,
        resolver: validationSchema ? zodResolver(validationSchema) : undefined,
        mode,
    })
    const { handleSubmit, formState, setValue, getValues, watch } = methods

    const renderForm = (children: React.ReactNode) => {
        return <FormProvider {...methods}>{children}</FormProvider>
    }
    return {
        renderForm,
        handleSubmit,
        formState,
        setValue,
        getValues,
        watch,
    }
}

export default useForm
