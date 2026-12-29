import placeholderImage from "@/assets/images/placeholder.svg";

export const IMAGE_PLACEHOLDER_URL = placeholderImage;

export const ROUTES = {
    HOME: "/",
    DASHBOARD: "/dashboard",
    ITEMS: "/items",
    PRODUCTS: "/products",
    TRANSACTIONS: "/transactions",
    LOGIN: "/login",
};

export const PAYMENT_METHODS = [
    {
        value: "Cash",
        icon: "bi-cash-stack",
    },
    {
        value: "eCash",
        icon: "bi-credit-card",
    },
    {
        value: "Pay Later",
        icon: "bi-wallet2",
    },
];

// Address used by the "Contact the eListam Team" section on the home page.
export const CONTACT_EMAIL = "your-email@gmail.com";
