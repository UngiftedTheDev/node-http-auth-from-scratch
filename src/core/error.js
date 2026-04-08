export const notFound = (req, res) => {
    res.status(404).json({error: "Route not found"})
}

export const handleError = (error,req, res)=> {
    console.error(error)
    res.status(500).json({error: "Internal server error"})
}