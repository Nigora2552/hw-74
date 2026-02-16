import {Request, Response} from "express";
import express from "express";
import {promises as fs} from 'fs';

const messagesRouter = express.Router();
const path = './messages'


messagesRouter.post('/', async (req: Request, res: Response) => {
    const newPost = {
        message: req.body.message,
        dateTime: new Date().toISOString(),
    };

    const fileName = `./${new Date().toISOString()}.txt`

    try {
        await fs.writeFile(`${path}/${fileName}`, JSON.stringify(newPost))

    } catch (err) {
        console.log(err)
    }
    res.send(newPost)
});




export default messagesRouter;