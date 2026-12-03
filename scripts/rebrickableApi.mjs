const apiKey = "27b89663405fb0fddd0b8c6e0cd6ac9c";

const apiUrl = "https://rebrickable.com/api/v3/lego/sets/";

export async function getLegoSets(url = apiUrl) {
    // Because I could not for the live of me figure out what I was supposed to do to call the api, I used chatgpt and this is the explanation given
    // fetch(apiUrl) is giving the address to the website for my website to make a request from. In this instance, it is the exact endpoint I need for my project
    const response = await fetch(url, {
        // headers are things that provide additional information to the api about the request, in this instance, the authorization and the api key.
        headers: {
            "Authorization": `key ${apiKey}`
        }
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();

    // console.log(data);
    // HUGE NOTE, the data variable can't be directly called for the information. It needs to be data.results to work for the for each loop.
    // ok, additional notes for later. Here is each thing that can be called and what they do. 
    // data.count gives you the total number of matching sets. 
    // data.next gives you the next page URL. 
    // data.previous gives you the previous page URL. 
    // data.results gives you the array of LEGO sets.

    return data;
}

// getLegoSets();