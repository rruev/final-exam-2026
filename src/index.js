import express from 'express';
import { engine } from 'express-handlebars';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import router from './routes.js';
import { authMiddleware } from './midlewares/auth.midleware.js';

const app = express();

app.engine('hbs', engine({
    extname: '.hbs',
    helpers: {
        setTitle(title) {
            this.pageTitle = title;
        }
    }
}));

app.set('view engine', 'hbs');
app.set('views', './src/views');

app.use(express.static('src/public'));

app.use(cors());
app.use(cookieParser());
app.use(express.urlencoded());
app.use(express.json());

app.use(authMiddleware);
app.use(router);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});