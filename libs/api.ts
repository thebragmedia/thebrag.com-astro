export async function get( url ) {
    try {
        const response = await fetch(url)
        const data = await response.json()
        
        return [ data, null ]
    } catch (error) {
        return [ null, error ]
    }
}

export async function getNetworkSpotlight() {
    const [ data, error ] = await get(import.meta.env.TB_NETWORK_SPOTLIGHT_URL)

    if (error) {
        console.error(error.message, import.meta.env.TB_NETWORK_SPOTLIGHT_URL)
        return []
    }

    return data
}

export async function getNetworkMustRead() {
    const [ data, error ] = await get(import.meta.env.TB_NETWORK_MUST_READ_URL)

    if (error) {
        console.error(error.message, import.meta.env.TB_NETWORK_MUST_READ_URL)
        return []
    }

    return data
}

export async function getWhatToWatch() {
    const [ data, error ] = await get(import.meta.env.TB_WHAT_TO_WATCH_URL)

    if (error) {
        console.error(error.message, import.meta.env.TB_WHAT_TO_WATCH_URL)
        return []
    }

    return data
}

export async function getVotw() {
    const [ data, error ] = await get(import.meta.env.TB_VOTW_URL)

    if (error) {
        console.error(error.message, import.meta.env.TB_VOTW_URL)
        return []
    }

    return data
}

export async function getRotw() {
    const [ data, error ] = await get(import.meta.env.TB_ROTW_URL)

    if (error) {
        console.error(error.message, import.meta.env.TB_ROTW_URL)
        return []
    }

    return data
}

export async function getLatestTB() {
    const [ data, error ] = await get(import.meta.env.TB_LATEST_URL)

    if (error) {
        console.error(error.message, import.meta.env.TB_LATEST_URL)
        return []
    }

    return data
}

export async function getLatestRSAU() {
    const [ data, error ] = await get(import.meta.env.RS_LATEST_URL)

    if (error) {
        console.error(error.message, import.meta.env.RS_LATEST_URL)
        return []
    }

    return data
}

export async function getLatestVARAU() {
    const [ data, error ] = await get(import.meta.env.VAR_LATEST_URL)

    if (error) {
        console.error(error.message, import.meta.env.VAR_LATEST_URL)
        return []
    }

    return data
}

export async function getLatestTD() {
    const [ data, error ] = await get(import.meta.env.TD_LATEST_URL)

    if (error) {
        console.error(error.message, import.meta.env.TD_LATEST_URL)
        return []
    }

    return data
}

export async function getLatestTMN() {
    const [ data, error ] = await get(import.meta.env.TMN_LATEST_URL)

    if (error) {
        console.error(error.message, import.meta.env.TMN_LATEST_URL)
        return []
    }

    return data   
}