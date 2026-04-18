import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Card3 from "../Card2/Card3/Card3";

export default function UserItem(props) {
  const { item, onDelete, onEdit, onInfo } = props;

  return (
    <Card3 >
      
      <div >
        <div className="">
            <img className="mt-[-320px] ml-[-5px] rounded-2xl" src={item.avatar} alt="" />

        <Typography variant="h6" component="div">
          {item.fullName}
        </Typography>
        </div>
        <div>

      <CardActions >
        <Button onClick={onDelete} size="small" color="error">Delete</Button>
        <Button onClick={onEdit} size="small" color="secondary">Edit</Button>
        <Button onClick={onInfo}>Info</Button>
      </CardActions>
        </div>
     

      </div>
    </Card3>
  );
}
