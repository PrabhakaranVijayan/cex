import Router from 'express'


const router= Router()



router.get('/home',(req,res)=>{
    res.status(200).send("home page")
})

export default router