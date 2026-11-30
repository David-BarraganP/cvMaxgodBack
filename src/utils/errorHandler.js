const errorHandler = (error, _req, res, _next) => {
    if(error.name === 'SequelizeValidationError') {
        const errObj = {};
        error.errors.map(er => {
            errObj[er.path] = er.message;
        })
        return res.status(400).json(errObj);
    }
    if(error.name === 'SequelizeForeignKeyConstraintError'){
        return res.status(400).json({ 
            message: error.message,
            error: error.parent.detail
        });
    }
    if(error.name === 'SequelizeDatabaseError'){
        return res.status(400).json({ 
            message: error.message
        });
    }
    if (error.name === 'SequelizeUniqueConstraintError') {
    const errObj = {};
    error.errors.forEach(er => {
    errObj[er.path] = `${er.path} ya está registrado`; });
    return res.status(409).json(errObj);
}
if (error.status) {
    return res.status(error.status).json({ error: error.message, ...error.extra });
}
    return res.status(500).json({
        message: process.env.NODE_ENV === 'production'
        ? 'Error interno del servidor'
        : error.message
    });
}

module.exports = errorHandler;