const { Router } = require('express');

const Media = require('../models/Media');

const { validationResult, check } = require('express-validator');

const router = Router();

// CREATE
router.post(
    '/', 
    [
    check('serial', 'invalid.serial').not().isEmpty(),
    check('titulo', 'invalid.titulo').not().isEmpty(),
    check('sinopsis', 'invalid.sinopsis').not().isEmpty(),
    check('url', 'invalid.url').not().isEmpty(),
    check('foto', 'invalid.foto').not().isEmpty(),
    check('anoEstreno', 'invalid.anoEstreno').not().isEmpty(),
    check('genero', 'invalid.genero').not().isEmpty(),
    check('director', 'invalid.director').not().isEmpty(),
    check('productora', 'invalid.productora').not().isEmpty(),
    check('tipo', 'invalid.tipo').not().isEmpty(),
    ],

    async (req, res) => {
    
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });

    }

    const existeSerial = await Media.findOne({ serial: req.body.serial });

    if (existeSerial) {
        return res.status(400).json({ msg: 'El numero serial ya existe'})
    }

    try {
        
        let media = new Media();

        media.serial = req.body.serial;
        media.titulo = req.body.titulo;
        media.sinopsis = req.body.sinopsis;
        media.url = req.body.url;
        media.foto = req.body.foto;
        media.fechaCreacion = new Date();
        media.fechaActualizacion = new Date();
        media.anoEstreno = req.body.anoEstreno;
        media.genero = req.body.genero;
        media.director = req.body.director;
        media.productora = req.body.productora;
        media.tipo = req.body.tipo;

        await media.save();
        
        res.status(201).json(media);


    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });
            
    }
});

//READ
router.get('/', async (req, res) => {

    try {

        const medias = await Media.find().populate([
            { path: 'genero', select: 'nombre estado descripcion' },
            { path: 'director', select: 'nombre estado' },
            { path: 'productora', select: 'nombre estado slogan descripcion' },
            { path: 'tipo', select: 'nombre descripcion' },

        ]);

        res.json(medias);

    } catch (error) {

        console.error(error);
        res.status(500).json({ msg: 'Error del servidor' });

    }

});

// UPDATE
router.put('/:mediaId', 
    [
        check('serial', 'invalid.serial').not().isEmpty(),
        check('titulo', 'invalid.titulo').not().isEmpty(),
        check('sinopsis', 'invalid.sinopsis').not().isEmpty(),
        check('url', 'invalid.url').not().isEmpty(),
        check('foto', 'invalid.foto').not().isEmpty(),
        check('anoEstreno', 'invalid.anoEstreno').not().isEmpty(),
        check('genero', 'invalid.genero').not().isEmpty(),
        check('director', 'invalid.director').not().isEmpty(),
        check('productora', 'invalid.productora').not().isEmpty(),
        check('tipo', 'invalid.tipo').not().isEmpty(),
    ],
    async (req, res) => {

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        try {
            const { mediaId } = req.params;

            const exists = await Media.findOne({ serial: req.body.serial, _id: { $ne: mediaId } });
            if (exists) return res.status(400).json({ msg: 'El serial ya existe' });

            const mediaActualizada = await Media.findByIdAndUpdate(
                mediaId,
                {
                    serial: req.body.serial,
                    titulo: req.body.titulo,
                    sinopsis: req.body.sinopsis,
                    url: req.body.url,
                    foto: req.body.foto,
                    fechaActualizacion: new Date(),
                    anoEstreno: req.body.anoEstreno,
                    genero: req.body.genero,
                    director: req.body.director,
                    productora: req.body.productora,
                    tipo: req.body.tipo
                },
                { new: true }
            );

            if (!mediaActualizada) {
                return res.status(404).json({ msg: 'Pelicula no existe' });
            }

            res.json(mediaActualizada);

        } catch (error) {
            console.error(error);
            res.status(500).json({ msg: 'Error del servidor' });
        }
});

// DELETE
router.delete('/:mediaId', async (req, res) => {

try {

    const media = await Media.findById(req.params.mediaId);

    if (!media) {
        return res.status(404).json({ msg: 'Pelicula no encontrado' });
    }

    await Media.findByIdAndDelete(req.params.mediaId);
    res.status(200).json({ msg: 'Pelicula eliminado correctamente' });

} catch (error) {

    console.error(error);
    res.status(500).json({ msg: 'Error del servidor' });
}

});

//READ FOR ID
router.get('/:mediaId', async function(req, res) {
    try {
        const media = await Media.findById(req.params.mediaId);

        if (!media) {
            return res.status(404).send('Película no existe');
        }

        res.json(media);

    } catch (error) {
        console.error(error);
        res.status(500).send('Ocurrió un error en el servidor');
    }
});

module.exports = router;