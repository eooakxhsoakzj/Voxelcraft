const express=require('express'),app=express(),http=require('http').createServer(app),io=require('socket.io')(http);
const blocks={};
app.use(express.static(__dirname));
io.on('connection',s=>{
 s.emit('world',blocks);
 s.on('move',p=>{if(p&&Number.isFinite(p.x)&&Number.isFinite(p.y))s.broadcast.emit('move',{id:s.id,x:Math.max(0,Math.min(600,p.x)),y:Math.max(0,Math.min(400,p.y))})});
 s.on('block',b=>{if(!b||!Number.isInteger(b.x)||!Number.isInteger(b.y)||b.x<0||b.x>29||b.y<0||b.y>19||!Number.isInteger(b.t)||b.t<0||b.t>4)return;blocks[b.x+','+b.y]=b.t;io.emit('block',b)});
 s.on('disconnect',()=>io.emit('leave',s.id));
});
http.listen(process.env.PORT||3000,()=>console.log('VoxelCraft online'));
