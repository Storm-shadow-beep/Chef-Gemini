// import React from "react";
// import ReactDom from "react-dom/client";

// export default function Mapping() {
//   function handleClick(event) {
//     event.default;
//     const formEl = event.currentTarget;
//     const formdata = new FormData(formEl);
//     const email = formdata.get("email");
//     const password = formdata.get("password");
//     formdata.reset();
//   }

//   return (
//     <main>
//       <h1>Signup Form</h1>
//       <form onClick={handleClick}> 
//         <label htmlFor="email">Email:</label>
//         <input
//           id="email"
//           type="email"
//           name="email"
//           placeholder="joe@scheme.com"
//         />
//         <br />
//         <label htmlFor="password">Password:</label>
//         <input id="password" type="password" name="password" />
//       </form>
//     </main>
//   );
// }
