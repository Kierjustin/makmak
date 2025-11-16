import users from "../models/user.js";

export const getUsers = (req, res) => {
  try {
    if(users.lenght === 0){
        return res.status(404).json({message: "no users fount"});
    }
    res.status(200).json(users);


  } catch (error) {
    res.status(500).json({message: "nim kato"});
  }
}
