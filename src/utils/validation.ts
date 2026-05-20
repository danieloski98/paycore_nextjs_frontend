import { format } from "date-fns"
import * as yup from "yup"

const createUserSchema = yup.object().shape({
    firstName: yup.string().min(3, "first name is required"),
    lastName: yup.string().min(3, "last name is required"),
    email: yup.string().email("email is not valid").min(8, "email is required"),
    phone: yup.string().min(11, "Invalid phone number"),
    password: yup.string().min(8, "Password not secure"),
    role: yup
        .mixed()
        .oneOf(["ADMIN", "SUPER_ADMIN", "HR_MANAGER"], "Invalid role"),
})

const createCompanySchema = yup.object().shape({
    name: yup.string().min(3, "Invalid company name"),
    RCNumber: yup.string().min(5, "Invalid RC number"),
    address: yup.string().min(10, "Invalid address"),
    industry: yup.string().min(3, "Invalid industry"),
})

const loginSchema = yup.object().shape({
    email: yup.string().email("Invalid email").min(8, "Your email is required"),
    password: yup.string().min(8, "Invalid password"),
})

const forgotPasswordSchema = yup.object().shape({
    email: yup.string().email("Invalid email").min(8, "Your email is required"),
})

const employeeSetup = yup.object().shape({
    password: yup
        .string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters"),
    confirmPassword: yup
        .string()
        .required("Confirm password is required")
        .oneOf([yup.ref("password")], "Passwords must match"),
})

const employeeValidationSchema = yup.object().shape({
    firstName: yup
        .string()
        .required("First name is required")
        .min(3, "first name is required"),
    lastName: yup
        .string()
        .required("Last name is required")
        .min(3, "last name is required"),
    email: yup
        .string()
        .required()
        .email("email is not valid")
        .min(8, "email is required"),
    phone: yup
        .string()
        .required("Phone number is required")
        .min(10, "phone number should be at least 10 digit")
        .max(15, "phone number should be at most 10 digit"),
    position: yup
        .string()
        .required("Position is required")
        .min(2, "position must be at least 2 characters"),
    department: yup
        .string()
        .required("Department is required")
        .min(2, "Department must be at least 2 characters"),
    salary: yup
        .number()
        .required("Salary is required")
        .typeError("Salary must be a number")
        .min(1),
    startDate: yup.date().required("Start date is required"),
})

export const changePasswordSchema = yup.object({
    currentPassword: yup
        .string()
        .required("Current password is required")
        .min(1, "Current password is required"),
    newPassword: yup
        .string()
        .required("New password is required")
        .min(6, "Password must be at least 6 characters")
        .max(50, "Password must be less than 50 characters")
        .notOneOf(
            [yup.ref("currentPassword")],
            "New password must be different from current password"
        ),
    confirmPassword: yup
        .string()
        .required("Please confirm your password")
        .oneOf([yup.ref("newPassword")], "Passwords must match"),
})

export const changeEmployeePasswordSchema = yup.object({
    currentPassword: yup
        .string()
        .required("Current password is required")
        .min(1, "Current password is required"),
    password: yup
        .string()
        .required("New password is required")
        .min(6, "Password must be at least 6 characters")
        .max(50, "Password must be less than 50 characters")
        .notOneOf(
            [yup.ref("currentPassword")],
            "New password must be different from current password"
        ),
    confirmPassword: yup
        .string()
        .required("Please confirm your password")
        .oneOf([yup.ref("password")], "Passwords must match"),
})

const leaveRequestSchema = yup.object({
    leaveType: yup.string().required("Leave type is required"),
    // Validation now expects a Date object, compatible with the new form logic
    startDate: yup
        .date()
        .required("Start date is required")
        .nullable() // Must be nullable because it starts as null
        .min(
            new Date(format(new Date(), "yyyy-MM-dd")),
            "Start date cannot be in the past"
        )
        .test(
            "is-valid-date",
            "Start date is required",
            (value) => value !== null
        ),
    endDate: yup
        .date()
        .required("End date is required")
        .nullable()
        .typeError("Please select a valid end date")
        .when("startDate", (startDate, schema) => {
            if (startDate) {
                return schema.min(
                    startDate,
                    "End date must be after start date"
                )
            }
            return schema
        }),
    description: yup
        .string()
        .required("Description is required")
        .min(10, "Description must be at least 10 characters"),
})

export {
    createUserSchema,
    createCompanySchema,
    loginSchema,
    forgotPasswordSchema,
    employeeSetup,
    employeeValidationSchema,
    leaveRequestSchema,
}
