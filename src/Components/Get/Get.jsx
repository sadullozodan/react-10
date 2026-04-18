const api = "https://6993275d8f29113acd402959.mockapi.io/students/add"

const [user, setUser] = useState([]);

 export default async function  GetUsers() {
    try {
      const { data } = await axios.get(url);
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }