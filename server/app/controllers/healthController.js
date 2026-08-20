exports.getHealth = (req, res) => {
    return res.status(200).json({
        message: "API is healthy and running"
    })
}