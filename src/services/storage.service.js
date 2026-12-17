const {ImageKit} = require("@imagekit/nodejs")

const {uploadFile} = require("../services/storage.service")

const jwt =require("jsonwebtoken");
 

const ImageKitClient = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    
})

async function uploadFile(file){
    const result = await ImageKitClient.files.upload({
        file,
        fileName:"music_"+Date.now(),
        folder:"yt-complete-backend/music"
    }) 

    return result;
}

module.exports = {uploadFile}
