function UsserProfile({
  name,
  age,
  isonline,
  address,
  hobbies,
  greet,
  children,
}) {
  return (
    <div
      style={{
        border: "2px solid gray",
        padding: "10px",
        borderRadius: "10px",
      }}
    >
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Status: {isonline ? "online" : "ofline"}</p>
      <p>
        Address: {address.city},{address.country}
        {console.log(address.cite)}
      </p>
      <p>Hobbies</p>
      <ul>
        {hobbies.map((hobby) => (
          <li>{hobby}</li>
        ))}
      </ul>
      <botton onClick={greet}>Say Hello</botton>
      <div>{children}</div>
    </div>
  );
}
function APP() {
  const userAddress = { city: "Ludhina", country: "India" };
  const userHobbies = ["Codding", "Music", "Travelling"];
  const greetuser = () => alert("Hello from Md Sahil");
  return (
    <>
      <UsserProfile
        name="Sahil"
        age={20}
        isonline={true}
        address={userAddress}
        hobbies={userHobbies}
        greet={greetuser}
      />
      <h1>Hello from Sahil</h1>
    </>
  );
}
export default APP;
