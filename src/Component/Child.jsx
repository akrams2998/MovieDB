import React, { memo } from "react";

function Child({p1}){
console.log('Child Comp', Math.random());


    return(
<div>
{p1}

       <form action="/login" method="post">
  <label for="username">Username or Email</label>
  <input className = "border" id="username" name="username" type="text" required autocomplete="username"/>
<br />

  <label for="password">Password</label>
  <input className = "border" id="password" name="password" type="password" required autocomplete="current-password"/>
<br />

  <button type="submit" className = "border">Log in</button>
  <br />
  <br />
  <a href="/forgot-password" className = "border">Forgot password?</a>
</form>
</div>
    )
}

export default memo(Child)