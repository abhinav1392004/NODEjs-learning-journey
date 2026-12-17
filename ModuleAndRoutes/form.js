function userForm(req, res){
    res.write(`
            <form action="/submited" method="post">
            <input type="text" placeholder="Enter name" name="Name"/>
            <input type="text" placehoder="Enter Email" name="Email"/>
            <button>Procede</button>
            </form>
        `)
}
module.exports=userForm;