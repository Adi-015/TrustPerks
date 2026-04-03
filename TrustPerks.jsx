
import { useState } from "react";
import { User, Store, QrCode, MapPin, Gift, Clock, Camera, Star } from "lucide-react";

/* -----------------------
THEME
----------------------- */
const theme = {
  bg: "#f8fafc",
  card: "#ffffff",
  primary: "#6366f1",
  border: "#e5e7eb"
};

/* -----------------------
MOCK DATA
----------------------- */
const categories = [
"Cafe","Restaurant","Salon","Gym","Clothing","Electronics","Pharmacy",
"Spa","Bakery","Supermarket","Bookstore","Gaming","Fitness","Hotels"
];

const initialBusinesses = [
{
id:"b1",
name:"Brewed Awakenings",
category:"Cafe",
address:"Connaught Place",
plan:"Gold",
offers:["Free coffee after 5 visits"],
customerVisits:{c1:4}
},
{
id:"b2",
name:"Urban Bites",
category:"Restaurant",
address:"Karol Bagh",
plan:"Basic",
offers:["10% off after 10 visits"],
customerVisits:{c1:2}
}
];

/* -----------------------
UTILS
----------------------- */
function visitsRemaining(v){
if(v < 5) return 5-v;
if(v < 10) return 10-v;
return 0;
}

/* -----------------------
ROLE SCREEN
----------------------- */
function RoleSelect({setRole}){
return(
<div style={styles.center}>
<h1>Loyalty Platform</h1>
<button style={styles.btn} onClick={()=>setRole("customer")}><User/> Customer</button>
<button style={styles.btn} onClick={()=>setRole("business")}><Store/> Business</button>
</div>
)
}

/* -----------------------
LOGIN SCREEN
----------------------- */
function Login({setLogged}){
return(
<div style={styles.center}>
<h2>Login</h2>
<input placeholder="email" style={styles.input}/>
<input placeholder="password" type="password" style={styles.input}/>
<button style={styles.btn} onClick={()=>setLogged(true)}>Login</button>
</div>
)
}

/* -----------------------
CUSTOMER HOME
----------------------- */
function CustomerHome({businesses,view}){
return(
<div>
<h2>Offers</h2>
{businesses.map(b=>{

const visits=b.customerVisits["c1"]||0

return(
<div key={b.id} style={styles.card}>
<h3>{b.name}</h3>
<p>{b.category}</p>
<p><MapPin size={14}/> {b.address}</p>
<p>Visits: {visits}</p>
<p>Next discount in {visitsRemaining(visits)} visits</p>
<button style={styles.btnSmall} onClick={()=>view(b)}>View</button>
</div>
)

})}
</div>
)
}

/* -----------------------
RECENT SCREEN
----------------------- */
function Recent({recent}){
return(
<div>
<h2>Recent Viewed</h2>
{recent.length===0 && <p>No recent places</p>}
{recent.map(b=>(
<div key={b.id} style={styles.card}>
<h4>{b.name}</h4>
<p>{b.category}</p>
</div>
))}
</div>
)
}

/* -----------------------
CATEGORY SEARCH
----------------------- */
function Categories({search}){
return(
<div>
<h2>Categories</h2>
<div style={{display:"flex",flexWrap:"wrap"}}>
{categories.map(c=>(
<button key={c} style={styles.category} onClick={()=>search(c)}>
{c}
</button>
))}
</div>
</div>
)
}

/* -----------------------
LOYALTY WALLET
----------------------- */
function Wallet({businesses}){
return(
<div>
<h2>Loyalty Wallet</h2>
{businesses.map(b=>{

const v=b.customerVisits["c1"]||0

return(
<div key={b.id} style={styles.card}>
<h3>{b.name}</h3>
<p>Visits: {v}</p>
<p>Next reward in {visitsRemaining(v)} visits</p>
</div>
)

})}
</div>
)
}

/* -----------------------
MAP SCREEN
----------------------- */
function MapView({businesses}){
return(
<div>
<h2>Nearby Businesses</h2>
<p>(Prototype Map View)</p>

{businesses.map(b=>(
<div key={b.id} style={styles.card}>
<MapPin/> {b.name} — {b.address}
</div>
))}
</div>
)
}

/* -----------------------
QR SCANNER
----------------------- */
function QRScanner({scan}){
return(
<div>
<h2>Scan Business QR</h2>
<p>Simulated QR Scan</p>
<button style={styles.btn} onClick={scan}>
<QrCode/> Scan QR
</button>
</div>
)
}

/* -----------------------
BUSINESS DASHBOARD
----------------------- */
function BusinessDashboard({business,simulateFace,addOffer}){

const totalVisits=Object.values(business.customerVisits).reduce((a,b)=>a+b,0)

return(
<div>

<h2>Business Dashboard</h2>

<div style={styles.card}>
<p>Total Visits: {totalVisits}</p>
<p>Plan: {business.plan}</p>
</div>

<h3>Offers</h3>

{business.offers.map((o,i)=>(
<p key={i}><Gift size={14}/> {o}</p>
))}

<input placeholder="New Offer"
style={styles.input}
onKeyDown={(e)=>{
if(e.key==="Enter"){
addOffer(e.target.value)
e.target.value=""
}
}}
/>

<h3>QR Check‑in</h3>
<p>Customers scan QR at billing to record visit.</p>

<h3>Gold Feature: CCTV Recognition</h3>

{business.plan==="Gold" ? (
<button style={styles.btn} onClick={simulateFace}>
<Camera/> Simulate Face Scan
</button>
):(
<p>Upgrade to Gold to enable automatic face recognition.</p>
)}

</div>
)
}

/* -----------------------
RECEIPT
----------------------- */
function Receipt({visit}){
return(
<div style={styles.card}>
<h3>Receipt</h3>
<p>Visit recorded successfully</p>
<p>Visit number: {visit}</p>
<p>Discount applied if eligible</p>
</div>
)
}

/* -----------------------
MAIN APP
----------------------- */
export default function LoyaltyPrototype(){

const [role,setRole]=useState(null)
const [logged,setLogged]=useState(false)
const [screen,setScreen]=useState("home")

const [businesses,setBusinesses]=useState(initialBusinesses)
const [recent,setRecent]=useState([])
const [receipt,setReceipt]=useState(null)

/* ---------- CUSTOMER ACTIONS ---------- */

function viewBusiness(b){

setRecent(prev=>{
const arr=[b,...prev.filter(x=>x.id!==b.id)]
return arr.slice(0,5)
})

}

function searchCategory(cat){

const filtered=initialBusinesses.filter(
b=>b.category===cat
)

setBusinesses(filtered)
setScreen("home")

}

function scanQR(){

setBusinesses(prev=>prev.map(b=>{

const v=b.customerVisits["c1"]||0

return{
...b,
customerVisits:{
...b.customerVisits,
c1:v+1
}
}

}))

setReceipt((businesses[0].customerVisits["c1"]||0)+1)
setScreen("receipt")

}

/* ---------- BUSINESS ACTIONS ---------- */

function simulateFace(){

setBusinesses(prev=>prev.map(b=>{

const v=b.customerVisits["c1"]||0

return{
...b,
customerVisits:{
...b.customerVisits,
c1:v+1
}
}

}))

setReceipt((businesses[0].customerVisits["c1"]||0)+1)
setScreen("receipt")

}

function addOffer(text){

setBusinesses(prev=>prev.map(b=>({
...b,
offers:[...b.offers,text]
})))

}

/* ---------- FLOW ---------- */

if(!role) return <RoleSelect setRole={setRole}/>

if(!logged) return <Login setLogged={setLogged}/>

/* ---------- CUSTOMER UI ---------- */

if(role==="customer"){

return(
<div style={styles.app}>

<nav style={styles.nav}>
<button onClick={()=>setScreen("home")}>Home</button>
<button onClick={()=>setScreen("categories")}>Categories</button>
<button onClick={()=>setScreen("qr")}>QR</button>
<button onClick={()=>setScreen("recent")}>Recent</button>
<button onClick={()=>setScreen("wallet")}>Wallet</button>
<button onClick={()=>setScreen("map")}>Map</button>
</nav>

{screen==="home" && <CustomerHome businesses={businesses} view={viewBusiness}/>}
{screen==="categories" && <Categories search={searchCategory}/>}
{screen==="recent" && <Recent recent={recent}/>}
{screen==="wallet" && <Wallet businesses={businesses}/>}
{screen==="map" && <MapView businesses={businesses}/>}
{screen==="qr" && <QRScanner scan={scanQR}/>}
{screen==="receipt" && <Receipt visit={receipt}/>}

</div>
)

}

/* ---------- BUSINESS UI ---------- */

if(role==="business"){

return(
<div style={styles.app}>

<BusinessDashboard
business={businesses[0]}
simulateFace={simulateFace}
addOffer={addOffer}
/>

{receipt && <Receipt visit={receipt}/>}

</div>
)

}

}

/* -----------------------
STYLES
----------------------- */
const styles={

app:{
background:theme.bg,
minHeight:"100vh",
padding:20
},

center:{
display:"flex",
flexDirection:"column",
alignItems:"center",
justifyContent:"center",
height:"100vh",
gap:10
},

nav:{
display:"flex",
gap:10,
marginBottom:20
},

btn:{
background:theme.primary,
color:"#fff",
border:"none",
padding:"10px 16px",
cursor:"pointer",
borderRadius:6
},

btnSmall:{
background:theme.primary,
color:"#fff",
border:"none",
padding:"6px 10px",
cursor:"pointer",
borderRadius:6
},

card:{
background:theme.card,
border:"1px solid "+theme.border,
padding:12,
borderRadius:8,
marginBottom:10
},

input:{
padding:8,
margin:5,
border:"1px solid "+theme.border,
borderRadius:6
},

category:{
margin:5,
padding:"6px 10px",
border:"1px solid "+theme.border,
borderRadius:6,
cursor:"pointer"
}

}
