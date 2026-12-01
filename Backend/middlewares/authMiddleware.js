const jwt = require('jsonwebtoken');

exports.protect = (req, res, next) => {
    const header = req.headers.authorization;
    const token = header && header.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Hozzáférés megtagadva! Nincs token megadva.' });
    }

    try {
        const userData = jwt.verify(token, process.env.JWT_SECRET);
        
        req.account = userData; 
        next();
    } catch (err) {
        return res.status(403).json({ error: 'Érvénytelen vagy lejárt token!' });
    }
};


exports.adminOnly = (req, res, next) => {
    if (req.account && req.account.role === 'admin') {
        next();
    } else {
        return res.status(403).json({ error: 'Nincs jogosultságod ehhez a művelethez! (Csak adminoknak)' });
    }
};