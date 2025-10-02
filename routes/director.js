const { Router } = require('express');

const Director = require('../models/Director');

const { validationResult, check } = require('express-validator');

const router = Router();

// CREATE
router.post(
    '/', 
    [
    check('nombre', 'invalid.nombre').not().isEmpty(),
    check('estado', 'invalid.estado').isIn(['Activo','Inactivo']),
    ],

    async (req, res) => {
    
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });

    }

    try {
        
        let director = new Director();

        director.nombre = req.body.nombre;
        director.estado = req.body.estado;
        director.fechaCreacion = new Date();
        director.fechaActualizacion = new Date();

        await director.save();
        
        res.status(201).json(director);


    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });
            
    }
});

//READ
router.get('/', async (req, res) => {

    try {

        const directores = await Director.find();
        res.json(directores);

    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });

    }

});

// UPDATE
router.put('/:directorId', 
    [
    check('nombre', 'invalid.nombre').not().isEmpty(),
    check('estado', 'invalid.estado').isIn(['Activo','Inactivo']),
    ],

    async (req, res) => {
    
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });

    }

    try {
        
        let director = await Director.findById(req.params.directorId);

        if (!director) {
            return res.status(404).json({ msg: 'Director no encontrado' })
        }

        director.nombre = req.body.nombre;
        director.estado = req.body.estado;
        director.fechaActualizacion = new Date();

        await director.save();
        
        res.status(201).json(director);


    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });
            
    }
    
});

// DELETE
router.delete('/:directorId', async (req, res) => {

try {

    const director = await Director.findById(req.params.directorId);

    if (!director) {
        return res.status(404).json({ msg: 'Director no encontrado' });
    }

    await Director.findByIdAndDelete(req.params.directorId);
    res.status(200).json({ msg: 'Director eliminado correctamente' });

} catch (error) {

    console.error(error);
    res.status(500).json({ msg: 'Error del servidor' });
}

});

module.exports = router;