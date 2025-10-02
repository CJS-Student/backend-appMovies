const { Router } = require('express');

const Tipo = require('../models/Tipo');

const { validationResult, check } = require('express-validator');

const router = Router();

// CREATE
router.post(
    '/', 
    [
    check('nombre', 'invalid.nombre').not().isEmpty(),
    check('descripcion', 'invalid.descripcion').not().isEmpty(),
    ],

    async (req, res) => {
    
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });

    }

    try {
        
        let tipo = new Tipo();

        tipo.nombre = req.body.nombre;
        tipo.fechaCreacion = new Date();
        tipo.fechaActualizacion = new Date();
        tipo.descripcion = req.body.descripcion;

        await tipo.save();
        
        res.status(201).json(tipo);


    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });
            
    }
});

//READ
router.get('/', async (req, res) => {

    try {

        const tipos = await Tipo.find();
        res.json(tipos);

    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });

    }

});

// UPDATE
router.put('/:tipoId', 
    [
    check('nombre', 'invalid.nombre').not().isEmpty(),
    check('descripcion', 'invalid.descripcion').not().isEmpty(),
    ],

    async (req, res) => {
    
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });

    }

    try {
        
        let tipo = await Tipo.findById(req.params.tipoId);

        if (!tipo) {
            return res.status(404).json({ msg: 'Tipo no encontrado' })
        }

        tipo.nombre = req.body.nombre;
        tipo.fechaActualizacion = new Date();
        tipo.descripcion = req.body.descripcion;

        await tipo.save();
        
        res.status(201).json(tipo);


    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });
            
    }
    
});

// DELETE
router.delete('/:tipoId', async (req, res) => {

try {

    const tipo = await Tipo.findById(req.params.tipoId);

    if (!tipo) {
        return res.status(404).json({ msg: 'Tipo no encontrado' });
    }

    await Tipo.findByIdAndDelete(req.params.tipoId);
    res.status(200).json({ msg: 'Tipo eliminado correctamente' });

} catch (error) {

    console.error(error);
    res.status(500).json({ msg: 'Error del servidor' });
}

});

module.exports = router;