
interface Personaje {
    id: number
    name: string
    status: string
    species: string
    type: string
    origin: object
    location: object
    image: string
    episode: object
    url: string
    created: string
}

async function get(): Promise<Personaje[]> {
    const response = await fetch("https://rickandmortyapi.com/api/character/?page=" + 1)

    if (!response.ok) {
        throw Error("ostras tio")
    }

    const data: Personaje[] = await response.json()
    return data
}


async function main() {

    try {
        const x = await get()
        console.log(x)
    } catch (err) {
        console.error("nooooooooooo " + err);

    }
}

main()