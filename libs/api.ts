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

    const articles = data.map(article => {
        let category = article?.yoast_head_json?.schema['@graph'][0]?.articleSection
            category = category.length > 1 ? category[1] : category[0]

        return {
            image: article?.yoast_head_json?.og_image[0].url,
            title: article?.title?.rendered,
            excerpt: article?.yoast_head_json?.description?.split('.')[0] + '.',
            category,
            link: article?.link,
            brand_logo: 'https://images.thebrag.com/common/brands/au.rollingstone.png',
            'brand_link': 'https://thebrag.com'
        }
    })

    return articles
}

export async function getLatestRSAU() {
    const [ data, error ] = await get(import.meta.env.RS_LATEST_URL)

    if (error) {
        console.error(error.message, import.meta.env.RS_LATEST_URL)
        return []
    }

    const articles = data.map(article => {
        let category = article.yoast_head_json.schema['@graph'][0].articleSection
            category = category.length > 1 ? category[1] : category[0]

        return {
            image: article.yoast_head_json.og_image[0].url,
            title: article.title.rendered,
            excerpt: article.yoast_head_json.description.split('.')[0] + '.',
            category,
            link: article.link,
            brand_logo: 'https://images.thebrag.com/common/brands/au.rollingstone.png',
            'brand_link': 'https://au.rollingstone.com'
        }
    })

    return articles
}

export async function getLatestVARAU() {
    const [ data, error ] = await get(import.meta.env.VAR_LATEST_URL)

    if (error) {
        console.error(error.message, import.meta.env.VAR_LATEST_URL)
        return []
    }

    const articles = data.map(article => {
        let category = article.yoast_head_json.schema['@graph'][0].articleSection
            category = category.length > 1 ? category[1] : category[0]

        return {
            image: article.yoast_head_json.og_image[0].url,
            title: article.title.rendered,
            excerpt: article.yoast_head_json.description.split('.')[0] + '.',
            category,
            link: article.link,
            brand_logo: 'https://images.thebrag.com/common/brands/au.variety.png',
            'brand_link': 'https://au.variety.com'
        }
    })

    return articles
}

export async function getLatestTD() {
    const [ data, error ] = await get(import.meta.env.TD_LATEST_URL)

    if (error) {
        console.error(error.message, import.meta.env.TD_LATEST_URL)
        return []
    }

    const articles = data.map(article => {
        let category = article.yoast_head_json.schema['@graph'][0].articleSection
            category = category.length > 1 ? category[1] : category[0]

        return {
            image: article.yoast_head_json.og_image[0].url,
            title: article.title.rendered,
            excerpt: article.yoast_head_json.description.split('.')[0] + '.',
            category,
            link: article.link,
            brand_logo: 'https://images.thebrag.com/common/brands/tonedeaf.png',
            'brand_link': 'https://tonedeaf.thebrag.com'
        }
    })

    return articles
}

export async function getLatestTMN() {
    const [ data, error ] = await get(import.meta.env.TMN_LATEST_URL)

    if (error) {
        console.error(error.message, import.meta.env.TMN_LATEST_URL)
        return []
    }

    const articles = data.map(article => {
        let category = article.yoast_head_json.schema['@graph'][0].articleSection
            category = category.length > 1 ? category[1] : category[0]

        return {
            image: article.yoast_head_json.og_image[0].url,
            title: article.title.rendered,
            excerpt: article.yoast_head_json.description.split('.')[0] + '.',
            category,
            link: article.link,
            brand_logo: 'https://images.thebrag.com/common/brands/themusicnetwork.png',
            'brand_link': 'https://themusicnetwork.com'
        }
    })

    return articles
}