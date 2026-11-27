
interface Booking {
    bookingid: number
}

const BASE_URL = "https://restful-booker.herokuapp.com/bookin"

async function get(): Promise<Booking[]> {
    const response = await fetch(BASE_URL)

    if (!response.ok) {
        throw new Error("sucedio algo tio " + response.status)
    }

    const datos: Booking[] = await response.json()


    return datos;
}


async function getl(): Promise<Booking[]> {
    const response = await fetch(BASE_URL)
    
    const datos: Booking[] = await response.json()


    return datos;
}



async function main() {
    try {
        const x = await getl()
        console.log(x);
    } catch (err) {
        console.error("a pasado algo muy muy malo chaval" + err)
    }
}

main()