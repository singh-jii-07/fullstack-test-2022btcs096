import express from 'express'
import { setform } from '../Controllers/Form.js'

const formRoutes=express()
formRoutes.post('/add',setform);
 
export default formRoutes;