// Basic phone number validation
export const isValidPhoneNumber = (phone: string, minLength = 10): boolean => {
    // Remove all non-digit characters (except +)
    const cleaned = phone.replace(/\D/g, "");
    return cleaned.length >= minLength;
};
