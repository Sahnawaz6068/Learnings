import express from "express";
import { Client } from "pg";

const app = express();
app.use(express.json());

const pgClint = new Client({
  connectionString: "postgresql://neonDb_owner:npg_JS0szrqDad5w@ep-fancy-mountain-a51jfkld-pooler.us-east-2.aws.neon.tech/neonDb?sslmode=require",
  ssl: { rejectUnauthorized: false }
});

async function main() {
  await pgClint.connect();
}
main();

app.post("/signup", async (req, res) => {
  try {
    const { username, password, email, city, country, street, pincode } = req.body;

    const insertQuery = `INSERT INTO users (username, password, email) VALUES ($1, $2, $3) RETURNING id`;
    const addressInsertQuery = `INSERT INTO addresses (city, country, street, pincode, user_id) VALUES ($1, $2, $3, $4, $5)`;
    
    await pgClint.query("BEGIN;")

    const response = await pgClint.query(insertQuery, [username, password, email]);
    const userId = response.rows[0].id;
    await pgClint.query(addressInsertQuery, [city, country, street, pincode,userId]);

    await pgClint.query("COMMIT;")

    res.status(201).json({ message: "You have signed up successfully" });
  } catch (err:any) {
    console.error(err.message);
    res.status(500).json({ error: "Internal Server Error", ERROR:err.message });
  }
});

app.get("/metadata",async (req,res)=>{
  try{
    const id=req.query.id;
  const query1=`SELECT username,email,id * FROM users WHERE id=$1`;
  const response1=await pgClint.query(query1,[id])
console.log(id)
  const query2=`SELECT * FROM addresses WHERE user_id=$1`;
  const response2=await pgClint.query(query2,[id])

  res.json({
    user:response1.rows[0],
    address:response2.rows[0]
  })
  }catch(err){
    res.send(err)
  }

})

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
