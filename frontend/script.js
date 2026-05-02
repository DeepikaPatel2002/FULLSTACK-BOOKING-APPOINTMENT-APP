
const userForm = document.getElementById('userForm');
const userList = document.getElementById('userList');

const apiURL= 'http://localhost:5000/users';

//page load hote hi data GET(fetch) karna
window.addEventListener('DOMContentLoaded',async()=>{

    try{
        const response=await axios.get(apiURL);

        console.log(response.data);

        if(response.data.allUsers){

            response.data.allUsers.forEach((user)=>{
                showOnScreen(user);
            })
        }
    }
     catch(err){
        console.log("Error fetching user:",err)
     }
});

//POST(data save karna)
 window.addEventListener('submit',async(e)=>{
     e.preventDefault();

     const name=document.getElementById('name').value;
     const email=document.getElementById('email').value;
     const phone=document.getElementById('phone').value;

     const obj= {name,email,phone};

     try{
         const response= await axios.post(apiURL,obj);
         alert('Appointment booked');
         location.reload();
     }
      catch(err){
        console.log("Error adding user:",err);
        alert(err.response?.data?.error || "Something went wrong");
      }
 });

 //DELETE 
 async function deleteUser(id){
    
    try{
        await axios.delete(`${apiURL}/${id}`);

        const childNodeToBeDeleted = document.getElementById(id);
        if(childNodeToBeDeleted){
            userList.removeChild(childNodeToBeDeleted);
        }
    }
    catch(err){
        console.log("Error deleting user:",err);
    }
 }

 //showInScrren

 function showOnScreen(user){

    const parentNode = document.getElementById('userList');

    const childHTML = `<li id =${user.id}> ${user.name}-${user.phone} 
     <button onclick=deleteUser('${user.id}') style="margin-left: 10px; color:red;">Delete</button></li>`;

     parentNode.innerHTML = parentNode.innerHTML+childHTML;

     document.getElementById('name').value="";
     document.getElementById('email').value="";
     document.getElementById('phone').value="";
    
 }