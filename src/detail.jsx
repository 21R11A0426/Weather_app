import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import SunnyIcon from '@mui/icons-material/Sunny';
import CloudySnowingIcon from '@mui/icons-material/CloudySnowing';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

import Typography from '@mui/material/Typography';
import "./detail.css"
export default function Detail({info}){
     let url={
        rain_url:"https://media.istockphoto.com/id/140453995/photo/road-with-cars-in-stormy-weather-people-running.webp?a=1&b=1&s=612x612&w=0&k=20&c=lH6YuIVeZpPXF65Zvt3Yh3iVfUciUJzH5sazQwAqgAs="
     ,
    hot_url:"https://images.unsplash.com/photo-1572339152406-cd1dcaa388aa?q=80&w=867&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    cold_url:"https://images.unsplash.com/photo-1491864483946-1f06be97b71d?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
    return(
        <div className='info'>
            
            <div className='container'>
             <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? url.rain_url : info.temp>15 ? url.hot_url:url.cold_url}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
          {info.humidity > 80 ? <ThunderstormIcon/> : info.temp>15 ?<SunnyIcon/> :<CloudySnowingIcon/>}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' } } component="span">
            <p>Temperature={info.temp}</p>
            <p>humitidy={info.humidity}</p>
            <p>Max Temp={info.temp_max}</p>
            <p>Min Temp={info.temp_min}</p>
      
            <p>The weather can be described as {info.description} and feels like {info.feelsLike}</p>
          
         
          
        </Typography>
      </CardContent>
 
    </Card>
    </div>
        </div>
    )
}