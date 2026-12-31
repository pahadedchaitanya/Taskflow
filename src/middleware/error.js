module.exports = (err, req, res, next) => {
    if (err.name === 'ValidationError' || err.name === 'CastError')
        return res.status(400).json({error: err.message});

    if (err.code === 11000)
        return res.status(409).json({error: 'Email already registered'});
    
    if (err.status && err.status < 500) 
        return res.status(err.status).json({ error: 'Bad request' });
    
    console.error(err);
    res.status(500).json({ error: 'Server error' });
};