import { nanoid } from 'nanoid';
import validurl from 'valid-url';
import URL from '../model/urlSchema.js';

export const createShortURL = async (req, res) => {
    try {
        const { longUrl } = req.body;
        if (!validurl.isWebUri(longUrl)) {
            return res.status(400).json({
                message: "invalid url",
                status: false
            })
        }

        const code = nanoid(parseInt(process.env.CODE_LENGTH));
        const shortUrl = `${process.env.BASE_URL}/${code}`;

        const url = await URL.create({
            code,
            longUrl,
            shortUrl
        });

        return res.status(200).json({
            message: 'host url created',
            status: true,
            data: url
        })

    }
    catch (e) {
        return res.status(500).json({
            message: "internal server error",
            status: false,
            status_code: 500
        })
    }
}

export const redirectToOriginalURL = async (req, res) => {
    try {

        const { code } = req.params;
        const codeValue = code.split('=')[1];
        if (!codeValue) {
            return res.status(404).json({
                message: 'invalid url',
                status: false,
                status_code: 404
            })
        }
        const url = await URL.findOne({ code: codeValue });
        url.click = url.click + 1;
        await url.save();
        return res.redirect(url.longUrl);

    }
    catch (e) {
        return res.status(500).json({
            message: "internal server error",
            error: e,
            status: false,
            status_code: 500
        })
    }
}