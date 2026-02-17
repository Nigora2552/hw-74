import {Request, Response} from "express";
import express from "express";
import {promises as fs} from 'fs';

const messagesRouter = express.Router();
const path = './messages'


messagesRouter.post('/', async (req: Request, res: Response) => {

    if (!req.body.message) {
        return res.status(400).send({error: 'Please enter a message!'})
    }
    try {
        const newPost = {
            message: req.body.message,
            dateTime: new Date().toISOString(),
        };

        const fileName = `./${new Date().toISOString()}.txt`
        await fs.writeFile(`${path}/${fileName}`, JSON.stringify(newPost))
        return res.send(newPost)
    } catch (err) {
        console.log(err)
    }

});

messagesRouter.get('/', (_req: Request, res: Response) => {
    const run = async () => {
        try {
            const files = await fs.readdir(path);
            const lastFive = files.slice(-5);
            return res.send(path + '/' + lastFive)
        } catch (error) {
            console.log(error)
        }
    }
    run().catch(err => console.error(err))
});


export default messagesRouter;