import { useState } from "react";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./searchBox.css"
import SearchIcon from '@mui/icons-material/Search';

export default function Search({updateInfo}){
    let [search,setSearch]=useState("");
    let [error,setError]=useState(false);
    const key = "c8e4d4dfe1132b18698dc91a8e05c799";
    const getWaether=async()=>{
        try{
        let url=`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${key}&units=metric`;
        let response=await fetch(url);
        let res=await response.json();
        let weather={
            city:`${search}`,
            feelsLike:res.main.feels_like,
            humidity:res.main.humidity,
            temp:res.main.temp,
            temp_max:res.main.temp_max,
            temp_min:res.main.temp_min,
            description:res.weather[0].description
        
        }
        setError(false)
        return weather;
    }
    catch(error){
        throw error;
    }
    }
    let searchPlace=(event)=>{
       
        setSearch(event.target.value);
    }
    let submitSearch=async (event)=>{
        try{
        event.preventDefault();
        console.log(search);
     
       let res= await getWaether();
       updateInfo(res);
         setSearch("");
        }
        catch(error){
            setError(true)
        }
    }
    return(
        <div className="search">
         
            <form onSubmit={submitSearch}   noValidate> 
             <TextField id="Search" label="Search City" variant="outlined" required onChange={searchPlace}/>
             <br></br>
             <br></br>
               <Button variant="contained" startIcon={<SearchIcon />} type="submit">
                  Search
                </Button>
                {error && <p style={{color:"red"}}>! city not found</p> }
            </form>
        </div>
    )
}