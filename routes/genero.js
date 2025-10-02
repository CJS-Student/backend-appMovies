const { Router } = require('express');

const Genero = require('../models/Genero');

const { validationResult, check } = require('express-validator');

const router = Router();

// CREATE
router.post(
    '/', 
    [
    check('nombre', 'invalid.nombre').not().isEmpty(),
    check('estado', 'invalid.estado').isIn(['Activo','Inactivo']),
    check('descripcion', 'invalid.descripcion').not().isEmpty(),
    ],

    async (req, res) => {
    
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });

    }

    try {
        
        let genero = new Genero();

        genero.nombre = req.body.nombre;
        genero.estado = req.body.estado;
        genero.fechaCreacion = new Date();
        genero.fechaActualizacion = new Date();
        genero.descripcion = req.body.descripcion;

        await genero.save();
        
        res.status(201).json(genero);


    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });
            
    }
});

//READ
router.get('/', async (req, res) => {

    try {

        const generos = await Genero.find();
        res.json(generos);

    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });

    }

});

// UPDATE
router.put('/:generoId', 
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
        
        let genero = await Genero.findById(req.params.generoId);

        if (!genero) {
            return res.status(404).json({ msg: 'Genero no encontrado' })
        }

        genero.nombre = req.body.nombre;
        genero.estado = req.body.estado;
        genero.fechaActualizacion = new Date();
        genero.descripcion = req.body.descripcion;

        await genero.save();
        
        res.status(201).json(genero);


    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });
            
    }
    
});

// DELETE
router.delete('/:generoId', async (req, res) => {

try {

    const genero = await Genero.findById(req.params.generoId);

    if (!genero) {
        return res.status(404).json({ msg: 'Genero no encontrado' });
    }

    await Genero.findByIdAndDelete(req.params.generoId);
    res.status(200).json({ msg: 'Genero eliminado correctamente' });

} catch (error) {

    console.error(error);
    res.status(500).json({ msg: 'Error del servidor' });
}

});

module.exports = router;