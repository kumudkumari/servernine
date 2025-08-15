 import express from 'express';
//import {verifyToken} from '../middlewares/auth.middleware.js'
import {verifyJWT} from '../middlewares/auth1.middleware.js'
import { userSignup, getAllUsers} from '../controllers/user.controllers.js';
import { getProducts, toProduct} from '../controllers/product.controllers.js'
import {registerElectricProducts} from '../controllers/productElectric.controllers.js'
import { getElectricProduct } from '../controllers/productElectricAll.controllers.js';
import {loginUser } from '../controllers/user.login.controllers.js'
//import verifyJWT from '../middlewares/middleware.authenticate.js'
import {upload} from "../middlewares/multer.middleware.js"
import { Router } from 'express';
const router = Router();

router.route("/login")
.post(loginUser);

router.route("/signup")
.post(
upload.fields([
        {name:"avatar",
        maxCount: 1
        },
        {name: "productImage",
        maxCount: 1
         }
    ]),

    verifyJWT,
    userSignup
    );
router.route("/users")

.get(getAllUsers);

router.route("/products")
.post(toProduct)
.get(getProducts);
router.route("/electricProducts")
.post(
upload.fields([
        {name:"avatar",
        maxCount: 1
        },
        {name: "productImage",
        maxCount: 1
         }
    ]),

    verifyJWT,
    
    
    registerElectricProducts)
    .get( getElectricProduct)
    console.log("ok from multer route")

export default router