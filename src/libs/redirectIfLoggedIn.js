import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode"

export const dashboardRedirect = (cookieStore) => {
    let tokenObject;
    if (cookieStore && typeof cookieStore.get === "function") {
        tokenObject = cookieStore?.get("authToken") || "";
        const token = tokenObject?.value;
        const decodedToken = jwtDecode(token);
        const isExpired = decodedToken.exp * 1000 < Date.now();
        if (!isExpired) {
            redirect('/dashboard');
        }
    }
}