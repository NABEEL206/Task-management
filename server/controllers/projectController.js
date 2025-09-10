const project = require("../models/projectModel")

// add projects

exports.addProjectController = async (req,res)=>{
    console.log("inside addprojectcontroller");
    const userid = req.userid
    console.log(userid);
    const {title,languages,overview,github,website} = req.body
    const projectIMG = req.file.filename
    console.log(title,languages,overview,github,website,projectIMG);
    try{
        const existingproject = await  project.findOne({github})
        if(existingproject){
            res.status(406).json("Project Already existing in collection please upload another one!!")
        }else{
            const newproject = new project({
                title,languages,overview,github,website,projectIMG,userid
            })
            await newproject.save()
            res.status(200).json(newproject)
        }
    }catch(err){
        res.status(401).json(err)
        
    }
        
}

