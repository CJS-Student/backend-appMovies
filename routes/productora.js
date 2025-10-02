const { Router } = require('express');

const Productora = require('../models/Productora');

const { validationResult, check } = require('express-validator');

const router = Router();

// CREATE
router.post(
    '/', 
    [
    check('nombre', 'invalid.nombre').not().isEmpty(),
    check('estado', 'invalid.estado').isIn(['Activo','Inactivo']),
    check('slogan', 'invalid.slogan').not().isEmpty(),
    check('descripcion', 'invalid.descripcion').not().isEmpty(),
    ],

    async (req, res) => {
    
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });

    }

    try {
        
        let productora = new Productora();

        productora.nombre = req.body.nombre;
        productora.estado = req.body.estado;
        productora.fechaCreacion = new Date();
        productora.fechaActualizacion = new Date();
        productora.slogan = req.body.slogan;
        productora.descripcion = req.body.descripcion;

        await productora.save();
        
        res.status(201).json(productora);


    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });
            
    }
});

//READ
router.get('/', async (req, res) => {

    try {

        const productoras = await Productora.find();
        res.json(productoras);

    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });

    }

});

// UPDATE
router.put('/:productoraId', 
    [
    check('nombre', 'invalid.nombre').not().isEmpty(),
    check('estado', 'invalid.estado').isIn(['Activo','Inactivo']),
    check('slogan', 'invalid.slogan').not().isEmpty(),
    check('descripcion', 'invalid.descripcion').not().isEmpty(),
    ],

    async (req, res) => {
    
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });

    }

    try {
        
        let productora = await Productora.findById(req.params.productoraId);

        if (!productora) {
            return res.status(404).json({ msg: 'Productora no encontrado' })
        }

        productora.nombre = req.body.nombre;
        productora.estado = req.body.estado;
        productora.fechaActualizacion = new Date();
        productora.slogan = req.body.slogan;
        productora.descripcion = req.body.descripcion;

        await productora.save();
        
        res.status(201).json(productora);


    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });
            
    }
    
});

// DELETE
router.delete('/:productoraId', async (req, res) => {

try {

    const productora = await Productora.findById(req.params.productoraId);

    if (!productora) {
        return res.status(404).json({ msg: 'Productora no encontrado' });
    }

    await Productora.findByIdAndDelete(req.params.productoraId);
    res.status(200).json({ msg: 'Productora eliminada correctamente' });

} catch (error) {

    console.error(error);
    res.status(500).json({ msg: 'Error del servidor' });
}

});

module.exports = router;