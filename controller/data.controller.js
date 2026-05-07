export const getData=async(req,res)=>{
    
    res.status(200).json({
        success:true,
        message:"Data fetched successfullly",
        data:{
            name:"ritik",

        }
    })
}
