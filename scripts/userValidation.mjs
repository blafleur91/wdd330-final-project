const key = "fa436e80c8b3a6b499156b467ff4ab3f";
const url = "https://api.apilayer.net/mailboxlayer/api/check";


export async function validateEmail(email) {
    const encodeEmail = encodeURIComponent(email);
    const sendUrl = `${url}?access_key=${key}&email=${encodeEmail}`;
    try {
        const response = await fetch(sendUrl);
        if (response.ok) {
            const data = await response.json();
            return data;
        } else {
            throw Error(await response.text());
    }
        
    } catch (error) {
        console.error("Email validation failed:", error);
        return null;
    }
}