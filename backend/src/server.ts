import  express  from "express";
import cors from "cors";
import authRouter from "./routers/auth.router";
import cookieParser from "cookie-parser";
import { corsOptions } from "./configs/cors.config";
import menusRoute from "./routers/menus.router";
import categoriesRouter from "./routers/categories.route";
import { log } from "./utils/logger-error.util";
import transactionRouter from "./routers/transaction.router";
import { expiryTransactionsJob } from "./jobs/transactions/expiry-transactions.job";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser())

expiryTransactionsJob()

app.use('/api/auth', authRouter)
app.use('/api/menus', menusRoute)
app.use('/api/categories', categoriesRouter)
app.use('/api/transaction', transactionRouter)

// Global error handler
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  const message = error?.expose ? error?.message : 'something went wrong' ;
  const statusCode = error?.expose ? error?.statusCode : 500 ;
  
  log.error(`${req.method} ${req.url} - ${message}`, {
    statusCode,
    name: error.name,
    stack: error.stack,
    body: req.body,
    params: req.params,
    query: req.query,
    headers: req.headers,
  });
  res.status(statusCode).json({
    success : false,
    massage: error?.expose? error?.message: 'something went wrong',
    data: {},
  })
});

export default app;

app.listen(PORT, () => {
  log.info(`Server running on port ${PORT}`);
});