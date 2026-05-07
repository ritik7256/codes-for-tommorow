const userRequest=new Map();

const ipRequest=new Map();

const Window_Time=60*1000;

const user_limit=5;

const ip_limit=20;

const ratelimiter=(req,res,next)=>{
    const userId=req.headers.userid;

    if(!userId){
        return res.status(400).json({
            success:false,
            message:"userid header is requried"
        })
    }


const forwarded=req.headers["x-forwaded-for"];
const ip=forwarded ? forwarded.split(" , ")[0] :req.ip;

const currentTime= Date.now();

if(!userRequest.has(userId)){
    userRequest.set(userId,[]);
}

let userTimestamps=userRequest.get(userId);

userTimestamps=userTimestamps.filter((time)=>currentTime - time< Window_Time);

if(userTimestamps.length>= user_limit){
    return res.status(401).json({
        success:false,
        message:"User rate limit exceeded (5 request /min)"
    })
}

userTimestamps.push(currentTime);
userRequest.set(userId,userTimestamps);

if(!ipRequest.has(ip)){
    ipRequest.set(ip,[]);
}

let ipTimeStamps=ipRequest.get(ip);

ipTimeStamps =ipTimeStamps.filter((time)=>currentTime -time<Window_Time)

if(!ipTimeStamps.length >= ip_limit){
    return res.status(401).json({
        success:false,
        message:"IP rate limit excedded 20 /min"
    })
}

ipTimeStamps.push(currentTime);
ipRequest.set(ip,ipTimeStamps);

next();

}
export default ratelimiter;
