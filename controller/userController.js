
const User=  require('../models/user');

exports.addUser=async (req,res)=>{

    const{name,email,phone}=req.body;

    try{

        const data = await User.create({
            name:name,
            email:email,
            phone:phone
        })
        res.status(200).json({message:'successfull'})

    }
    catch(error){

        res.status(500).send({error:err.message});
    }
}

exports.getUser= async(req,res)=>{

     try{
        const user = await User.findAll();

        res.status(200).json({allUsers:user})
     }
     catch(error){
        res.status(500).json({error:err.message})
     }
}

exports.deleteUser= async (req,res)=>{

     try{
        const userId = req.params.id;
        await User.destroy({
            where:{
                id:userId
            }
        })
        res.status(200).json({message:'successfull'})
     }
     catch(error){
        res.status(500).json({error:err.message});
     }
}