import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import './InfoBox.css';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import ParkIcon from '@mui/icons-material/Park';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export default function InfoBox({info}){

    const HOT_URL ="https://images.theconversation.com/files/615211/original/file-20240822-16-9nd1la.jpg?ixlib=rb-4.1.0&rect=0%2C0%2C7089%2C4729&q=20&auto=format&w=320&fit=clip&dpr=2&usm=12&cs=strip";
    const MILD_URL = "https://media.istockphoto.com/id/1072060914/photo/mountain-landscape-in-nice-weather-at-sunrise-green-grassy-steep-hill-foggy-valley-and.jpg?s=170667a&w=0&k=20&c=3Mu4PrLAOuO6xXY06-fV-UpNHDSe4PSibPfzg80s030=";
    const COLD_URL = "https://s7d2.scene7.com/is/image/TWCNews/snowy_ice_trees_branchescroppedjpg";
    const RAIN_URL = "https://static.vecteezy.com/system/resources/thumbnails/043/032/572/small/a-lone-umbrella-on-a-wet-park-bench-during-in-the-rain-photo.jpg";

    // Function to open Google Maps with the city location
    const openGoogleMaps = () => {
        const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(info.city)}`;
        window.open(mapsUrl, '_blank');
    };

    return(
    <div className="InfoBox" >

        <div className='cardContainer' style={{backgroundColor: "black"}}>
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
          info.humidity > 80 
            ? RAIN_URL
            : info.temp > 22
            ? HOT_URL
            : info.temp > 5
            ? MILD_URL
            : COLD_URL
          }
        title="green iguana"
      />
      <CardContent >
        <Typography gutterBottom variant="h5" component="div" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <Link 
            onClick={openGoogleMaps}
            style={{ 
              cursor: 'pointer', 
              textDecoration: 'none', 
              color: 'inherit',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <LocationOnIcon fontSize="small" />
            {info.city}
          </Link>
          {
          info.humidity > 80 
            ? <ThunderstormIcon />
            : info.temp > 22
            ? <WbSunnyIcon />
            : info.temp > 5
            ? < ParkIcon/>
            : <AcUnitIcon />
          }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
          <p>Temperature = {info.temp}&deg;C</p>
          <p>Humidity = {info.humidity}</p>
          <p>Min Temp = {info.tempMin}&deg;C</p>
          <p>Max Temp = {info.tempMax}&deg;C</p>
          <p>The weather can be described as <i>{info.description}</i> and feels like {info.feelsLike}&deg;C</p>
        </Typography>
      </CardContent>
    </Card>
    </div>
    </div>);
}