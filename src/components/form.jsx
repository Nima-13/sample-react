function Form (){
    return(
        <div>
            <h2>LOGIN FORM</h2>
            <p>Name</p>
            <input type="text" /> 
            <p>Gender</p>
            <input type="radio" name="gender" value="male" />
              <label htmlFor="Male">MALE</label> <br/>
              <input type="radio" name="gender" value="female" />
               <label htmlFor="Female">FEMALE</label>
              <p>email</p>
              {/* <label htmlFor="email">email</label> */}
              <input type="email"  required/>
              <button>login</button>   

        </div>
    );
}
export default Form;